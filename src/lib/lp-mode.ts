// Modo anúncio sem saída (Igor, 22/12/2026). Quem chega por anúncio com ?lp=1 fica no site:
// - todo link interno leva o ?lp=1 junto (o topo enxuto continua em todas as páginas);
// - link para fora do site não abre (redes, imprensa, Instagram das histórias, Grupo Embarcompany);
// - o rodapé esconde redes e créditos (regras em site-header.css, com html[data-lp-mode]).
// WhatsApp direto já não existe antes do formulário; a página de obrigado fica como é.

export const isLpSearch = (search: string) => new URLSearchParams(search).get("lp") === "1";

function withLp(anchor: HTMLAnchorElement) {
  const raw = anchor.getAttribute("href");
  if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:")) return;
  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin || url.searchParams.get("lp") === "1") return;
  url.searchParams.set("lp", "1");
  anchor.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
}

function isExternal(anchor: HTMLAnchorElement) {
  const raw = anchor.getAttribute("href") ?? "";
  if (!/^https?:\/\//i.test(raw)) return false;
  return new URL(raw).origin !== window.location.origin;
}

export function installLpMode() {
  if (typeof window === "undefined" || !isLpSearch(window.location.search)) return;
  // A página de obrigado vem depois do formulário: o botão do WhatsApp dela continua valendo.
  if (/\/obrigado\/?$/.test(window.location.pathname)) return;
  document.documentElement.dataset.lpMode = "1";
  const anchorOf = (event: Event) => (event.target instanceof Element ? event.target.closest("a[href]") : null) as HTMLAnchorElement | null;
  // Antes do clique (mouse, toque ou teclado) o link interno já ganha o ?lp=1, inclusive para abrir em nova aba.
  const prepare = (event: Event) => { const anchor = anchorOf(event); if (anchor && !isExternal(anchor)) withLp(anchor); };
  document.addEventListener("pointerdown", prepare, true);
  document.addEventListener("focusin", prepare, true);
  document.addEventListener("click", (event) => {
    const anchor = anchorOf(event);
    if (!anchor) return;
    if (isExternal(anchor)) { event.preventDefault(); event.stopPropagation(); return; }
    withLp(anchor);
  }, true);
  document.addEventListener("auxclick", (event) => { const anchor = anchorOf(event); if (anchor && isExternal(anchor)) event.preventDefault(); }, true);
}
