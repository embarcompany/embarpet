import { renderToString } from "react-dom/server";
import { App } from "./app/App";
import type { ContentLocale, Locale } from "./i18n/locale";
import { petLuxoSeo } from "./features/pet-luxo/pet-luxo-content";
import { aboutSeo } from "./features/about/about-content";
import { modalitySeo } from "./features/modalities/modality-i18n";

/** HTML pré-renderizado por rota para manter conteúdo e SEO acessíveis sem JavaScript. */
export function render(locale: Locale = "pt-BR", path = "/", search = "") {
  return renderToString(<App initialLocale={locale} initialPath={path} initialSearch={search} />);
}

/** Título e descrição traduzidos de uma página interna, para o prerender das versões /en, /es e /ja. */
export function pageSeo(locale: ContentLocale, path: string): { title: string; description: string } | undefined {
  if (path === "/pet-luxo") return petLuxoSeo[locale];
  if (path === "/sobre") return aboutSeo[locale];
  const modality = path.match(/^\/modalidades\/(.+)$/)?.[1];
  if (modality && modality in modalitySeo[locale]) return modalitySeo[locale][modality as keyof (typeof modalitySeo)[typeof locale]];
  return undefined;
}
