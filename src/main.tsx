import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./tailwind.css";
import "./design-system/components.css";
import "./design-system/buttons.css";
import "./features/home/home.css";
import "./features/analysis/analysis.css";
import "./features/thank-you/thank-you.css";
import "./features/destinations/destinations.css";
import "./features/about/about.css";
import "./features/modalities/modalities.css";
import "./features/pet-luxo/pet-luxo.css";
import "./features/stories/stories.css";
import "./features/stories/stories-archive.css";
import "./features/stories/story-case.css";
import "./design-system/page-background.css";
import "./design-system/site-header.css";
import "./design-system/section-width.css";
import "./design-system/type-scale.css";
import { App } from "./app/App";
import { installLpMode } from "./lib/lp-mode";

// Anúncio com ?lp=1: links internos mantêm o modo e links para fora não abrem.
installLpMode();
import { captureAttribution } from "./lib/attribution";
import { installPanel } from "./lib/panel";

captureAttribution();
// Painel do site (/painel): coleta própria, só depois do aceite de medição.
installPanel();

// Depois de cada publicação, as partes antigas do site (Maya, análise, páginas) deixam de existir.
// Uma aba aberta antes disso não consegue abrir a Maya: recarrega a página uma vez e o toque volta a
// funcionar (Igor, 17/12/2026). A marca na aba evita recarregar em looping se a falha for outra.
window.addEventListener("vite:preloadError", (event) => {
  const key = "embarp:reloaded-after-deploy";
  try {
    const last = Number(sessionStorage.getItem(key) ?? 0);
    if (Date.now() - last < 60_000) return;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    // storage bloqueado: recarrega mesmo assim
  }
  event.preventDefault();
  window.location.reload();
});

// Celular: o campo tocado fica à vista acima do teclado (formulário de análise e Maya).
if (window.matchMedia("(max-width:900px), (pointer:coarse)").matches) {
  const isField = (el: Element | null): el is HTMLElement =>
    el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement ||
    (el instanceof HTMLInputElement && !["checkbox", "radio", "range", "button", "submit", "reset", "hidden"].includes(el.type));
  const reveal = () => {
    const el = document.activeElement;
    if (isField(el)) el.scrollIntoView({ block: "center", behavior: "smooth" });
  };
  document.addEventListener("focusin", (event) => { if (isField(event.target as Element)) window.setTimeout(reveal, 320); });
  window.visualViewport?.addEventListener("resize", () => window.setTimeout(reveal, 60));
}

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
