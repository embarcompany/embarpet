/**
 * Partes da página para o painel do site: cada seção vira um nome que a equipe reconhece.
 * O coletor (panel.ts) e o script das fotos (scripts/painel-fotos.mjs) usam esta mesma função,
 * para o clique cair no lugar certo da foto. Sem import: o script injeta este arquivo na página.
 */
export type PagePart = { name: string; element: HTMLElement };

const DIALOG = '[role="dialog"], .ep-cookie-consent';

const readText = (element: Element | null | undefined) => {
  if (!element) return "";
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const words: string[] = [];
  while (walker.nextNode()) words.push(walker.currentNode.textContent ?? "");
  return words.join(" ").replace(/\s+/g, " ").replace(/ ([,.?!:;])/g, "$1").trim().slice(0, 70).trim();
};

export function pageParts(): PagePart[] {
  const parts: PagePart[] = [];
  const used = new Map<string, number>();
  const add = (name: string, element: HTMLElement) => {
    const count = (used.get(name) ?? 0) + 1;
    used.set(name, count);
    parts.push({ name: count > 1 ? `${name} (${count})` : name, element });
  };

  const header = [...document.querySelectorAll<HTMLElement>("header")].find((el) => !el.closest(`section, footer, ${DIALOG}`));
  if (header) add("Menu do topo", header);
  const sections = [...document.querySelectorAll<HTMLElement>("main section")]
    .filter((el) => !el.closest(DIALOG) && !el.parentElement?.closest("section") && el.getBoundingClientRect().height > 60);
  sections.forEach((el, index) => {
    if (index === 0) return add("Primeira tela", el);
    add(readText(el.querySelector("h1, h2, h3")) || readText(el.querySelector("p")) || "Fotos de viagens", el);
  });
  const footer = [...document.querySelectorAll<HTMLElement>("footer")].find((el) => !el.closest(`section, ${DIALOG}`));
  if (footer) add("Rodapé", footer);
  return parts;
}
