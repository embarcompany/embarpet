import type { ContentLocale } from "../../i18n/locale";
import { destinationLandingPages, type DestinationCopy, type DestinationLandingContent, type DestinationSlug } from "./destination-content";
import { destinationContentEn } from "./destination-content.en";
import { destinationContentEs } from "./destination-content.es";
import { destinationContentJa } from "./destination-content.ja";

const translatedDestinations: Record<Exclude<ContentLocale, "pt-BR">, Record<DestinationSlug, DestinationCopy>> = {
  en: destinationContentEn,
  es: destinationContentEs,
  ja: destinationContentJa,
};

/**
 * Conteúdo da LP de destino no idioma pedido. O objeto pt-BR é a base estrutural
 * (slug, bandeira, ícones, imagens); serviços e cards traduzidos são casados por posição.
 */
export function getLocalizedDestination(slug: string, locale: ContentLocale): DestinationLandingContent | undefined {
  const base = destinationLandingPages[slug];
  if (!base || locale === "pt-BR") return base;
  const copy = translatedDestinations[locale][base.slug];
  return {
    ...base,
    ...copy,
    services: base.services.map((service, index) => ({ ...service, ...copy.services[index] })),
    context: {
      ...base.context,
      ...copy.context,
      cards: base.context.cards.map((card, index) => ({ ...card, ...copy.context.cards[index] })),
    },
  };
}
