// Modo anúncio sem saída (Igor, 22 e 23/12/2026). Quem reconhece o anúncio é o script do <head> em
// index.html, que põe html[data-lp-mode] só nas páginas de destinos (ou com ?lp=1 no endereço). Aqui fica a trava única dos links, para não depender de lembrar
// de cada botão do site. O que some da tela (menu, idioma, rodapé, botões de navegar) está em site-header.css.
//
// - âncora da própria página, telefone e e-mail: funcionam;
// - Política de privacidade: abre em outra aba, já em modo anúncio, para não perder o formulário;
// - logo: não faz nada;
// - qualquer outra página do site (cartões de história e de modalidade): abre a análise;
// - link para fora: não abre.
export const OPEN_ANALYSIS_EVENT = "embarp:open-analysis";

type Rule = "allow" | "privacy" | "analysis" | "block";

const clean = (pathname: string) => pathname.replace(/^\/(en|es|ja)(?=\/|$)/, "").replace(/\/+$/, "") || "/";
/** O pop-up da home troca o endereço para /analise: é a mesma página. */
const samePage = (a: string, b: string) => (clean(a) === "/analise" ? "/" : clean(a)) === (clean(b) === "/analise" ? "/" : clean(b));

export function lpRule(anchor: HTMLAnchorElement, here: Location = window.location): Rule {
  const raw = anchor.getAttribute("href") ?? "";
  if (/^(#|mailto:|tel:)/i.test(raw)) return "allow";
  if (anchor.closest(".ep-site-logo")) return "block";
  const url = new URL(anchor.href, here.href);
  if (url.origin !== here.origin) return "block";
  if (clean(url.pathname) === "/privacidade") return "privacy";
  if (url.hash && samePage(url.pathname, here.pathname)) return "allow";
  if (anchor.classList.contains("ep-not-found__home")) return "allow";
  // /viajar é só o formulário: "alterar rota" precisa voltar para a home, que também está no modo anúncio.
  if (clean(here.pathname) === "/viajar" && clean(url.pathname) === "/") return "allow";
  return "analysis";
}

export function installLpMode() {
  if (typeof window === "undefined" || !document.documentElement.hasAttribute("data-lp-mode")) return;
  const anchorOf = (event: Event) => (event.target instanceof Element ? event.target.closest("a[href]") : null) as HTMLAnchorElement | null;

  // Link para fora: barrado antes de tudo, com qualquer botão do mouse ou tecla.
  const blockOutside = (event: Event) => {
    const anchor = anchorOf(event);
    if (anchor && lpRule(anchor) === "block") { event.preventDefault(); event.stopPropagation(); }
  };
  document.addEventListener("click", blockOutside, true);
  document.addEventListener("auxclick", blockOutside, true);

  // Link de dentro: só depois da própria página, porque alguns já abrem a análise com o destino preenchido.
  const guard = (event: Event) => {
    const anchor = anchorOf(event);
    if (!anchor || event.defaultPrevented) return;
    const rule = lpRule(anchor);
    if (rule === "allow" || rule === "block") return;
    event.preventDefault();
    if (rule === "analysis") window.dispatchEvent(new Event(OPEN_ANALYSIS_EVENT));
    else {
      const url = new URL(anchor.href);
      url.searchParams.set("lp", "1");
      window.open(url.href, "_blank", "noopener");
    }
  };
  window.addEventListener("click", guard);
  window.addEventListener("auxclick", (event) => { if (event.button === 1) guard(event); });

  // "Abrir em nova aba" pelo botão direito não passa pelo clique: a aba nova já nasce em modo anúncio.
  document.addEventListener("contextmenu", (event) => {
    const anchor = anchorOf(event);
    if (!anchor) return;
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin || (anchor.getAttribute("href") ?? "").startsWith("#")) return;
    url.searchParams.set("lp", "1");
    anchor.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
  }, true);
}
