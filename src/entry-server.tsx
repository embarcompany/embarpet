import { renderToString } from "react-dom/server";
import { App } from "./app/App";
import type { ContentLocale, Locale } from "./i18n/locale";
import { petLuxoSeo } from "./features/pet-luxo/pet-luxo-content";

/** HTML pré-renderizado por rota para manter conteúdo e SEO acessíveis sem JavaScript. */
export function render(locale: Locale = "pt-BR", path = "/", search = "") {
  return renderToString(<App initialLocale={locale} initialPath={path} initialSearch={search} />);
}

/** Título e descrição traduzidos de uma página interna, para o prerender das versões /en, /es e /ja. */
export function pageSeo(locale: ContentLocale, path: string): { title: string; description: string } | undefined {
  if (path === "/pet-luxo") return petLuxoSeo[locale];
  return undefined;
}
