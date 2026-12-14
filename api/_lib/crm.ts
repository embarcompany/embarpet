import { env } from "./env.js";

/**
 * Envio do lead pro CRM smbot (API MZ WL Partners, https://mz-wlpartners.readme.io).
 *
 * 1. POST /contacts cria ou atualiza o contato no bot, marcado como lead, com os dados da viagem
 *    em campos customizados (o nome do campo precisa existir no smbot como "nome de integração").
 * 2. Primeira mensagem no WhatsApp: bot por QR Code (SMBOT_CONNECTION=qrcode) manda texto livre;
 *    bot pela API oficial só manda se SMBOT_TEMPLATE estiver configurado (exige
 *    template aprovado e o plano "API Completa"). Sem template, o envio para no passo 1.
 *
 * Com SMBOT_DEPARTMENT_UUID, abre o atendimento nesse departamento e o smbot manda a mensagem
 * de atendimento criado (sendBotMessage).
 *
 * Configuração (Vercel): SMBOT_API_TOKEN (header client-token, secreto), SMBOT_BOT_NUMBER
 * (número do bot, só dígitos com DDI), SMBOT_BOT_TYPE (padrão WHATSAPP), SMBOT_API_URL
 * (padrão https://api.mz-wlpartners.com/v2), SMBOT_TEMPLATE e SMBOT_TEMPLATE_LANGUAGE (pt_BR).
 * Sem token ou sem número do bot, o envio fica "desligado" e o lead só vai pro Supabase.
 */
export type CrmLead = {
  leadId: string;
  name: string;
  phone: string; // só dígitos, com DDI
  email?: string;
  origin?: string;
  destination?: string;
  period?: string;
  species?: string;
  size?: string;
  breed?: string;
  pet_name?: string;
  urgent?: boolean;
  source: string;
};

export type CrmResult = { status: "enviado" | "erro" | "desligado"; response?: unknown };

const TIMEOUT_MS = 6000;

export function firstMessage(lead: CrmLead) {
  // Opção 1 escolhida pelo Igor (14/12/2026), com negrito do WhatsApp (*texto*) e um emoji.
  const firstName = lead.name.split(/\s+/)[0];
  const pet = (lead.species || "pet").toLowerCase();
  const route = [lead.origin, lead.destination].filter(Boolean).join(" para ");
  return (
    `Oi, ${firstName}! \u{1F43E} Aqui é a equipe da *Embarpet*.\n\n` +
    `Recebemos a *análise da viagem do seu ${pet}*` +
    (route ? ` (${route})` : "") +
    `.\n\nUma especialista vai te chamar por aqui *em até 2 horas*, em horário comercial, com os próximos passos.`
  );
}

function tripNote(lead: CrmLead) {
  const lines = [
    "Lead do site (análise grátis)",
    lead.origin || lead.destination ? `Rota: ${lead.origin ?? "?"} para ${lead.destination ?? "?"}` : "",
    lead.period ? `Quando: ${lead.period}` : "",
    lead.species ? `Pet: ${lead.species}${lead.breed ? ` (${lead.breed})` : ""}${lead.pet_name ? `, ${lead.pet_name}` : ""}` : "",
    lead.size ? `Peso: ${lead.size} kg` : "",
    lead.urgent ? "URGENTE: viagem em menos de 30 dias" : "",
    lead.email ? `E-mail: ${lead.email}` : "",
    `Veio de: ${lead.source}`,
  ];
  return lines.filter(Boolean).join("\n");
}

async function post(url: string, token: string, body: unknown) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "POST",
      signal: controller.signal,
      headers: { "content-type": "application/json", "client-token": token },
      body: JSON.stringify(body),
    });
    const text = await response.text();
    let parsed: unknown = text;
    try {
      parsed = JSON.parse(text);
    } catch {
      // resposta em texto puro
    }
    return { ok: response.ok, http: response.status, body: parsed };
  } finally {
    clearTimeout(timer);
  }
}

