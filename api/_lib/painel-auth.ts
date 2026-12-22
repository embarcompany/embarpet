import { env, envLookalike } from "./env.js";

/**
 * Entrada da equipe no painel do site. Uma senha só, guardada na Vercel (PAINEL_SENHA, mínimo 6 caracteres, escolha do Igor).
 * O navegador recebe um cookie assinado, que o JavaScript da página não lê. Trocar a senha derruba todo mundo.
 */
const COOKIE = "embarpet_painel";
const DAYS = 14;
const encoder = new TextEncoder();
const hex = (buffer: ArrayBuffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, "0")).join("");

export function panelPassword() {
  const password = env("PAINEL_SENHA");
  return password && password.length >= 6 && env("SUPABASE_SECRET_KEY") ? password : undefined;
}

/** Por que o painel está fechado, para quem cadastra a senha na Vercel saber o que corrigir. */
export function closedReason() {
  if (!env("SUPABASE_SECRET_KEY")) return "O painel está sem acesso ao banco.";
  if (env("PAINEL_SENHA")) return "A senha cadastrada tem menos de 6 caracteres. Cadastre uma maior e publique de novo.";
  if (envLookalike("PAINEL_SENHA")) return "O nome da senha está um pouco diferente. Ele precisa ser exatamente PAINEL_SENHA.";
  return "O site não encontrou a senha. Ela precisa estar no projeto do site, com o nome PAINEL_SENHA e Production marcado.";
}

async function hmac(message: string) {
  const secret = `${panelPassword()}:${env("SUPABASE_SECRET_KEY")}`;
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, encoder.encode(message)));
}

/** Compara sem revelar, pelo tempo, quantas letras acertaram. As duas pontas têm sempre 64 letras. */
function same(a: string, b: string) {
  let diff = a.length ^ b.length;
  for (let i = 0; i < 64; i++) diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return diff === 0;
}

export async function passwordMatches(typed: unknown) {
  const password = panelPassword();
  if (!password || typeof typed !== "string" || typed.length > 200) return false;
  return same(await hmac(`senha:${typed}`), await hmac(`senha:${password}`));
}

const cookie = (value: string, maxAge: number) => `${COOKIE}=${value}; Path=/api/painel; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;

export async function sessionCookie() {
  const until = String(Date.now() + DAYS * 86_400_000);
  return cookie(`${until}.${await hmac(`sessao:${until}`)}`, DAYS * 86_400);
}
export const clearCookie = () => cookie("", 0);

export async function hasSession(request: Request) {
  if (!panelPassword()) return false;
  const value = request.headers.get("cookie")?.split(/;\s*/).find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1) ?? "";
  const [until, signature] = value.split(".");
  if (!/^\d{13}$/.test(until ?? "") || !signature || Number(until) < Date.now()) return false;
  return same(signature, await hmac(`sessao:${until}`));
}

export async function ipKey(request: Request) {
  const ip = request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "sem-ip";
  return (await hmac(`ip:${ip}`)).slice(0, 32);
}

export const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });
