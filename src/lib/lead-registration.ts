import { submitLead, type PublicLead } from "../lead-contract";
import { trackConversionEvent } from "./analytics";
import { deliverToCentral, notifyCentral } from "./central-leads";

/**
 * Análise concluída só conta com registro confirmado: o servidor devolveu o leadId
 * (Igor, 23/12/2026). Falhou ou demorou: a /obrigado confirma e só então conta.
 */
export type Registration = "ok" | "falhou" | "pendente";
type Conversion = { event: Parameters<typeof trackConversionEvent>[0]; payload: Parameters<typeof trackConversionEvent>[1] };
type Handoff = { registration: Exclude<Registration, "ok">; lead: PublicLead; petCount: number; conversions: Conversion[] };

export const LEAD_CONFIRMED_EVENT = "embarp:lead-confirmed";
const HANDOFF_KEY = "ep_lead_retry";
const WAIT_MS = 3000;
/** Demorou: dá tempo de o primeiro envio terminar de gravar antes de conferir, para não duplicar. */
const RECHECK_DELAY_MS = 4000;

const track = (conversions: Conversion[]) => conversions.forEach(({ event, payload }) => trackConversionEvent(event, payload));

/** Sem leadId não houve registro (é o que o servidor responde ao campo isca de robô). */
async function submitConfirmed(lead: PublicLead) {
  const { leadId } = await submitLead(lead);
  if (!leadId) throw new Error("Registro sem confirmação.");
}

/** Envia e espera até 3 s. Só "ok" conta na hora; o resto vai para a /obrigado, só nesta aba (nunca na URL). */
export async function registerLead(lead: PublicLead, petCount: number, conversions: Conversion[]): Promise<Registration> {
  const registration = await Promise.race<Registration>([
    submitConfirmed(lead).then(() => "ok" as const, () => "falhou" as const),
    new Promise((resolve) => window.setTimeout(() => resolve("pendente"), WAIT_MS)),
  ]);
  if (registration === "ok") {
    track(conversions);
    notifyCentral(lead, petCount);
  }
  try {
    if (registration === "ok") window.sessionStorage.removeItem(HANDOFF_KEY);
    else window.sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({ registration, lead, petCount, conversions } satisfies Handoff));
  } catch { /* sem storage: fica só o WhatsApp */ }
  return registration;
}

let checking: Promise<boolean> | undefined;

/** Na /obrigado: tenta de novo (falhou) ou confere (demorou). Uma vez só por página aberta. */
export function confirmPendingLead(): Promise<boolean> {
  checking ??= (async () => {
    let handoff: Handoff | null = null;
    try {
      handoff = JSON.parse(window.sessionStorage.getItem(HANDOFF_KEY) ?? "null") as Handoff | null;
      window.sessionStorage.removeItem(HANDOFF_KEY);
    } catch { /* sem storage */ }
    if (!handoff?.lead) return false;
    const pending = handoff.registration === "pendente";
    if (pending) await new Promise((resolve) => window.setTimeout(resolve, RECHECK_DELAY_MS));
    try {
      await submitConfirmed(pending ? { ...handoff.lead, recheck: true } : handoff.lead);
    } catch { return false; }
    track(handoff.conversions);
    notifyCentral(handoff.lead, handoff.petCount);
    deliverToCentral();
    window.dispatchEvent(new Event(LEAD_CONFIRMED_EVENT));
    return true;
  })();
  return checking;
}
