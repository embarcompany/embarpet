import { clearCookie, ipKey, json, panelPassword, passwordMatches, sessionCookie } from "../_lib/painel-auth.js";
import { rpc } from "../_lib/supabase.js";

const MAX_TRIES = 8;

/** POST /api/painel/entrar { senha } · DELETE sai do painel. */
export async function POST(request: Request) {
  if (!panelPassword()) return json(503, { erro: "O painel ainda não tem senha configurada." });
  let senha: unknown;
  try {
    senha = ((await request.json()) as { senha?: unknown }).senha;
  } catch {
    return json(400, { erro: "Digite a senha." });
  }
  try {
    const ip = await ipKey(request);
    // A tentativa conta antes da conferência: pedidos ao mesmo tempo não furam o limite.
    if ((await rpc<number>("painel_tentativa", { p_ip: ip })) > MAX_TRIES)
      return json(429, { erro: "Muitas tentativas. Espere 15 minutos e tente de novo." });
    if (!(await passwordMatches(senha))) return json(401, { erro: "Senha incorreta." });
    await rpc("painel_tentativa_ok", { p_ip: ip });
    return json(200, { ok: true }, { "set-cookie": await sessionCookie() });
  } catch (error) {
    console.error("[painel] falha ao entrar", error);
    return json(500, { erro: "Não foi possível entrar agora. Tente de novo em alguns minutos." });
  }
}

export function DELETE() {
  return json(200, { ok: true }, { "set-cookie": clearCookie() });
}
