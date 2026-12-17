import { env } from "./env.js";
import { withFlag } from "./country-flags.js";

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
  page?: string;
  attribution?: Record<string, unknown>;
  /** De onde veio, já em palavras (ver lead-origin.ts). */
  originInfo?: {
    page_label?: string;
    landing_page?: string;
    landing_label?: string;
    referrer?: string;
    utm_source?: string;
    utm_medium?: string;
    utm_campaign?: string;
    channel?: string;
    device?: string;
    summary?: string;
  };
};

export type CrmResult = { status: "enviado" | "erro" | "desligado"; response?: unknown };

const TIMEOUT_MS = 6000;

// Teste da JADI (pedido do Igor, 14/12/2026): só o número dele, com source "teste_jadi", usa o
// WhatsApp da CVI Fácil (onde o bot de teste da JADI está ligado). Depois que as boas-vindas
// saem, põe a etiqueta PASSAR PARA JADI; a automação do smbot encerra o atendimento e a resposta
// do cliente cai na JADI. Clientes reais não passam por aqui.
const JADI_TEST = { phone: "5511917456373", source: "teste_jadi", botNumber: "5511942452218" };
const TAG_PASSAR_PARA_JADI = "1228cf73-5955-4b06-8f13-6c5c66ea67ac";
const JADI_HANDOFF_DELAY_MS = 110_000;
const isJadiTest = (lead: CrmLead) => lead.phone === JADI_TEST.phone && lead.source === JADI_TEST.source;

