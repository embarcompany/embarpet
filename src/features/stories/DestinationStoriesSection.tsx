import { contentLocale, useLocale } from "../../i18n/locale";
import { stories } from "./stories-data";
import { StoryCard } from "./StoryCard";

/** Nas páginas de destino em português: as histórias reais daquele país, quando já existem. */
export function DestinationStoriesSection({ destinationSlug, anyRoute = false }: { destinationSlug: string; anyRoute?: boolean }) {
  const { locale, path } = useLocale();
  // Página de destino genérica: sem histórias do país, mostra as mais recentes de qualquer rota.
  const sameCountry = stories.filter((story) => story.destinationPage === destinationSlug);
  const matching = anyRoute && !sameCountry.length ? stories : sameCountry;
  if (contentLocale(locale) !== "pt-BR" || !matching.length) return null;
  return <section className="ep-section ep-stories-page ep-destination-stories" aria-labelledby="destination-stories-title"><div className="ep-container">
    <div className="ep-destination-stories__head">
      <h2 id="destination-stories-title" className="ep-title-lg">{anyRoute && !sameCountry.length ? <>Pets que já viajaram <em>com a Embarpet</em></> : <>Quem já fez essa rota <em>com a Embarpet</em></>}</h2>
      <a className="ep-story-back" href={path("/historias")}>Ver todas as histórias</a>
    </div>
    <ul className="ep-stories-grid ep-stories-grid--three">{matching.slice(0, 3).map((story) => <li key={story.slug}><StoryCard story={story} headingLevel={3} /></li>)}</ul>
  </div></section>;
}
