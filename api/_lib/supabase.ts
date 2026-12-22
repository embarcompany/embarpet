import { env } from "./env.js";

/**
 * Acesso mínimo ao Supabase pela API REST (PostgREST), sem SDK.
 * Usa a chave secreta: ignora o RLS, por isso só pode existir no servidor.
 */
function config() {
  const url = env("SUPABASE_URL");
  const key = env("SUPABASE_SECRET_KEY");
  if (!url || !key) throw new Error("SUPABASE_URL ou SUPABASE_SECRET_KEY não configurada");
  const headers: Record<string, string> = { apikey: key, "content-type": "application/json" };
  // Chave antiga (service_role) é um JWT e também vai no Authorization; a nova (sb_secret_) não.
  if (key.startsWith("eyJ")) headers.authorization = `Bearer ${key}`;
  return { base: `${url.replace(/\/$/, "")}/rest/v1`, headers };
}

async function request<T>(path: string, init: RequestInit & { prefer?: string } = {}): Promise<T> {
  const { base, headers } = config();
  const response = await fetch(`${base}${path}`, {
    ...init,
    headers: { ...headers, ...(init.prefer ? { prefer: init.prefer } : {}) },
  });
  if (!response.ok) throw new Error(`Supabase ${response.status}: ${await response.text()}`);
  const text = await response.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

export type LeadRow = { id: string; resubmissions: number; crm_attempts: number };

export function insertLead(row: Record<string, unknown>) {
  return request<LeadRow[]>("/leads?select=id,resubmissions,crm_attempts", {
    method: "POST",
    body: JSON.stringify(row),
    prefer: "return=representation",
  }).then((rows) => rows[0]);
}

/** Chama uma função do banco (usado pelo painel do site). */
export function rpc<T>(name: string, args: Record<string, unknown>) {
  return request<T>(`/rpc/${name}`, { method: "POST", body: JSON.stringify(args) });
}

export function updateLead(id: string, patch: Record<string, unknown>) {
  return request<void>(`/leads?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
    prefer: "return=minimal",
  });
}

export async function findRecentByPhone(phone: string, sinceIso: string) {
  const rows = await request<LeadRow[]>(
    `/leads?select=id,resubmissions,crm_attempts&phone=eq.${encodeURIComponent(phone)}` +
      `&created_at=gte.${encodeURIComponent(sinceIso)}&order=created_at.desc&limit=1`,
  );
  return rows[0];
}

export async function countRecentByIp(ipHash: string, sinceIso: string) {
  const rows = await request<{ id: string }[]>(
    `/leads?select=id&ip_hash=eq.${encodeURIComponent(ipHash)}&created_at=gte.${encodeURIComponent(sinceIso)}&limit=20`,
  );
  return rows.length;
}
