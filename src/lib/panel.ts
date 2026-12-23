import { channelFor, referrerHost } from "../../api/_lib/lead-origin";
import { LEAD_CONFIRMED_EVENT } from "./lead-registration";
import { CONSENT_SAVED_EVENT, readConsent } from "./consent";
import { pageParts } from "./panel-parts";

/**
 * Coleta própria do painel do site (/painel): visitas, etapas da análise, partes vistas e cliques.
 * - Só guarda e envia depois do aceite de medição. Sem aceite, nada sai do navegador.
 * - Nunca leva nome, telefone, e-mail, texto digitado nem a rota escolhida.
 * - O número da visita é sorteado e vive só nesta aba: não liga uma visita à outra.
 * - Aparelho que abriu o painel da equipe não conta.
 */
export type PanelFlow = "form" | "maya" | "return";
export type PanelStep = "opened" | "route" | "pets" | "contact" | "sent" | "failed" | "offered" | "continued" | "restarted";
type PanelEvent = {
  kind: "page" | "section" | "click" | "step";
  page: string; place?: string; label?: string; x?: number; y?: number;
  dead?: boolean; button?: boolean; flow?: PanelFlow; step?: PanelStep;
};
type Origin = { page: string; place: string };
type Visit = { id: string; channel: string; flows: Partial<Record<PanelFlow, Origin>>; sent?: string[] };

const ENDPOINT = "/api/public/visitas";
const VISIT_KEY = "embarp:panel-visit";
export const TEAM_KEY = "embarp:equipe";
const MAYA = "Balão da Maya";
const FORM = ".ep-diagnostic-flow";
// Aqui dentro a pessoa digita ou lê dado próprio: nenhum clique é anotado.
const PRIVATE = '[role="dialog"], [role="listbox"], [role="option"], .ep-cookie-consent, form, input, textarea, select, [contenteditable="true"]';
const CONTACT_LIKE = /@|\d[\d\s().-]{6,}\d/;

let visit: Visit | null = null;
let page = "/";
let queue: PanelEvent[] = [];
let sectionObserver: IntersectionObserver | undefined;
/** A /obrigado confirmou agora um registro que tinha falhado ou demorado. */
let confirmedHere = false;
let lastPlace: { name: string; at: number } | undefined;
// Etapa em que a pessoa está agora. Fica só na memória; vira registro apenas se houver aceite.
const current = new Map<PanelFlow, { origin: Origin; steps: Set<PanelStep> }>();

/** Avisado pelo formulário e pela Maya. Sem aceite, só atualiza a memória desta página. */
export function panelStep(flow: PanelFlow, step: PanelStep) {
  if (typeof window === "undefined") return;
  let state = current.get(flow);
  if (!state) {
    const recent = lastPlace && Date.now() - lastPlace.at < 3000 ? lastPlace.name : undefined;
    state = { origin: { page, place: flow === "maya" ? MAYA : recent ?? "Primeira tela" }, steps: new Set() };
    current.set(flow, state);
  }
  if (step === "opened") {
    // Abriu de novo por outro botão: vale o último botão que levou à análise.
    if (lastPlace && Date.now() - lastPlace.at < 3000 && flow === "form") state.origin = { page, place: lastPlace.name };
  }
  if (state.steps.has(step) && step !== "opened") return;
  state.steps.add(step);
  recordStep(flow, step, state.origin);
}

function recordStep(flow: PanelFlow, step: PanelStep, origin: Origin) {
  if (!visit) return;
  visit.flows[flow] = origin;
  saveVisit();
  push({ kind: "step", flow, step, page: origin.page, place: origin.place });
  if (step === "sent" || step === "failed") flush();
}

function saveVisit() {
  try { sessionStorage.setItem(VISIT_KEY, JSON.stringify(visit)); } catch { /* aba sem storage: vale só nesta página */ }
}

function loadVisit(): Visit {
  try {
    const saved = JSON.parse(sessionStorage.getItem(VISIT_KEY) ?? "null") as Visit | null;
    if (saved?.id && saved.flows) return saved;
  } catch { /* storage bloqueado */ }
  let attribution: Record<string, string> = {};
  try { attribution = JSON.parse(sessionStorage.getItem("embarp:attribution") ?? "{}"); } catch { /* sem origem */ }
  return { id: crypto.randomUUID(), channel: channelFor(attribution, referrerHost(attribution.referrer)).split(":")[0], flows: {} };
}

function push(event: PanelEvent) {
  if (!visit) return;
  queue.push(event);
  if (queue.length >= 40) flush();
}

function flush() {
  if (!visit || !queue.length) return;
  const body = JSON.stringify({ visit: visit.id, device: window.innerWidth <= 900 ? "celular" : "computador", channel: visit.channel, events: queue.splice(0, 60) });
  const blob = new Blob([body], { type: "application/json" });
  if (!navigator.sendBeacon?.(ENDPOINT, blob)) void fetch(ENDPOINT, { method: "POST", body: blob, keepalive: true }).catch(() => {});
}

const currentPage = () => window.location.pathname.replace(/\/+$/, "") || "/";
const isThankYou = () => /\/obrigado$/.test(page);

