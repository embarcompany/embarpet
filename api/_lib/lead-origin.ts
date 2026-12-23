/**
 * De onde o lead veio, em palavras que a equipe lê sem abrir o Supabase (pedido do Igor, 16/12/2026):
 * página onde mandou o formulário, primeira página da visita, de onde chegou (referrer),
 * UTMs, canal e aparelho. Vai para colunas próprias no Supabase e para o CRM.
 */

const LANGS: Record<string, string> = { en: "inglês", es: "espanhol", ja: "japonês" };

const DESTINATIONS: Record<string, string> = {
  "estados-unidos": "Estados Unidos",
  portugal: "Portugal",
  espanha: "Espanha",
  italia: "Itália",
  argentina: "Argentina",
  uruguai: "Uruguai",
  paraguai: "Paraguai",
};

const MODALITIES: Record<string, string> = {
  "viagem-na-cabine": "Viagem na cabine",
  "bagagem-acompanhada": "Bagagem acompanhada",
  "compartimento-de-cargas": "Compartimento de cargas",
  "suporte-emocional": "Suporte emocional",
};

const PAGES: Record<string, string> = {
  "/": "Home",
  "/sobre": "Quem somos",
  "/quem-somos": "Quem somos",
  "/pet-luxo": "Pet Luxo",
  "/viajar": "Análise grátis",
  "/analise": "Análise grátis",
  "/obrigado": "Obrigado",
  "/privacidade": "Política de privacidade",
};

/** "estados-unidos" vira "Estados Unidos" quando o nome não está nas listas acima. */
const titleCase = (slug: string) =>
  decodeURIComponent(slug)
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

