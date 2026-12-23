import { PRIVACY_POLICY_APPROVED } from "./features/privacy/privacy-policy.js";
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
  /** A /obrigado conferindo um envio que demorou: não conta como reenvio da pessoa. */
  recheck?: boolean;
  consent: boolean;
};

export type LeadSubmission = { leadId?: string; whatsappUrl?: string };

/** Texto que a pessoa aceita ao enviar. Mudou o texto, muda a versão. */
// Com a política aprovada (PRIVACY_POLICY_APPROVED), o texto passa a citar a política e vira v3
// sozinho (pedido do Igor, 15/12/2026). Até lá segue o v2.
export const LEAD_CONSENT_TEXT = PRIVACY_POLICY_APPROVED
  ? "Ao enviar, você autoriza a Embarpet a falar com você pelo WhatsApp sobre esta viagem e a tratar seus dados como explica a Política de privacidade. v3"
  : "Ao enviar, você autoriza a Embarpet a falar com você pelo WhatsApp sobre esta viagem. v2";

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
