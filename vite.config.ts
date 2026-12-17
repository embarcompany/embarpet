import { defineConfig, type Plugin } from "vite";
import { leadOrigin } from "./api/_lib/lead-origin";

/**
 * No `npm run dev` não existe a função da Vercel (/api/public/leads), então o
 * formulário caía sempre em /obrigado?registro=falhou, mesmo com produção funcionando.
 * Este plugin responde no lugar dela, só no computador: confere os mesmos campos
 * obrigatórios, mostra o lead no terminal e devolve um id falso. Não grava no
 * Supabase nem manda nada pro CRM ou pro WhatsApp.
 * O terminal mostra também a frase de origem que vai para o CRM.
 * Para ver a tela de falha localmente, use um WhatsApp terminado em 0000.
 */
function leadsDevMock(): Plugin {
  return {
    name: "embarpet-leads-dev-mock",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/api/public/leads", (req, res) => {
        const reply = (status: number, body: unknown) => {
          res.statusCode = status;
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify(body));
        };
        if (req.method !== "POST") return reply(405, { error: "Use POST" });

        let raw = "";
        req.on("data", (chunk) => (raw += chunk));
        req.on("end", () => {
          let body: Record<string, unknown>;
          try {
            body = JSON.parse(raw || "{}");
          } catch {
            return reply(400, { error: "JSON inválido" });
          }
          const phone = typeof body.phone === "string" ? body.phone.replace(/\D/g, "") : "";
          const name = typeof body.name === "string" ? body.name.trim() : "";
          if (!name || phone.length < 10 || phone.length > 15 || body.consent !== true) {
            return reply(422, { error: "Nome, WhatsApp e consentimento são obrigatórios." });
          }
          if (phone.endsWith("0000")) return reply(500, { error: "Falha simulada (WhatsApp terminado em 0000)." });

          const leadId = `dev-${Date.now()}`;
          const origin = leadOrigin({
            page: typeof body.page === "string" ? body.page : undefined,
            attribution: (body.attribution ?? {}) as Record<string, string>,
            userAgent: req.headers["user-agent"],
          });
          server.config.logger.info(
            `[lead local, não gravado] ${leadId} · ${String(body.source ?? "desconhecido")} · ` +
              `${String(body.origin ?? "?")} > ${String(body.destination ?? "?")}\n  Origem: ${origin.origin_summary}`,
          );
          reply(201, { leadId });
        });
      });
    },
  };
}

export default defineConfig({
  publicDir: "public",
  plugins: [leadsDevMock()],
});
