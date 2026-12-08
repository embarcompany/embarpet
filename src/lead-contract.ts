/**
 * Contrato único para qualquer ponto de conversão do site.
 * Hero, LP de destino, formulário completo e WhatsApp só mudam presentation/source.
 * O mesmo tipo é lido pela função /api/public/leads.
 */
export type PublicLead = {
  source: string;
  page: string;
  origin?: string;
  destination?: string;
  period?: string;
  direction?: "exportacao" | "importacao" | "planejamento";
  species?: string;
  /** Peso informado (kg). Mantido em `size` por compatibilidade com o chat. */
  size?: string;
  breed?: string;
  petName?: string;
  /** Viagem em menos de 30 dias. */
  urgent?: boolean;
  name?: string;
  phone?: string;
  email?: string;
  locale?: string;
  attribution?: Record<string, string>;
  /** Campo isca: fica escondido na tela; se vier preenchido, foi robô. */
  website?: string;
  consent: boolean;
};

export type LeadSubmission = { leadId?: string; whatsappUrl?: string };

/** Texto que a pessoa aceita ao enviar. Mudou o texto, muda a versão. */
export const LEAD_CONSENT_TEXT =
  "Ao continuar, você autoriza a Embarpet a falar com você pelo WhatsApp sobre esta viagem. v1";

/**
 * `keepalive` deixa o envio terminar mesmo se a página navegar logo em seguida
 * (o diagnóstico vai direto pra /obrigado).
 */
export async function submitLead(lead: PublicLead, endpoint = "/api/public/leads"): Promise<LeadSubmission> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(lead),
    keepalive: true,
  });
  if (!response.ok) throw new Error("Não foi possível registrar o interesse agora.");
  return response.json() as Promise<LeadSubmission>;
}

export function whatsappMessage(lead: PublicLead) {
  const route = [lead.origin, lead.destination].filter(Boolean).join(" → ") || "rota ainda não definida";
  return "Olá! Quero analisar a viagem do meu pet. Rota: " + route + ". Origem do contato: " + lead.source + ".";
}
