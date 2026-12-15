import { airportCountryCodes } from "../../src/data/airport-country-codes.js";

// Bandeira do país na mensagem de boas-vindas (pedido do Igor, 15/12/2026).
// Mesma lista de países do formulário de análise do site. País que não reconhecer fica sem
// bandeira: nunca uma bandeira errada.

const normalize = (value?: string) =>
  (value ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

// Jeitos comuns de escrever que o nome oficial não cobre.
const ALIASES: Record<string, string[]> = {
  BR: ["brasil", "brazil"],
  US: ["eua", "usa", "estados unidos", "estados unidos da america", "united states", "america"],
  GB: ["reino unido", "inglaterra", "uk", "united kingdom", "gra-bretanha", "gra bretanha", "escocia", "england"],
  NL: ["holanda", "paises baixos", "netherlands"],
  AE: ["emirados arabes", "emirados arabes unidos", "emirados", "dubai", "uae"],
  CZ: ["republica tcheca", "tchequia", "chequia"],
  KR: ["coreia do sul", "coreia"],
  RU: ["russia"],
  ZA: ["africa do sul"],
};

let index: Map<string, string> | undefined;

function buildIndex() {
  const map = new Map<string, string>();
  for (const locale of ["pt-BR", "pt-PT", "en", "es"]) {
    const names = new Intl.DisplayNames([locale], { type: "region" });
    for (const code of airportCountryCodes) {
      const name = normalize(names.of(code));
      if (name && name !== normalize(code) && !map.has(name)) map.set(name, code);
    }
  }
  for (const [code, aliases] of Object.entries(ALIASES)) for (const alias of aliases) map.set(alias, code);
  return map;
}

const toFlag = (code: string) =>
  String.fromCodePoint(...[...code.toUpperCase()].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));

export function countryFlag(country?: string) {
  const value = normalize(country);
  if (!value) return "";
  index ??= buildIndex();
  // "Portugal (Lisboa)" ou "Portugal - Porto": vale o país antes do parêntese/traço/vírgula.
  const code = index.get(value) ?? index.get(value.replace(/-/g, " ")) ?? index.get(value.split(/\s*[(,]|\s+-\s+/)[0] ?? "");
  return code && /^[A-Z]{2}$/.test(code) ? toFlag(code) : "";
}

/** "Portugal" vira "Portugal 🇵🇹"; país desconhecido volta como veio. */
export const withFlag = (country: string) => {
  const flag = countryFlag(country);
  return flag ? `${country} ${flag}` : country;
};
