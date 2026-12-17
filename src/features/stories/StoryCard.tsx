import { Cat, ChevronRight, Dog, Plane } from "../../design-system/embarpet-icons";
import { CountryFlag } from "../../components/ui/country-flag";
import { useLocale } from "../../i18n/locale";
import type { Story } from "./stories-types";

const petCount = (story: Story) => {
  const total = story.pets.split(/\s+e\s+|,\s*/).filter(Boolean).length;
  const kind = story.species.toLowerCase();
  if (/c[aã]o/.test(kind) && /gat/.test(kind) && total === 2) return { label: "1 cão e 1 gato", dog: true, cat: true };
  if (/gat/.test(kind)) return { label: total > 1 ? `${total} gatos` : "1 gato", dog: false, cat: true };
  return { label: total > 1 ? `${total} cães` : "1 cão", dog: true, cat: false };
};

/** Cartão de uma história: uma superfície clicável com foto, país, rota com bandeiras, nome dos pets, gancho e rodapé. */
export function StoryCard({ story, headingLevel = 3 }: { story: Story; headingLevel?: 2 | 3 }) {
  const { path } = useLocale();
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const coming = story.direction === "vindo";
  const originCode = story.originCode ?? (coming ? story.countryCode : "BR");
  const destinationCode = coming ? "BR" : story.countryCode;
  const country = coming ? "Brasil" : story.destinationCountry;
  const pets = petCount(story);
  return <a className="ep-story-card" href={path(`/historias/${story.slug}`)}>
    <span className="ep-story-card__media">
      <img src={story.card?.image ?? story.cover} alt={story.coverAlt} loading="lazy" decoding="async" style={story.card?.position ? { objectPosition: story.card.position } : undefined} />
      <span className="ep-story-card__badges">
        <span className="ep-story-card__badge"><CountryFlag code={destinationCode} name={country} className="ep-story-flag" />{country}<span className="ep-story-card__badge-sep" aria-hidden="true">·</span><span className="ep-story-card__badge-dir">{story.routeLabel ?? (coming ? "Vindo para o Brasil" : "Saindo do Brasil")}</span></span>
      </span>
    </span>
    <span className="ep-story-card__body">
      <span className="ep-story-card__route">
        <span><CountryFlag code={originCode} className="ep-story-flag" />{story.origin}</span>
        <Plane size={14} aria-hidden="true" />
        <span><CountryFlag code={destinationCode} className="ep-story-flag" />{story.destinationCity}</span>
      </span>
      <Heading className="ep-story-card__title">{story.title}</Heading>
      <span className="ep-story-card__summary">{story.hook ?? story.summary}</span>
      <span className="ep-story-card__footer">
        <span className="ep-story-card__pets">{pets.dog ? <Dog size={16} aria-hidden="true" /> : null}{pets.cat ? <Cat size={16} aria-hidden="true" /> : null}<b>{story.pets}</b><span className="sr-only">, {pets.label}</span></span>
        <span className="ep-story-card__more">Ver história<ChevronRight size={14} aria-hidden="true" /></span>
      </span>
    </span>
  </a>;
}

/** Cartão do arquivo em forma de pasta: fotos impressas guardadas atrás da frente da pasta,
    como o arquivo do caso do cliente (pedido do Igor, 16/12/2026). Só na página /historias. */
export function StoryFolderCard({ story }: { story: Story }) {
  const { path } = useLocale();
  const coming = story.direction === "vindo";
  const originCode = story.originCode ?? (coming ? story.countryCode : "BR");
  const destinationCode = coming ? "BR" : story.countryCode;
  const country = coming ? "Brasil" : story.destinationCountry;
  const pets = petCount(story);
  const main = story.card?.image ?? story.cover;
  const second = story.moments.find((moment) => moment.image !== main && moment.image !== story.cover)?.image;
  return <a className={`ep-case-folder ep-case-folder--${story.direction}`} href={path(`/historias/${story.slug}`)}>
    <span className="ep-case-folder__label"><CountryFlag code={destinationCode} name={country} className="ep-story-flag" />{country}</span>
    <span className="ep-case-folder__prints" aria-hidden="true">
      {second ? <span className="ep-case-folder__print ep-case-folder__print--back"><img src={second} alt="" loading="lazy" decoding="async" /></span> : null}
      <span className="ep-case-folder__print ep-case-folder__print--front"><img src={main} alt="" loading="lazy" decoding="async" style={story.card?.position ? { objectPosition: story.card.position } : undefined} /></span>
    </span>
    <span className="ep-case-folder__front">
      <h3 className="ep-case-folder__title">{story.title}</h3>
      <span className="ep-case-folder__route">
        <span><CountryFlag code={originCode} className="ep-story-flag" />{story.origin}</span>
        <Plane size={14} aria-hidden="true" />
        <span><CountryFlag code={destinationCode} className="ep-story-flag" />{story.destinationCity}</span>
      </span>
      <span className="ep-case-folder__footer">
        <span className="ep-story-card__pets">{pets.dog ? <Dog size={16} aria-hidden="true" /> : null}{pets.cat ? <Cat size={16} aria-hidden="true" /> : null}<b>{story.pets}</b><span className="sr-only">, {pets.label}, {story.routeLabel ?? (coming ? "vindo para o Brasil" : "saindo do Brasil")}</span></span>
        <span className="ep-story-card__more">Ver história<ChevronRight size={14} aria-hidden="true" /></span>
      </span>
    </span>
  </a>;
}