function watchSections() {
  sectionObserver?.disconnect();
  const seen = new Set<string>();
  const names = new Map<Element, string>();
  const see = (name: string, button: boolean) => {
    if (seen.has(name)) return;
    seen.add(name);
    push({ kind: "section", page, place: name, button });
  };
  // Conta como vista quando a parte ocupa um terço da tela, ou aparece quase inteira.
  sectionObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    if (entry.intersectionRect.height < window.innerHeight * 0.33 && entry.intersectionRatio < 0.8) return;
    const name = names.get(entry.target);
    if (name) see(name, Boolean(entry.target.querySelector(`.ep-ds-button--analysis, ${FORM}`)));
  }), { threshold: [0.05, 0.1, 0.2, 0.3, 0.4, 0.6, 0.8] });
  const scan = () => pageParts().forEach(({ name, element }) => {
    if (names.has(element)) return;
    names.set(element, name);
    sectionObserver?.observe(element);
  });
  scan();
  // Partes que carregam depois da primeira pintura.
  window.setTimeout(scan, 2500);
  if (document.querySelector(".ep-whatsapp-float")) see(MAYA, true);
  else window.setTimeout(() => { if (visit && document.querySelector(".ep-whatsapp-float")) see(MAYA, true); }, 2500);
}

const labelOf = (element: Element) => {
  const text = (element.getAttribute("aria-label") || element.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
  return text && !CONTACT_LIKE.test(text) ? text : undefined;
};

const placeOf = (target: Element) => {
  if (target.closest(".ep-whatsapp-float")) return { name: MAYA, element: undefined };
  return pageParts().find(({ element }) => element.contains(target));
};

function onClick(event: MouseEvent) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target || !event.isTrusted) return;
  const inForm = target.closest(FORM);
  if (target.closest('[role="dialog"], .ep-cookie-consent')) return;
  const part = placeOf(target);
  if (!part) return;
  lastPlace = { name: part.name, at: Date.now() };
  if (!visit || isThankYou() || (!inForm && target.closest(PRIVATE))) return;

  const control = target.closest('a, button, summary, label, [role="button"]');
  const dead = !inForm && !control && getComputedStyle(target).cursor !== "pointer"
    && Boolean(target.closest("img, picture, video, svg, h1, h2, h3, h4, p, span, strong, b, li"));
  const kind = target.closest("img, picture, video, svg") ? "Foto" : target.closest("h1, h2, h3, h4") ? "Título" : "Texto";
  const rect = part.element?.getBoundingClientRect();
  const ratio = (value: number) => Math.round(Math.min(1, Math.max(0, value)) * 1000) / 1000;
  push({
    kind: "click", page, place: part.name, dead,
    label: inForm ? "Formulário da análise" : control ? labelOf(control) : dead ? `${kind} em “${part.name}”` : undefined,
    ...(rect?.width && rect.height ? { x: ratio((event.clientX - rect.left) / rect.width), y: ratio((event.clientY - rect.top) / rect.height) } : {}),
  });
}

/** /obrigado: confirma o envio só se a análise foi aberta nesta visita e o registro foi confirmado. */
function recordSent() {
  if (!visit || !isThankYou()) return;
  const query = new URLSearchParams(window.location.search);
  const flow: PanelFlow = query.get("source") === "whatsapp_floating_widget" ? "maya" : "form";
  const origin = visit.flows[flow];
  if (!origin || visit.sent?.includes(flow)) return;
  const registration = confirmedHere ? null : query.get("registro");
  if (registration === "pendente") return;
  const failed = registration === "falhou";
  if (!failed) visit.sent = [...(visit.sent ?? []), flow];
  recordStep(flow, failed ? "failed" : "sent", origin);
}

const isTeam = () => { try { return localStorage.getItem(TEAM_KEY) === "1"; } catch { return false; } };

function start() {
  if (visit || isTeam() || readConsent()?.analytics !== true) return;
  visit = loadVisit();
  saveVisit();
  push({ kind: "page", page });
  // Quem aceitou com a análise já aberta entra na etapa em que está.
  current.forEach(({ origin, steps }, flow) => steps.forEach((step) => recordStep(flow, step, origin)));
  recordSent();
  if (!isThankYou()) watchSections();
}

function stop() {
  visit = null;
  queue = [];
  sectionObserver?.disconnect();
  try { sessionStorage.removeItem(VISIT_KEY); } catch { /* storage bloqueado */ }
}

export function installPanel() {
  if (typeof window === "undefined") return;
  page = currentPage();
  document.addEventListener("click", onClick, true);
  window.addEventListener("embarp:conversion", (event) => {
    const name = (event as CustomEvent<{ event?: string }>).detail?.event;
    if (name === "resume_offered") panelStep("return", "offered");
    if (name === "resume_continued") panelStep("return", "continued");
    if (name === "resume_restarted") panelStep("return", "restarted");
  });
  window.addEventListener(LEAD_CONFIRMED_EVENT, () => { confirmedHere = true; recordSent(); });
  window.addEventListener(CONSENT_SAVED_EVENT, () => (readConsent()?.analytics ? start() : stop()));
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
  window.addEventListener("pagehide", flush);
  window.setInterval(flush, 10_000);
  // Espera a página montar (as partes carregam sob demanda).
  window.setTimeout(start, 1200);
}
