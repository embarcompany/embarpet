// Trava a rolagem da página enquanto um modal ou o menu do celular está aberto (Igor, 22/12/2026).
// O iPhone ignora "overflow: hidden" no body, então a página é presa com position fixed na posição
// em que estava, e volta exatamente para lá ao fechar. Vários modais podem pedir a trava ao mesmo
// tempo: a página só solta quando o último fechar.

let locks = 0;
let savedY = 0;
let savedStyle = "";
let settleUntil = 0;

/** Enquanto a página está presa (e logo depois de soltar), a rolagem que o navegador anuncia não é
 *  da pessoa: o topo flutuante ignora esses eventos para não sumir nem aparecer sozinho. */
export function isScrollLockActive(): boolean {
  return locks > 0 || Date.now() < settleUntil;
}

export function lockScroll(): () => void {
  if (typeof window === "undefined") return () => {};
  if (locks === 0) {
    const body = document.body;
    savedY = window.scrollY;
    savedStyle = body.getAttribute("style") ?? "";
    body.style.position = "fixed";
    body.style.top = `-${savedY}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";
  }
  locks += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    locks = Math.max(0, locks - 1);
    if (locks > 0) return;
    const body = document.body;
    if (savedStyle) body.setAttribute("style", savedStyle);
    else body.removeAttribute("style");
    const html = document.documentElement;
    const previousBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, savedY);
    settleUntil = Date.now() + 200;
    html.style.scrollBehavior = previousBehavior;
  };
}
