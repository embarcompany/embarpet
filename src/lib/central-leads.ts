import type { PublicLead } from "../lead-contract";
import { readConsent } from "./consent";

/**
 * Aviso para a Central de Leads (Igor, 23/12/2026). Quem envia é o adaptador que o GTM carrega
 * (www.embarpet.com.br/leads/form-discovery.js); o site só avisa, uma vez por registro confirmado.
 * - Vai só pelo evento do navegador, nunca pelo dataLayer: as respostas não chegam aos anúncios.
 * - Sem aceite de medição o GTM não carrega: nada é avisado nem guardado.
 * - O adaptador lê a lista de formulários aprovados uma vez, pelo endereço em que a página abriu.
 *   Aberto direto em /analise, avisa na hora. Nos outros casos (home, destinos, Maya, confirmação
 *   tardia), avisa na /obrigado, que precisa estar aprovada na Central.
 */
type Delivery = { name: string; phone: string; draft: Record<string, string | number | undefined> };

/** Desligado em 23/12/2026 a pedido do responsável pela Central, até alinhar a identificação dos fluxos. */
const ENABLED: boolean = false;
const KEY = "ep_central";
const APPROVED_PATH = "/analise";
const ADAPTER = 'script[src*="/leads/form-discovery.js"]';
const directions: Record<string, string> = { exportacao: "export", importacao: "import" };

function toDelivery(lead: PublicLead, petCount: number): Delivery {
  const weight = Number(lead.size?.trim().replace(",", ".") || NaN);
  return {
    name: lead.name ?? "",
    phone: lead.phone ?? "",
    draft: {
      travel_direction: lead.direction ? directions[lead.direction] : lead.origin === "Brasil" ? "export" : lead.destination === "Brasil" ? "import" : undefined,
      origin_country: lead.origin,
      destination_country: lead.destination,
      travel_timing: lead.period,
      pet_count: petCount,
      pet_type: lead.species,
      pet_name: lead.petName,
      pet_breed_species: lead.breed,
      // Vários pets: a lista de pesos segue como texto.
      pet_weight_kg: Number.isFinite(weight) ? weight : lead.size || undefined,
    },
  };
}

/** O adaptador procura o contato em `section.ep-diagnostic-flow`: monta uma só para a leitura e tira em seguida. */
function dispatch({ name, phone, draft }: Delivery) {
  const section = document.createElement("section");
  section.className = "ep-diagnostic-flow";
  section.hidden = true;
  for (const [autocomplete, value] of [["name", name], ["tel", phone]]) {
    const input = document.createElement("input");
    input.setAttribute("autocomplete", autocomplete);
    input.value = value;
    section.append(input);
  }
  document.body.prepend(section);
  try {
    window.dispatchEvent(new CustomEvent("embarp:conversion", { detail: { event: "analysis_completed", persisted: true, draft } }));
  } finally {
    section.remove();
  }
}

const clean = (pathname: string) => pathname.replace(/\/+$/, "") || "/";
function openedOnApprovedPath() {
  const entry = performance.getEntriesByType("navigation")[0]?.name;
  return Boolean(entry) && clean(new URL(entry).pathname) === APPROVED_PATH && clean(window.location.pathname) === APPROVED_PATH;
}

/** Só chamar com o registro confirmado (leadId). */
export function notifyCentral(lead: PublicLead, petCount: number) {
  if (!ENABLED || readConsent()?.analytics !== true) return;
  const delivery = toDelivery(lead, petCount);
  if (openedOnApprovedPath() && document.querySelector(ADAPTER)) return dispatch(delivery);
  try { window.sessionStorage.setItem(KEY, JSON.stringify(delivery)); } catch { /* sem storage: fica só o CRM */ }
}

let waiting = false;

/** Na /obrigado: espera o adaptador carregar, avisa uma vez e apaga os dados desta aba. */
export function deliverToCentral() {
  if (!ENABLED) { try { window.sessionStorage.removeItem(KEY); } catch { /* sem storage */ } return; }
  if (waiting) return;
  try { if (!window.sessionStorage.getItem(KEY)) return; } catch { return; }
  waiting = true;
  const deliver = () => {
    window.clearInterval(poll);
    window.clearTimeout(expire);
    try {
      const raw = window.sessionStorage.getItem(KEY);
      window.sessionStorage.removeItem(KEY);
      if (raw) dispatch(JSON.parse(raw) as Delivery);
    } catch { /* dado inválido: fica só o CRM */ }
    waiting = false;
  };
  const poll = window.setInterval(() => {
    const script = document.querySelector<HTMLScriptElement>(ADAPTER);
    if (!script) return;
    window.clearInterval(poll);
    // Já carregou antes desta checagem: avisa logo. O tempo no fim cobre navegador sem essa medida.
    if (performance.getEntriesByName(script.src).some((entry) => (entry as PerformanceResourceTiming).responseEnd > 0)) window.setTimeout(() => { if (waiting) deliver(); }, 200);
    script.addEventListener("load", deliver, { once: true });
    window.setTimeout(() => { if (waiting) deliver(); }, 3000);
  }, 300);
  const expire = window.setTimeout(() => {
    window.clearInterval(poll);
    try { window.sessionStorage.removeItem(KEY); } catch { /* sem storage */ }
    waiting = false;
  }, 5 * 60_000);
}