// Frase do destino, só com o que as páginas de destino do site já dizem (nada inventado).
const EU_COUNTRIES = [
  "portugal", "espanha", "italia", "franca", "alemanha", "holanda", "paises baixos", "belgica", "irlanda",
  "austria", "grecia", "suecia", "dinamarca", "finlandia", "polonia", "republica tcheca", "hungria",
  "luxemburgo", "croacia", "eslovenia", "eslovaquia", "romenia", "bulgaria", "estonia", "letonia",
  "lituania", "malta", "chipre",
];
const plain = (value?: string) =>
  (value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

function destinationLine(destination: string | undefined, urgent: boolean) {
  const place = plain(destination);
  if (!place) return "";
  if (EU_COUNTRIES.some((country) => place.includes(country))) {
    const rule = "Para a União Europeia o processo leva de 4 a 5 meses, por causa da sorologia da raiva.";
    return urgent ? `${rule} Como a data está próxima, vamos ver o caminho mais rápido.` : rule;
  }
  if (place.includes("argentina")) return "Para a Argentina o processo costuma ficar pronto em 30 a 45 dias.";
  return "";
}

// Previsão de embarque (pedido do Igor, 15/12/2026): data aproximada no meio da faixa escolhida.
// Data exata do calendário vai como veio; "Mais de 6 meses ou sem data" e vazio não mandam nada.
export function boardingDate(period: string | undefined, now = new Date()) {
  const raw = (period ?? "").trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const value = plain(raw);
  const date = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const addMonths = (months: number, days = 0) => {
    date.setUTCMonth(date.getUTCMonth() + months);
    date.setUTCDate(date.getUTCDate() + days);
  };
  if (value.includes("30 dias")) addMonths(0, 15);
  else if (value.includes("1 a 3")) addMonths(2);
  else if (value.includes("3 a 6")) addMonths(4, 15);
  else if (value.includes("6 a 12")) addMonths(9);
  else return undefined;
  return date.toISOString().slice(0, 10);
}

function periodText(period?: string) {
  const value = plain(period);
  if (!value) return "";
  if (value.includes("30 dias")) return "com embarque nos próximos 30 dias";
  if (value.includes("1 a 3")) return "com embarque em 1 a 3 meses";
  if (value.includes("3 a 6")) return "com embarque em 3 a 6 meses";
  if (value.includes("6 a 12")) return "com embarque em 6 a 12 meses";
  return "";
}

function petText(lead: CrmLead) {
  const species = (lead.species ?? "").split(",").map((item) => item.trim().toLowerCase()).filter(Boolean);
  const names = (lead.pet_name ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  const breed = (lead.breed ?? "").split(",")[0]?.trim();
  if (names.length > 1) return `de ${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`;
  if (species.length > 1) return "dos seus pets";
  const kind = species[0] && !["outro", "outro pet"].includes(species[0]) ? species[0] : "pet";
  const breedPart = breed && !/^(srd|sem raca|vira-lata)/i.test(plain(breed)) ? `, ${breed}` : "";
  const breedName = breedPart.replace(/^, /, "");
  if (names.length === 1) return `de *${names[0]}*, seu ${breedName || kind}`;
  return `do seu *${breedName || kind}*`;
}

function docPet(lead: CrmLead) {
  const names = (lead.pet_name ?? "").split(",").map((item) => item.trim()).filter(Boolean);
  if (names.length === 1) return `de *${names[0]}*`;
  if (names.length > 1) return "dos seus pets";
  return "do seu pet";
}

export function firstMessage(lead: CrmLead, withJadi = false) {
  // Pedido do Igor (14/12/2026): a Maya (assistente do comercial) já se apresenta na mensagem do
  // site, curta e personalizada, e termina com uma pergunta (CTA) para a pessoa responder.
  // Negrito do WhatsApp (*texto*) e um emoji.
  const firstName = lead.name.split(/\s+/)[0];
  const route =
    lead.origin && lead.destination
      ? `de *${withFlag(lead.origin)} para ${withFlag(lead.destination)}*`
      : lead.destination
        ? `para *${withFlag(lead.destination)}*`
        : "";
  const when = periodText(lead.period);
  const caseLine =
    `Passando pra avisar que recebi a análise da viagem ${petText(lead)}` +
    (route ? `, ${route}` : "") +
    (when ? `, ${when}` : "") +
    ".";
  return [
    `Oi, ${firstName}! Aqui é a Maya, da *Embarpet* \u{1F43E}`,
    [caseLine, destinationLine(lead.destination, lead.urgent === true || when.includes("30 dias"))].filter(Boolean).join(" "),
    // Sem a Maya no número (fluxo atual), avisa que uma pessoa chama; com a Maya a conversa segue na hora.
    withJadi ? "" : "Uma especialista te chama por aqui no horário comercial.",
    `Pra já adiantar: você já tem algum documento para a viagem ${docPet(lead)}? Pode ser vacina, microchip ou atestado.`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

// Etiquetas do smbot (códigos copiados do painel em 14/12/2026; a API não lista etiquetas).
const TAG = {
  atendimentoInicial: "368dc9dc-480a-4e32-9c57-da8b2db242b0",
  altaPrioridade: "0080f83c-162c-4f21-9e54-4ef0f24afada",
  radarFuturo: "b0114c32-1002-4b66-b0ac-8cf4584fa71b",
  adsGoogle: "f9ad3ec4-e943-4129-a011-75ce9a9b37c2",
  campanha: "81c34c0c-3455-44a8-b305-58cc89a31a8f",
  australia: "dbdc789e-8be3-44b3-83b3-fa262a5e681b",
  nacional: "8e40adfb-19c7-43d4-8d21-6357882c4485",
  importacao: "6ae9339a-72bc-4fee-af3d-188314137e8f",
  braquicefalico: "cbaa4193-9e28-406f-8d44-77ae15fb561e",
  exotico: "0570098c-bd58-47db-803e-e39ab069d3f2",
  petLuxo: "12fb5055-8c2d-4dd0-9363-81ab7c903323",
  suporteEmocional: "35618dd1-6cba-457e-abfd-8103298172f9",
};
const BRACHY = ["pug", "bulldog", "buldogue", "shih", "lhasa", "boxer", "boston", "pequines", "pekingese", "cavalier", "persa", "exotico de pelo curto", "himalaia", "dogue de bordeaux", "chow"];

export function tagsFor(lead: CrmLead) {
  const tags = new Set<string>([TAG.atendimentoInicial]);
  const period = plain(lead.period);
  if (lead.urgent || period.includes("30 dias")) tags.add(TAG.altaPrioridade);
  if (period.includes("6+") || period.includes("mais de 6") || period.includes("6 a 12")) tags.add(TAG.radarFuturo);

  const attribution = (lead.attribution ?? {}) as Record<string, unknown>;
  const utmSource = plain(String(attribution.utm_source ?? ""));
  if (attribution.gclid || utmSource.includes("google")) tags.add(TAG.adsGoogle);
  else if (attribution.fbclid || /\b(facebook|instagram|meta|fb|ig)\b/.test(utmSource) || attribution.utm_campaign) tags.add(TAG.campanha);

  const origin = plain(lead.origin);
  const destination = plain(lead.destination);
  if (destination.includes("australia")) tags.add(TAG.australia);
  if (destination.includes("brasil")) tags.add(origin && !origin.includes("brasil") ? TAG.importacao : TAG.nacional);

  const breed = plain(lead.breed);
  if (breed && BRACHY.some((name) => breed.includes(name))) tags.add(TAG.braquicefalico);
  const species = plain(lead.species).split(",").map((item) => item.trim()).filter(Boolean);
  if (species.some((item) => !["cachorro", "cao", "gato", "dog", "cat", "perro", "gato"].includes(item))) tags.add(TAG.exotico);

  const where = plain(`${lead.source} ${lead.page ?? ""}`);
  if (where.includes("petluxo") || where.includes("pet-luxo") || where.includes("luxury")) tags.add(TAG.petLuxo);
  if (where.includes("suporte-emocional") || where.includes("suporte_emocional") || where.includes("emotional")) tags.add(TAG.suporteEmocional);
  return [...tags];
}

/** Linhas de origem da anotação: página, primeira página, canal, aparelho e UTMs. */
function originLines(lead: CrmLead) {
  const o = lead.originInfo;
  if (!o) return [];
  const page = lead.page ? `${o.page_label ?? lead.page} (${lead.page})` : o.page_label;
  const landingPath = o.landing_page?.split("?")[0];
  const utms = [o.utm_source && `utm_source=${o.utm_source}`, o.utm_medium && `utm_medium=${o.utm_medium}`, o.utm_campaign && `utm_campaign=${o.utm_campaign}`]
    .filter(Boolean)
    .join(", ");
  return [
    page ? `Página do envio: ${page}` : "",
    landingPath && landingPath !== lead.page ? `Entrou no site por: ${o.landing_label ?? landingPath} (${landingPath})` : "",
    o.channel ? `Canal: ${o.channel}${o.referrer ? ` (veio de ${o.referrer})` : ""}` : "",
    o.device ? `Aparelho: ${o.device}` : "",
    utms ? `UTM: ${utms}` : "",
  ];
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
    ...originLines(lead),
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

/** A mesma data (AAAA-MM-DD) nos formatos que o campo Data do smbot pode aceitar, na ordem de tentativa. */
function dateCandidates(iso: string) {
  const [y, m, d] = iso.split("-");
  return [
    { label: "DD/MM/AAAA", value: `${d}/${m}/${y}` },
    { label: "ISO com hora (meia-noite de Brasília)", value: `${iso}T03:00:00.000Z` },
    { label: "AAAA-MM-DD 00:00:00", value: `${iso} 00:00:00` },
    { label: "AAAA-MM-DD", value: iso },
  ];
}

export async function sendToCrm(lead: CrmLead): Promise<CrmResult> {
  const token = env("SMBOT_API_TOKEN");
  const botNumber = env("SMBOT_BOT_NUMBER")?.replace(/\D/g, "");
  if (!token || !botNumber) return { status: "desligado" };

  const base = (env("SMBOT_API_URL") || "https://api.mz-wlpartners.com/v2").replace(/\/+$/, "");
  const jadiTest = isJadiTest(lead);
  const channel = { id: jadiTest ? JADI_TEST.botNumber : botNumber, type: env("SMBOT_BOT_TYPE") || "WHATSAPP" };
  // Nomes de integração dos campos customizados do smbot (Configurações > Campos Customizados).
  // A JADI lê esses campos como contexto, então ela não pergunta de novo o que o site já pegou.
  const petCount = (lead.species ?? "").split(",").map((item) => item.trim()).filter(Boolean).length;
  const attribution = (lead.attribution ?? {}) as Record<string, unknown>;
  // Ex.: "Site | Pet Luxo | Meta Ads | campanha-dezembro" (sem a origem calculada, o formato antigo).
  const leadOrigin = (
    lead.originInfo
      ? ["Site", lead.originInfo.page_label ?? lead.source, lead.originInfo.channel, attribution.utm_campaign]
      : ["Site", lead.source, attribution.utm_source, attribution.utm_campaign]
  )
    .filter(Boolean)
    .join(" | ");
  const notes = [
    lead.period && `Período: ${lead.period}`,
    lead.species && `Pet: ${lead.species}`,
    lead.breed && `Raça: ${lead.breed}`,
    lead.size && `Peso/porte: ${lead.size}`,
    lead.urgent ? "URGENTE (embarque em até 30 dias)" : undefined,
    lead.originInfo?.summary && `Origem: ${lead.originInfo.summary}`,
    `Lead do site: ${lead.leadId}`,
  ]
    .filter(Boolean)
    .join(" | ");
  const fieldValues: Record<string, string | undefined> = {
    email: lead.email,
    origemDaViagem: lead.origin,
    pasDeDestino: lead.destination,
    nomeDosPets: lead.pet_name,
    telefone: lead.phone ? `+${lead.phone}` : undefined,
    previsaoDeEmbarque: boardingDate(lead.period),
    quantidadeDePets: petCount ? String(petCount) : undefined,
    origemDoLead: leadOrigin,
    observacoes: notes,
    // Campos novos (16/12/2026): só aparecem no smbot depois de criados lá com esses nomes de
    // integração; até lá o envio tira os dois sozinho e o contato entra normalmente.
    paginaDeOrigem: lead.originInfo?.page_label && lead.page ? `${lead.originInfo.page_label} (${lead.page})` : undefined,
    canalDoLead: lead.originInfo?.channel,
  };
  const fields = Object.entries(fieldValues)
    .filter(([, value]) => value)
    .map(([name, value]) => ({ name, value: String(value) }));

  try {
    // Campo que não existe no smbot derruba o contato inteiro ("Invalid field name X"):
    // tira esse campo e manda de novo, pra o contato sempre entrar.
    let sendFields = fields;
    const skipped: string[] = [];
    // Previsão de embarque: o campo do smbot é do tipo Data e recusou "AAAA-MM-DD" (17/12/2026), e a
    // documentação não diz o formato. Tenta um formato por vez; o primeiro aceito fica anotado em
    // `formatoDaData`, e os recusados em `tentativasDaData`, pra fixar o certo depois.
    const isoDate = fields.find((field) => field.name === "previsaoDeEmbarque")?.value;
    const dateFormats = isoDate ? dateCandidates(isoDate) : [];
    let dateFormat = 0;
    const dateTries: { formato: string; erro: string }[] = [];
    const withDate = (list: typeof fields) =>
      list.map((field) => (field.name === "previsaoDeEmbarque" ? { ...field, value: dateFormats[dateFormat].value } : field));
    if (dateFormats.length) sendFields = withDate(sendFields);
    const sendContact = () =>
      post(`${base}/contacts`, token, {
        channel,
        contact: { id: lead.phone, name: lead.name, lead: true, ignoreBot: false, ignoreLead: false, fields: sendFields },
      });
    let contact = await sendContact();
    for (let tries = 0; !contact.ok && tries < fields.length + dateFormats.length; tries++) {
      const message = String((contact.body as { message?: unknown } | null)?.message ?? "");
      const invalid = message.match(/Invalid field name\s+(\S+)/i)?.[1];
      if (invalid && sendFields.some((field) => field.name === invalid)) {
        skipped.push(invalid);
        sendFields = sendFields.filter((field) => field.name !== invalid);
      } else if (sendFields.some((field) => field.name === "previsaoDeEmbarque")) {
        // Recusou por outro motivo com a data no pacote: troca o formato; sem formato sobrando, tira a data.
        dateTries.push({ formato: dateFormats[dateFormat].label, erro: message.slice(0, 200) });
        dateFormat++;
        if (dateFormat < dateFormats.length) sendFields = withDate(sendFields);
        else {
          skipped.push("previsaoDeEmbarque");
          sendFields = sendFields.filter((field) => field.name !== "previsaoDeEmbarque");
        }
      } else break;
      contact = await sendContact();
    }
    if (dateTries.length) Object.assign(contact, { tentativasDaData: dateTries });
    if (contact.ok && sendFields.some((field) => field.name === "previsaoDeEmbarque"))
      Object.assign(contact, { formatoDaData: dateFormats[dateFormat].label });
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

      // Etiquetas do caso (destino, prioridade, origem do anúncio, raça...).
      // Uma por vez: se uma etiqueta já está no atendimento, o smbot recusa o pacote inteiro
      // ("Tag already exists on ticket"), então cada uma vai sozinha e essa recusa é ignorada.
      const tagResults = await Promise.all(
        tagsFor(lead).map((uuid) =>
          post(`${base}/tickets/${ticketUuid}/tags`, token, [{ uuid }])
            .then((result) => ({
              uuid,
              ok: result.ok || /already exists/i.test(JSON.stringify(result.body)),
              http: result.http,
            }))
            .catch((error) => ({ uuid, ok: false, http: 0, error: String(error) })),
        ),
      );
      const tags = { ok: tagResults.every((item) => item.ok), itens: tagResults };

      // Primeira mensagem: o envio direto exige o plano API Completa, então agenda a mensagem
      // no atendimento para daqui a 1 minuto (a mensagem programada não tem essa trava).
      const startAt = new Date(Date.now() + 60_000).toISOString().replace(/\.\d{3}Z$/, ".000Z");
      const scheduled = await post(`${base}/tickets/${ticketUuid}/scheduled-messages/wa/qrcode`, token, {
        name: "Boas-vindas do site",
        description: "Primeira mensagem para quem pediu a análise no site",
        startAt,
        createFollowUp: false,
        messages: [{ type: "TEXT", text: firstMessage(lead, jadiTest) }],
        recurrence: { type: "NO_REPEAT" },
        reminder: { type: "MINUTE", value: 1 },
      });
      // Teste da JADI: espera as boas-vindas saírem e passa o atendimento para a JADI.
      let jadi: unknown;
      if (jadiTest && scheduled.ok) {
        await new Promise((resolve) => setTimeout(resolve, JADI_HANDOFF_DELAY_MS));
        // Se o atendimento já tem a etiqueta (o smbot reaproveita atendimento aberto), a automação
        // não dispara: tira a etiqueta antes de pôr de novo.
        await fetch(`${base}/tickets/${ticketUuid}/tags/${TAG_PASSAR_PARA_JADI}`, {
          method: "DELETE",
          headers: { "client-token": token },
        }).catch(() => undefined);
        jadi = await post(`${base}/tickets/${ticketUuid}/tags`, token, [{ uuid: TAG_PASSAR_PARA_JADI }]).catch(
          (error) => ({ ok: false, http: 0, body: String(error) }),
        );
      }
      return {
        status: scheduled.ok ? "enviado" : "erro",
        response: { contato: contact, atendimento: ticket, anotacao: note, etiquetas: tags, mensagem: scheduled, jadi },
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
