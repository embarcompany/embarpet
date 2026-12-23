import { LEAD_CONSENT_TEXT, type PublicLead } from "../../src/lead-contract.js";
import { sendToCrm } from "../_lib/crm.js";
import { env } from "../_lib/env.js";
import { leadOrigin } from "../_lib/lead-origin.js";
import { countRecentByIp, findRecentByPhone, insertLead, updateLead } from "../_lib/supabase.js";

/**
 * POST /api/public/leads
 * 1. valida e barra robô
 * 2. grava no Supabase (sempre primeiro: é o backup)
 * 3. manda pro CRM (smbot) e anota o resultado na mesma linha
 * Se o CRM falhar, o lead continua salvo com crm_status "erro" pra reenviar depois.
 */

const MAX_PER_IP_10_MIN = 5;
const DUPLICATE_WINDOW_HOURS = 24;

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

const text = (value: unknown, max: number) =>
  typeof value === "string" && value.trim() ? value.trim().replace(/\s+/g, " ").slice(0, max) : undefined;

function cleanPhone(value: unknown) {
  const digits = typeof value === "string" ? value.replace(/\D/g, "") : "";
  return digits.length >= 10 && digits.length <= 15 ? digits : undefined;
}

function cleanAttribution(value: unknown) {
  if (!value || typeof value !== "object") return {};
  const out: Record<string, string> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>).slice(0, 20)) {
    const v = text(raw, 300);
    if (v && /^[a-z_]{2,30}$/.test(key)) out[key] = v;
  }
  return out;
}

async function hashIp(ip: string) {
  const data = new TextEncoder().encode(`${env("LEAD_IP_SALT") ?? "embarpet"}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000).toISOString();

// Se as colunas de origem ainda não existirem no Supabase (migração 0003 não rodou), grava sem
// elas: o lead nunca se perde por causa disso, e a origem continua dentro de `attribution`.
const missingColumn = (error: unknown) => /PGRST204|column .* does not exist|Could not find the .* column/i.test(String(error));

async function insertLeadWithOrigin(row: Record<string, unknown>, origin: Record<string, unknown>) {
  try {
    return await insertLead({ ...row, ...origin });
  } catch (error) {
    if (!missingColumn(error)) throw error;
    console.error("[leads] colunas de origem faltando no Supabase; gravando sem elas", error);
    return insertLead(row);
  }
}

async function updateLeadWithOrigin(id: string, patch: Record<string, unknown>, origin: Record<string, unknown>) {
  try {
    await updateLead(id, { ...patch, ...origin });
  } catch (error) {
    if (!missingColumn(error)) throw error;
    await updateLead(id, patch);
  }
}

export async function POST(request: Request) {
  let body: PublicLead;
  try {
    body = (await request.json()) as PublicLead;
  } catch {
    return json(400, { error: "JSON inválido" });
  }

  // Robô preencheu o campo isca: responde como se tivesse dado certo e não grava nada.
  if (text(body.website, 200)) return json(200, {});

  const name = text(body.name, 120);
  const phone = cleanPhone(body.phone);
  const source = text(body.source, 80) ?? "desconhecido";
  if (!name || !phone || body.consent !== true) {
    return json(422, { error: "Nome, WhatsApp e consentimento são obrigatórios." });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "";
  const ipHash = ip ? await hashIp(ip) : null;

  try {
    if (ipHash && (await countRecentByIp(ipHash, minutesAgo(10))) >= MAX_PER_IP_10_MIN) {
      return json(429, { error: "Muitos envios seguidos. Tente de novo em alguns minutos." });
    }

    const attribution = cleanAttribution(body.attribution);
    const userAgent = text(request.headers.get("user-agent"), 300);
    const page = text(body.page, 300);
    const { origin_summary, ...originColumns } = leadOrigin({ page, attribution, userAgent });

    const row = {
      origin: text(body.origin, 120),
      destination: text(body.destination, 120),
      period: text(body.period, 80),
      direction: text(body.direction, 20),
      species: text(body.species, 120),
      size: text(body.size, 120),
      breed: text(body.breed, 200),
      pet_name: text(body.petName, 200),
      urgent: body.urgent === true,
      name,
      phone,
      email: text(body.email, 160)?.toLowerCase(),
      consent: true,
      consent_text: LEAD_CONSENT_TEXT,
      source,
      page,
      locale: text(body.locale, 10),
      attribution,
      ip_hash: ipHash,
      user_agent: userAgent,
    };
    const originRow = { ...originColumns, origin_summary };

    // A mesma pessoa mandou de novo em 24 h: atualiza a linha e não manda outra mensagem.
    const previous = await findRecentByPhone(phone, minutesAgo(DUPLICATE_WINDOW_HOURS * 60));
    if (previous) {
      const { consent_text: _ct, ...changes } = row;
      await updateLeadWithOrigin(previous.id, { ...changes, resubmissions: previous.resubmissions + (body.recheck === true ? 0 : 1) }, originRow);
      return json(200, { leadId: previous.id });
    }

    const lead = await insertLeadWithOrigin(row, originRow);

    const crm = await sendToCrm({ leadId: lead.id, ...row, email: row.email, source, originInfo: { ...originColumns, summary: origin_summary } });
    await updateLead(lead.id, {
      crm_status: crm.status,
      crm_attempts: crm.status === "desligado" ? 0 : lead.crm_attempts + 1,
      crm_response: crm.response ?? null,
      crm_sent_at: crm.status === "enviado" ? new Date().toISOString() : null,
    }).catch((error) => console.error("[leads] não anotou o status do CRM", lead.id, error));

    return json(201, { leadId: lead.id });
  } catch (error) {
    console.error("[leads] falha ao gravar", error);
    return json(500, { error: "Não foi possível registrar agora." });
  }
}

export function GET() {
  return json(405, { error: "Use POST" });
}
