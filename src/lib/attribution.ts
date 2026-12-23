/**
 * Guarda de onde a pessoa chegou (UTMs, ids de clique do Google e da Meta, referrer)
 * na primeira página que ela abre, e devolve isso junto com o lead.
 * Nada aqui é dado pessoal; os cookies _fbp/_fbc são lidos só no envio.
 */
const STORAGE_KEY = "embarp:attribution";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "gbraid", "wbraid", "fbclid", "ttclid", "tintim_fbid"];

function read(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "{}") as Record<string, string>;
  } catch {
    return {};
  }
}

export function captureAttribution() {
  if (typeof window === "undefined") return;
  const query = new URLSearchParams(window.location.search);
  const fromUrl = Object.fromEntries(PARAMS.map((key) => [key, query.get(key) ?? ""]).filter(([, value]) => value));
  const current = read();
  // Primeira página da visita fica como landing; um clique novo de anúncio substitui as UTMs.
  const next = {
    ...current,
    ...fromUrl,
    landing: current.landing ?? window.location.pathname + window.location.search,
    referrer: current.referrer ?? (document.referrer && !document.referrer.startsWith(window.location.origin) ? document.referrer : ""),
  };
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // aba privada ou storage bloqueado: segue sem atribuição
  }
}

function cookie(name: string) {
  return document.cookie.split("; ").find((part) => part.startsWith(`${name}=`))?.slice(name.length + 1) ?? "";
}

export function getAttribution(): Record<string, string> {
  if (typeof window === "undefined") return {};
  // Página do envio (caminho com ?lp=1, se tiver, e título da aba), pra a equipe saber de onde veio.
  const all: Record<string, string> = {
    ...read(),
    page_url: window.location.pathname + window.location.search,
    page_title: document.title,
    fbp: cookie("_fbp"),
    fbc: cookie("_fbc"),
  };
  return Object.fromEntries(Object.entries(all).filter(([, value]) => value));
}
