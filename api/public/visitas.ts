import { rpc } from "../_lib/supabase.js";

/**
 * POST /api/public/visitas: eventos do painel do site, enviados só depois do aceite de medição.
 * Lista fechada de campos: o que não estiver aqui é descartado. Não lê nem guarda IP.
 * Responde sempre 204: a medição nunca pode atrapalhar a navegação.
 */
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const PAGE = /^\/(?:(?:en|es|ja)(?:\/|$))?(?:(?:destinos|modalidades|historias)(?:\/[a-z0-9-]{1,60})?|sobre|quem-somos|pet-luxo|viajar|analise|obrigado|privacidade)?$/;
const CHANNELS = new Set(["Google Ads", "Meta Ads", "Instagram/Facebook orgânico", "TikTok", "Campanha", "Busca orgânica", "Assistente de IA", "WhatsApp", "Outro site", "Direto"]);
const KINDS = new Set(["page", "section", "click", "step"]);
const FLOWS = new Set(["form", "maya", "return"]);
const STEPS = new Set(["opened", "route", "pets", "contact", "sent", "failed", "offered", "continued", "restarted"]);
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit/i;
const CONTACT_LIKE = /@|\d[\d\s().-]{6,}\d/;
const MAX_BYTES = 40_000;

const done = () => new Response(null, { status: 204, headers: { "cache-control": "no-store" } });

const text = (value: unknown, max: number) => {
  if (typeof value !== "string") return undefined;
  const clean = value.replace(/\s+/g, " ").trim().slice(0, max);
  return clean && !CONTACT_LIKE.test(clean) ? clean : undefined;
};
const ratio = (value: unknown) => (typeof value === "number" && value >= 0 && value <= 1 ? value : undefined);

function cleanPage(value: unknown) {
  if (typeof value !== "string") return undefined;
  const path = value.length > 1 ? value.replace(/\/+$/, "") : value;
  if (!PAGE.test(path)) return "/pagina-nao-encontrada";
  return path.replace(/\/quem-somos$/, "/sobre").replace(/\/analise$/, "") || "/";
}

function cleanEvent(raw: unknown) {
  if (!raw || typeof raw !== "object") return undefined;
  const e = raw as Record<string, unknown>;
  const page = cleanPage(e.page);
  if (!page || typeof e.kind !== "string" || !KINDS.has(e.kind)) return undefined;
  const base = { kind: e.kind, page, place: text(e.place, 80) };
  if (e.kind === "page") return { kind: e.kind, page };
  if (e.kind === "section") return base.place ? { ...base, button: e.button === true } : undefined;
  if (e.kind === "click") return { ...base, label: text(e.label, 100), x: ratio(e.x), y: ratio(e.y), dead: e.dead === true };
  if (typeof e.flow !== "string" || !FLOWS.has(e.flow) || typeof e.step !== "string" || !STEPS.has(e.step)) return undefined;
  return { ...base, flow: e.flow, step: e.step };
}

export async function POST(request: Request) {
  try {
    const origin = request.headers.get("origin");
    if (!origin || new URL(origin).host !== (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))) return done();
    if (BOT.test(request.headers.get("user-agent") ?? "bot")) return done();
    const raw = await request.text();
    if (raw.length > MAX_BYTES) return done();
    const body = JSON.parse(raw) as Record<string, unknown>;
    if (typeof body.visit !== "string" || !UUID.test(body.visit) || !Array.isArray(body.events)) return done();
    const events = body.events.slice(0, 60).map(cleanEvent).filter(Boolean);
    if (!events.length) return done();
    await rpc("painel_gravar", {
      p_visit: body.visit,
      p_device: body.device === "computador" ? "computador" : "celular",
      p_channel: typeof body.channel === "string" && CHANNELS.has(body.channel) ? body.channel : "Direto",
      p_events: events,
    });
  } catch (error) {
    console.error("[visitas] não gravou", error instanceof Error ? error.message : error);
  }
  return done();
}
