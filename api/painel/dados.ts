import { pageLabel } from "../_lib/lead-origin.js";
import { hasSession, json } from "../_lib/painel-auth.js";
import { rpc } from "../_lib/supabase.js";

type Row = { page: string; v: number; a: number; e: number };

/** GET /api/painel/dados?dias=30&aparelho=celular[&pagina=/pet-luxo]. Só com a sessão da equipe. */
export async function GET(request: Request) {
  if (!(await hasSession(request))) return json(401, { erro: "Entre com a senha da equipe." });
  const query = new URL(request.url, "http://painel").searchParams;
  const dias = Number(query.get("dias"));
  const aparelho = query.get("aparelho") ?? "todos";
  if (![7, 30, 90].includes(dias) || !["todos", "celular", "computador"].includes(aparelho)) return json(400, { erro: "Filtro inválido." });
  const pagina = query.get("pagina");
  try {
    if (pagina) {
      if (aparelho === "todos" || pagina.length > 90) return json(400, { erro: "Filtro inválido." });
      return json(200, await rpc("painel_mapa", { p_dias: dias, p_aparelho: aparelho, p_pagina: pagina }));
    }
    const data = await rpc<{ paginas: Row[] }>("painel_resumo", { p_dias: dias, p_aparelho: aparelho === "todos" ? null : aparelho });
    return json(200, {
      ...data,
      paginas: data.paginas.filter((row) => !/\/(obrigado|privacidade)$/.test(row.page))
        .map((row) => ({ ...row, nome: row.page === "/pagina-nao-encontrada" ? "Página não encontrada" : pageLabel(row.page) })),
    });
  } catch (error) {
    console.error("[painel] falha ao ler", error);
    return json(500, { erro: "Não foi possível ler os números agora. Tente de novo em alguns minutos." });
  }
}
