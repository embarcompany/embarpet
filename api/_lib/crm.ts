import { env } from "./env.js";

/**
 * Envio do lead pro CRM (smbot): cria o contato e manda a primeira mensagem no WhatsApp.
 *
 * PROVISÓRIO: a API do smbot ainda não foi documentada aqui. Enquanto SMBOT_API_URL
 * não estiver configurada, o envio fica "desligado" e o lead só vai pro Supabase.
 * Quando a documentação chegar, só este arquivo muda.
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
  const firstName = lead.name.split(/\s+/)[0];
  const route = [lead.origin, lead.destination].filter(Boolean).join(" para ");
  return (
    `Oi, ${firstName}! Aqui é da Embarpet. Recebemos a análise da viagem` +
    (lead.species ? ` do seu ${lead.species.toLowerCase()}` : " do seu pet") +
    (route ? ` (${route})` : "") +
    `. Já vou te chamar por aqui pra seguir com os próximos passos.`
  );
}

export async function sendToCrm(lead: CrmLead): Promise<CrmResult> {
  const url = env("SMBOT_API_URL");
  const token = env("SMBOT_API_TOKEN");
  if (!url || !token) return { status: "desligado" };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "POST",
      signal: controller.signal,
      headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
      body: JSON.stringify({
        external_id: lead.leadId,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        message: firstMessage(lead),
        fields: {
          origem: lead.origin,
          destino: lead.destination,
          quando: lead.period,
          pet: lead.species,
          raca: lead.breed,
          nome_do_pet: lead.pet_name,
          peso_kg: lead.size,
          urgente: lead.urgent ? "sim" : "não",
          ponto_do_site: lead.source,
        },
      }),
    });
    const text = await response.text();
    let body: unknown = text;
    try {
      body = JSON.parse(text);
    } catch {
      // resposta em texto puro
    }
    return { status: response.ok ? "enviado" : "erro", response: { http: response.status, body } };
  } catch (error) {
    return { status: "erro", response: { error: String(error) } };
  } finally {
    clearTimeout(timer);
  }
}