/** Só o caminho, sem domínio, sem query e sem barra no fim. */
export function cleanPath(value?: string) {
  if (!value) return undefined;
  let path = value.trim();
  try {
    if (/^https?:\/\//i.test(path)) path = new URL(path).pathname;
  } catch {
    return undefined;
  }
  path = path.split(/[?#]/)[0].replace(/\/{2,}/g, "/");
  if (!path.startsWith("/")) path = `/${path}`;
  return path.length > 1 ? path.replace(/\/+$/, "") : path;
}

/** Nome legível da página: "Destino: Portugal", "Pet Luxo", "Histórias: Laka", "Home (inglês)". */
export function pageLabel(path?: string, isLp = false) {
  const clean = cleanPath(path);
  if (!clean) return undefined;
  const parts = clean.split("/").filter(Boolean);
  let lang = "";
  if (parts[0] && LANGS[parts[0]]) lang = LANGS[parts.shift() as string];
  const rest = `/${parts.join("/")}`;
  const [section, slug] = parts;

  let label: string;
  if (section === "destinos" && slug) label = `Destino: ${DESTINATIONS[slug] ?? titleCase(slug)}`;
  else if (section === "modalidades" && slug) label = `Modalidade: ${MODALITIES[slug] ?? titleCase(slug)}`;
  else if (section === "historias" && slug) label = `Histórias: ${titleCase(slug)}`;
  else if (PAGES[rest]) label = PAGES[rest];
  else label = titleCase(parts.join(" ")) || "Home";

  const extras = [lang, isLp ? "versão de anúncio" : ""].filter(Boolean);
  return extras.length ? `${label} (${extras.join(", ")})` : label;
}

/** Só o domínio do referrer ("google.com", "instagram.com"); vazio se for o próprio site. */
export function referrerHost(value?: string) {
  if (!value) return undefined;
  try {
    const host = new URL(value).hostname.replace(/^www\./, "").replace(/^(l|lm|m)\./, "");
    if (/(^|\.)embarpet\.com\.br$/.test(host)) return undefined;
    return host || undefined;
  } catch {
    return undefined;
  }
}

/**
 * Anúncio da Meta: código do Tintim ou origem da Meta com campanha. O fbclid sozinho não prova anúncio:
 * a Meta também o põe em link de bio e de post (Igor, 23/12/2026). Mesma regra do <head> em index.html.
 */
export function isMetaAd(attribution: Record<string, unknown>) {
  const value = (key: string) => String(attribution[key] ?? "").trim().toLowerCase();
  if (value("tintim_fbid")) return true;
  return /^(fb|ig|msg|an|th|facebook|instagram|messenger|threads|audience_network|meta)([_ -]?ads?)?$/.test(value("utm_source"))
    && !/^(bio|link_?in_?bio|social|organic|org[aâ]nico|post|direct|dm)$/.test(value("utm_medium"))
    && Boolean(value("utm_campaign"));
}

/** Canal em uma palavra que a equipe entende. */
export function channelFor(attribution: Record<string, string | undefined>, referrer?: string) {
  const source = (attribution.utm_source ?? "").toLowerCase();
  const medium = (attribution.utm_medium ?? "").toLowerCase();
  const ref = referrer ?? "";
  if (attribution.gclid || attribution.gbraid || attribution.wbraid || (/google/.test(source) && /cpc|paid|ads/.test(medium)))
    return "Google Ads";
  if (isMetaAd(attribution)) return "Meta Ads";
  if (attribution.fbclid || /\b(facebook|instagram|meta|fb|ig|threads)\b/.test(source)) {
    return /cpc|paid|ads/.test(medium) ? "Meta Ads" : "Instagram/Facebook orgânico";
  }
  if (attribution.ttclid || /tiktok/.test(source)) return "TikTok";
  if (source) return `Campanha: ${attribution.utm_source}`;
  if (/google\.|bing\.|duckduckgo\.|yahoo\./.test(ref)) return "Busca orgânica";
  if (/chatgpt\.com|openai\.com|perplexity\.ai|gemini\.google|copilot\./.test(ref)) return "Assistente de IA";
  if (/instagram\.com|facebook\.com/.test(ref)) return "Instagram/Facebook orgânico";
  if (/whatsapp|wa\.me/.test(ref)) return "WhatsApp";
  if (ref) return `Outro site: ${ref}`;
  return "Direto";
}

/** Aparelho pelo user agent: celular, tablet ou computador. */
export function deviceFor(userAgent?: string) {
  const ua = (userAgent ?? "").toLowerCase();
  if (!ua) return undefined;
  if (/ipad|tablet|(android(?!.*mobile))/.test(ua)) return "tablet";
  if (/mobi|iphone|android/.test(ua)) return "celular";
  return "computador";
}

export type LeadOrigin = {
  page_label?: string;
  page_title?: string;
  landing_page?: string;
  landing_label?: string;
  referrer?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  fbclid?: string;
  channel: string;
  device?: string;
  origin_summary: string;
};

/**
 * Junta tudo em colunas e numa frase só, por exemplo:
 * "Página Pet Luxo (/pet-luxo) · entrou por Histórias: Laka (/historias/laka) · canal Meta Ads · utm_source=meta"
 */
export function leadOrigin(input: {
  page?: string;
  attribution: Record<string, string | undefined>;
  userAgent?: string;
}): LeadOrigin {
  const a = input.attribution;
  const lpFlag = (value?: string) => /[?&]lp=1\b/.test(value ?? "");
  const page = cleanPath(input.page);
  const landingRaw = a.landing;
  const landing = cleanPath(landingRaw);
  const referrer = referrerHost(a.referrer);
  const pageLabelText = pageLabel(page, lpFlag(a.page_url));
  const landingLabelText = pageLabel(landing, lpFlag(landingRaw));
  const channel = channelFor(a, referrer);
  const utms = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
    .filter((key) => a[key])
    .map((key) => `${key}=${a[key]}`);

  const summary = [
    pageLabelText ? `Página ${pageLabelText} (${page})` : "",
    landing && landing !== page ? `entrou por ${landingLabelText} (${landing})` : "",
    `canal ${channel}`,
    referrer ? `veio de ${referrer}` : "",
    utms.join(", "),
  ]
    .filter(Boolean)
    .join(" · ");

  return {
    page_label: pageLabelText,
    page_title: a.page_title,
    landing_page: landingRaw,
    landing_label: landingLabelText,
    referrer,
    utm_source: a.utm_source,
    utm_medium: a.utm_medium,
    utm_campaign: a.utm_campaign,
    utm_content: a.utm_content,
    utm_term: a.utm_term,
    gclid: a.gclid,
    fbclid: a.fbclid,
    channel,
    device: deviceFor(input.userAgent),
    origin_summary: summary,
  };
}
