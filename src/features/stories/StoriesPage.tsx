import { useCallback, useEffect, useState } from "react";
import { Cat, ChevronRight, Dog, Plane } from "../../design-system/embarpet-icons";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { PreFooterCta } from "../../components/ui/pre-footer-cta";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { CountryFlag } from "../../components/ui/country-flag";
import { setPageMetadata } from "../../lib/seo";
import { useLocale } from "../../i18n/locale";
import { stories } from "./stories-data";
import { StoryFolderCard } from "./StoryCard";
import { StoryHeroMedia } from "./StoryHeroMedia";
import { MODALITIES, StoriesEmpty, StoriesFilterBar, countryName, storyCountry, useStoryFilters } from "./StoriesFilter";
import type { Story } from "./stories-types";

/** Fotos da pasta em destaque: a do cartão (ou capa) e até duas fotos dos momentos, sem repetir. */
const featuredPrints = (story: Story) => {
  const main = story.card?.image ?? story.cover;
  const extra = [...new Set(story.moments.map((moment) => moment.image))].filter((image) => image && image !== main).slice(0, 2);
  return { main, extra };
};

/** Pasta grande do topo: a história em destaque, na mesma linguagem das pastas do arquivo. */
function FeaturedFolder({ story }: { story: Story }) {
  const { path } = useLocale();
  const coming = story.direction === "vindo";
  const originCode = story.originCode ?? (coming ? story.countryCode : "BR");
  const destinationCode = coming ? "BR" : story.countryCode;
  const country = coming ? "Brasil" : story.destinationCountry;
  const kind = story.species.toLowerCase();
  const cat = /gat/.test(kind);
  const dog = /c[aã][oe]|cachorr/.test(kind) || !cat;
  
  const { main, extra } = featuredPrints(story);
  return <a className={`ep-feature-folder ep-feature-folder--${story.direction}`} href={path(`/historias/${story.slug}`)}>
    <span className="ep-feature-folder__label"><CountryFlag code={destinationCode} name={country} className="ep-story-flag" />{country}</span>
    <span className="ep-feature-folder__prints" aria-hidden="true">
      {extra[1] ? <span className="ep-feature-folder__print ep-feature-folder__print--far"><img src={extra[1]} alt="" loading="eager" decoding="async" /></span> : null}
      {extra[0] ? <span className="ep-feature-folder__print ep-feature-folder__print--back"><img src={extra[0]} alt="" loading="eager" decoding="async" /></span> : null}
      <span className="ep-feature-folder__print ep-feature-folder__print--front"><img src={main} alt="" loading="eager" decoding="async" style={story.card?.position ? { objectPosition: story.card.position } : undefined} /></span>
    </span>
    <span className="ep-feature-folder__front">
      <span className="ep-feature-folder__title" role="heading" aria-level={2}>{story.title}</span>
      <span className="ep-feature-folder__route">
        <span><CountryFlag code={originCode} className="ep-story-flag" />{story.origin}</span>
        <Plane size={15} aria-hidden="true" />
        <span><CountryFlag code={destinationCode} className="ep-story-flag" />{story.destinationCity}</span>
      </span>
      <span className="ep-feature-folder__footer">
        <span className="ep-story-card__pets">{dog ? <Dog size={17} aria-hidden="true" /> : null}{cat ? <Cat size={17} aria-hidden="true" /> : null}<b>{story.pets}</b><span className="sr-only">, {story.routeLabel ?? (coming ? "vindo para o Brasil" : "saindo do Brasil")}</span></span>
        <span className="ep-feature-folder__more">Ver história<ChevronRight size={16} aria-hidden="true" /></span>
      </span>
    </span>
  </a>;
}

