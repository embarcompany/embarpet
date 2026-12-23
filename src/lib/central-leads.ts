import type { PublicLead } from "../lead-contract";
import { readConsent } from "./consent";

/**
 * Aviso para a Central de Leads (Igor, 23/12/2026). Quem envia é o adaptador que o GTM carrega
 * (www.embarpet.com.br/leads/form-discovery.js); o site só avisa, uma vez por registro confirmado.
 * - Vai só pelo evento do navegador, nunca pelo dataLayer: as respostas não chegam aos anúncios.
 * - Sem aceite de medição o GTM não carrega: nada é avisado nem guardado.
 * - Um ponto só de entrega, a /obrigado, para página, modal e Maya. Cada fluxo tem o seu seletor:
 *   section.ep-diagnostic-flow[data-ep-flow="pagina"], ="modal" ou ="maya".
 * - submission_id nasce no envio e é o mesmo no registro, na confirmação tardia e no aviso.
 */
export type LeadFlow = "pagina" | "modal" | "maya";
/** O que a Central precisa além do lead. `id` é o mesmo do envio até a /obrigado. */
export type Submission = { id: string; flow: LeadFlow; petCount: number };
type Delivery = {
  name: string; email: string; phone: string;
  detail: { form_flow: LeadFlow; submission_id: string; form_page: string; form_source: string };
  draft: Record<string, string | number | undefined>;
};

/** Desligado em 23/12/2026 a pedido do responsável pela Central, até alinhar a identificação dos fluxos.
 *  Para ligar: VITE_CENTRAL_LEADS=on, só depois de a Central aprovar os três seletores. */
const ENABLED: boolean = import.meta.env.VITE_CENTRAL_LEADS === "on";
const KEY = "ep_central";
const ADAPTER = 'script[src*="/leads/form-discovery.js"]';
const directions: Record<string, string> = { exportacao: "export", importacao: "import" };

function toDelivery(lead: PublicLead, { id, flow, petCount }: Submission): Delivery {
  const weight = Number(lead.size?.trim().replace(",", ".") || NaN);
  return {
    name: lead.name ?? "",
    email: lead.email ?? "",
    phone: lead.phone ?? "",
    detail: { form_flow: flow, submission_id: id, form_page: lead.page, form_source: lead.source },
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
function dispatch({ name, email, phone, detail, draft }: Delivery) {
  const section = document.createElement("section");
  section.className = "ep-diagnostic-flow";
  section.dataset.epFlow = detail.form_flow;
  section.hidden = true;
  for (const [autocomplete, value] of [["name", name], ["email", email], ["tel", phone]]) {
    if (!value) continue;
    const input = document.createElement("input");
    input.setAttribute("autocomplete", autocomplete);
    input.value = value;
    section.append(input);
  }
  document.body.prepend(section);
  try {
    window.dispatchEvent(new CustomEvent("embarp:conversion", { detail: { event: "analysis_completed", persisted: true, ...detail, draft } }));
  } finally {
    section.remove();
  }
}

/** Formulário aberto direto em /analise ou /viajar é "pagina"; aberto por cima de outra página é "modal". */
export function formFlow(): LeadFlow {
  const entry = performance.getEntriesByType("navigation")[0]?.name;
  return entry && /^(\/(en|es|ja))?\/(analise|viajar)\/?$/.test(new URL(entry).pathname) ? "pagina" : "modal";
}

/** Só chamar com o registro confirmado (leadId). Guarda para a /obrigado avisar. */
export function notifyCentral(lead: PublicLead, submission: Submission) {
  if (!ENABLED || readConsent()?.analytics !== true) return;
  try { window.sessionStorage.setItem(KEY, JSON.stringify(toDelivery(lead, submission))); } catch { /* sem storage: fica só o CRM */ }
}

let waiting = false;

/** Na /obrigado: espera o adaptador carregar, avisa uma vez e apaga os dados desta aba. */
export function deliverToCentral() {
  if (!ENABLED) { try { window.sessionStorage.removeItem(KEY); } catch { /* sem storage */ } return; }
  if (waiting) return;
  try { if (!window.sessionStorage.getItem(KEY)) return; } catch { return; }
  waiting = true;
  // Medição já aceita: carrega agora, sem esperar o primeiro toque na página.
  (window as Window & { __embarpLoadMarketing?: (choice: { analytics: boolean }) => void }).__embarpLoadMarketing?.({ analytics: true });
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
  let script: HTMLScriptElement | null = null;
  let finished = 0;
  const poll = window.setInterval(() => {
    if (!script) {
      script = document.querySelector<HTMLScriptElement>(ADAPTER);
      script?.addEventListener("load", deliver, { once: true });
      // Não carregou: para aqui e mantém guardado, para a próxima abertura da /obrigado.
      script?.addEventListener("error", () => { window.clearInterval(poll); window.clearTimeout(expire); waiting = false; }, { once: true });
    }
    // Pode ter carregado antes desta checagem: aí o "load" já passou.
    if (script && performance.getEntriesByName(script.src).some((entry) => (entry as PerformanceResourceTiming).responseEnd > 0) && ++finished > 1 && waiting) deliver();
  }, 300);
  const expire = window.setTimeout(() => {
    window.clearInterval(poll);
    try { window.sessionStorage.removeItem(KEY); } catch { /* sem storage */ }
    waiting = false;
  }, 5 * 60_000);
}