export async function sendToCrm(lead: CrmLead): Promise<CrmResult> {
  const token = env("SMBOT_API_TOKEN");
  const botNumber = env("SMBOT_BOT_NUMBER")?.replace(/\D/g, "");
  if (!token || !botNumber) return { status: "desligado" };

  const base = (env("SMBOT_API_URL") || "https://api.mz-wlpartners.com/v2").replace(/\/+$/, "");
  const channel = { id: botNumber, type: env("SMBOT_BOT_TYPE") || "WHATSAPP" };
  const fieldValues: Record<string, string | undefined> = {
    email: lead.email,
    origem: lead.origin,
    destino: lead.destination,
    quando: lead.period,
    pet: lead.species,
    raca: lead.breed,
    nome_do_pet: lead.pet_name,
    peso_kg: lead.size,
    urgente: lead.urgent ? "sim" : "não",
    ponto_do_site: lead.source,
    id_lead_site: lead.leadId,
  };
  const fields = Object.entries(fieldValues)
    .filter(([, value]) => value)
    .map(([name, value]) => ({ name, value: String(value) }));

  try {
    // Campo que não existe no smbot derruba o contato inteiro ("Invalid field name X"):
    // tira esse campo e manda de novo, pra o contato sempre entrar.
    let sendFields = fields;
    const skipped: string[] = [];
    let contact = await post(`${base}/contacts`, token, {
      channel,
      contact: { id: lead.phone, name: lead.name, lead: true, ignoreBot: false, ignoreLead: false, fields: sendFields },
    });
    for (let tries = 0; !contact.ok && tries < fields.length; tries++) {
      const message = String((contact.body as { message?: unknown } | null)?.message ?? "");
      const invalid = message.match(/Invalid field name\s+(\S+)/i)?.[1];
      if (!invalid || !sendFields.some((field) => field.name === invalid)) break;
      skipped.push(invalid);
      sendFields = sendFields.filter((field) => field.name !== invalid);
      contact = await post(`${base}/contacts`, token, {
        channel,
        contact: { id: lead.phone, name: lead.name, lead: true, ignoreBot: false, ignoreLead: false, fields: sendFields },
      });
    }
    if (!contact.ok) return { status: "erro", response: { step: "contato", skipped, ...contact } };
    if (skipped.length) Object.assign(contact, { camposQueNaoExistemNoSmbot: skipped });

    // Abre o atendimento no departamento e deixa o próprio smbot mandar a mensagem de
    // "atendimento criado" (não depende do plano API Completa). Pedido do Igor, 14/12/2026.
    const department = env("SMBOT_DEPARTMENT_UUID");
    if (department) {
      const ticket = await post(`${base}/tickets`, token, {
        channel,
        contact: { id: lead.phone, name: lead.name, fields: sendFields },
        department: { uuid: department },
        sendBotMessage: true,
      });
      // Se a pessoa já está em atendimento, o smbot devolve TICKET_ALREADY_ACTIVE com o uuid
      // desse atendimento: segue com ele (anota e agenda a mensagem no atendimento aberto).
      const ticketBody = ticket.body as { uuid?: string; data?: { code?: string; uuid?: string } } | null;
      const alreadyActive = !ticket.ok && ticketBody?.data?.code === "TICKET_ALREADY_ACTIVE";
      if (!ticket.ok && !alreadyActive) return { status: "erro", response: { contato: contact, atendimento: ticket } };
      const ticketUuid = alreadyActive ? ticketBody?.data?.uuid : ticketBody?.uuid;
      if (!ticketUuid) return { status: "erro", response: { contato: contact, atendimento: ticket } };

      // Dados da viagem como anotação no atendimento (a equipe vê mesmo sem campos customizados).
      const note = await post(`${base}/tickets/${ticketUuid}/notes`, token, [{ message: tripNote(lead) }]).catch(
        (error) => ({ ok: false, http: 0, body: String(error) }),
      );

      // Primeira mensagem: o envio direto exige o plano API Completa, então agenda a mensagem
      // no atendimento para daqui a 1 minuto (a mensagem programada não tem essa trava).
      const startAt = new Date(Date.now() + 60_000).toISOString().replace(/\.\d{3}Z$/, ".000Z");
      const scheduled = await post(`${base}/tickets/${ticketUuid}/scheduled-messages/wa/qrcode`, token, {
        name: "Boas-vindas do site",
        description: "Primeira mensagem para quem pediu a análise no site",
        startAt,
        createFollowUp: false,
        messages: [{ type: "TEXT", text: firstMessage(lead) }],
        recurrence: { type: "NO_REPEAT" },
        reminder: { type: "MINUTE", value: 1 },
      });
      return {
        status: scheduled.ok ? "enviado" : "erro",
        response: { contato: contact, atendimento: ticket, anotacao: note, mensagem: scheduled },
      };
    }

    // Bot conectado por QR Code (não é a API oficial): manda texto livre, sem modelo aprovado.
    // Exige o plano API Completa (sem ele o smbot responde 401).
    if ((env("SMBOT_CONNECTION") || "").toLowerCase() === "qrcode") {
      const message = await post(`${base}/messages/wa/qrcode`, token, {
        channel,
        contact: { id: lead.phone, name: lead.name },
        messages: [{ type: "TEXT", text: firstMessage(lead) }],
      });
      return { status: message.ok ? "enviado" : "erro", response: { contato: contact, mensagem: message } };
    }

    const template = env("SMBOT_TEMPLATE");
    if (!template) return { status: "enviado", response: { contato: contact } };

    const message = await post(`${base}/messages/wa/api`, token, {
      channel,
      contact: { id: lead.phone, name: lead.name },
      messages: [
        {
          type: "TEMPLATE",
          template: {
            name: template,
            language: env("SMBOT_TEMPLATE_LANGUAGE") || "pt_BR",
            // Modelo "analise_recebida" (opção 1): {{1}} primeiro nome, {{2}} pet, {{3}} rota.
            body: {
              parameters: [
                { index: 1, value: lead.name.split(/\s+/)[0] },
                { index: 2, value: (lead.species || "pet").toLowerCase() },
                { index: 3, value: [lead.origin, lead.destination].filter(Boolean).join(" para ") || "rota internacional" },
              ],
            },
          },
        },
      ],
    });
    return {
      status: message.ok ? "enviado" : "erro",
      response: { contato: contact, mensagem: message },
    };
  } catch (error) {
    return { status: "erro", response: { error: String(error) } };
  }
}