/** Arquivo de histórias reais: a história em destaque no topo, em pasta grande, e as outras pastas abaixo. */
export default function StoriesPage({ isLp = false }: { isLp?: boolean }) {
  const { path } = useLocale();
  const [analysisOpen, setAnalysisOpen] = useState(false);

  useEffect(() => setPageMetadata({
    title: "Histórias reais de pets que viajaram com a Embarpet",
    description: "Conheça embarques reais de cães e gatos que saíram do Brasil ou voltaram para casa com a Embarpet: preparação, aeroporto, chegada e reencontro com a família",
    canonicalPath: path("/historias"),
  }), [path]);

  const featured = stories.find((story) => story.featured) ?? stories[0];
  const others = stories.filter((story) => story !== featured);
  /* Topo fixo na história em destaque (Theo e Manu, pedido do Igor): só as fotos dela alternam no fundo e a pasta dela fica parada por cima.
     Sem fotos próprias de topo, volta ao modo antigo: uma foto de cada história e a pasta trocando junto. */
  const heroStories = (featured ? [featured, ...others] : others).slice(0, 5);
  const pinned = featured?.heroImages?.length ? featured : undefined;
  const [slide, setSlide] = useState(0);
  const onSlide = useCallback((index: number) => setSlide(index), []);
  const active = pinned ?? heroStories[slide] ?? heroStories[0];
  const heroImages = pinned?.heroImages?.map((image) => image.src) ?? heroStories.map((story) => story.card?.image ?? story.cover);
  const heroPositions = pinned?.heroImages?.map((image) => image.position);
  // Com filtro, a lista inclui também a história em destaque; sem filtro, fica como antes.
  const { filters, update } = useStoryFilters();
  const filtering = Boolean(filters.country || filters.modality);
  const listed = filtering
    ? stories.filter((story) => (!filters.country || storyCountry(story) === filters.country) && (!filters.modality || story.modality === filters.modality))
    : others;
  const filterLabel = [filters.country ? countryName(filters.country) : "", MODALITIES.find((item) => item.key === filters.modality)?.label ?? ""].filter(Boolean).join(", ");
  const listTitle = !filtering ? "Mais embarques" : listed.length ? `${listed.length} ${listed.length === 1 ? "história" : "histórias"}: ${filterLabel}` : `Nenhuma história: ${filterLabel}`;

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={[]} ctaLabel="Quero minha análise grátis" onCtaClick={() => setAnalysisOpen(true)} />
    <main className="ep-stories-page">
      {/* Topo igual ao da página de cada história: foto de fundo trocando a cada 5 s e a pasta da mesma história por cima. */}
      <section className="ep-arch-hero" aria-labelledby="stories-title">
        <div className="ep-arch-hero__frame">
          <StoryHeroMedia images={heroImages} positions={heroPositions} onSlideChange={pinned ? undefined : onSlide} />
          <div className="ep-arch-hero__intro">
            <h1 id="stories-title" className="ep-title-xl">Histórias de quem já embarcou <em>com a gente</em></h1>
            <p className="ep-copy">Embarques reais de cães e gatos, contados com as fotos das famílias: preparação, aeroporto, chegada e reencontro</p>
          </div>
        </div>
        <div className="ep-arch-hero__folder" aria-live="off">{active ? <FeaturedFolder key={active.slug} story={active} /> : null}</div>
      </section>

      <section className="ep-stories-archive" aria-labelledby="stories-archive-title"><div className="ep-container">
        <div className="ep-stories-archive__head">
          <h2 id="stories-archive-title" className="ep-title-lg ep-stories-archive__title" aria-live="polite">{listTitle}</h2>
          <StoriesFilterBar stories={stories} filters={filters} onChange={update} />
        </div>
        {listed.length
          ? <ul className="ep-stories-grid ep-stories-grid--folders">{listed.map((story) => <li key={story.slug}><StoryFolderCard story={story} /></li>)}</ul>
          : <StoriesEmpty onStart={() => setAnalysisOpen(true)} onClear={() => update({ country: "", modality: "" })} />}
      </div></section>

      <PreFooterCta onStart={() => setAnalysisOpen(true)} />
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={{}} analyticsSource="historias_arquivo" />
    <SiteFooter onAnalysisClick={() => setAnalysisOpen(true)} />
  </>;
}
