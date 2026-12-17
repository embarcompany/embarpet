import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check, ChevronRight, ClipboardCheck, Globe2, Heart, Home, Pause, PawPrint, Plane, Play, Plus, Route, ShieldCheck, UserRound, VolumeX } from "../../design-system/embarpet-icons";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { PreFooterCta } from "../../components/ui/pre-footer-cta";
import { AnalysisButton, InternalLink } from "../../components/ui/buttons";
import { CtaStrip } from "../../components/ui/cta-strip";
import { CountryFlag } from "../../components/ui/country-flag";
import { SiteFaq } from "../../components/ui/site-faq";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { StoryFolderCard } from "../stories/StoryCard";
import { getStory } from "../stories/stories-data";
import type { Story } from "../stories/stories-types";
import { setPageMetadata } from "../../lib/seo";
import { contentLocale, useLocale } from "../../i18n/locale";
import { petLuxoContent, petLuxoSeo, petLuxoStorySlugs, petLuxoUi, type PetLuxoUi } from "./pet-luxo-content";

const frameIcons = [PawPrint, Route, CalendarDays] as const;
const petLuxoCasePhotos = [
  { src: "/petluxo-casos/shihtzu.webp", area: "a", w: 675, h: 1200, position: "center 38%" },
  { src: "/petluxo-casos/dupla.webp", area: "b", w: 675, h: 1200, position: "center 45%" },
  { src: "/petluxo-casos/persa.webp", area: "c", w: 900, h: 1200, position: "center 45%" },
  { src: "/petluxo-casos/lulu.webp", area: "f", w: 675, h: 1200, position: "center 35%" },
  { src: "/petluxo-casos/bolsa-gru.webp", area: "d", w: 900, h: 1200, position: "center 30%" },
  { src: "/petluxo-casos/bolsa-porto.webp", area: "e", w: 843, h: 1124, position: "center 30%" },
];
const petLuxoStories = petLuxoStorySlugs.map((slug) => getStory(slug)).filter((story): story is Story => Boolean(story));

/** Variações para o Igor escolher (16/12/2026): ?opcao=b troca a seção de como funciona, ?cards=hero troca os cartões das histórias.
    Lidas depois de montar a página, para o HTML pré-renderizado continuar igual ao padrão. */
function usePreviewFlags() {
  const [flags, setFlags] = useState({ processSplit: false, heroCards: false });
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setFlags({ processSplit: params.get("opcao") === "b", heroCards: params.get("cards") === "hero" });
  }, []);
  return flags;
}

/** Telas ilustrativas dos critérios, no mesmo desenho das telas de serviço das páginas de destino. Decorativas. */
function CriteriaFrame({ index, frames }: { index: number; frames: PetLuxoUi["frames"] }) {
  const status = <dl><div><dt>{frames.status}</dt><dd><em>{frames.inAnalysis}</em></dd></div></dl>;
  if (index === 0) return <div className="ep-service-mock" aria-hidden="true"><div className="ep-service-mock__window">
    <p className="ep-service-mock__label"><PawPrint size={14} />{frames.profile}</p>
    <ul className="ep-service-mock__sizes ep-pl-frame__sizes">{frames.sizes.map((size, sizeIndex) => <li key={size} className={sizeIndex === 0 ? "is-active" : undefined}>{size}</li>)}</ul>
    {status}
  </div></div>;
  if (index === 1) return <div className="ep-service-mock" aria-hidden="true"><div className="ep-service-mock__window">
    <p className="ep-service-mock__label"><Route size={14} />{frames.route}</p>
    <div className="ep-service-mock__route"><CountryFlag code="BR" className="ep-service-mock__flag" /><b>BR</b><i><Plane size={14} /></i><Globe2 size={16} /><b className="ep-pl-frame__destination">{frames.destination}</b></div>
    <dl><div><dt>{frames.airline}</dt><dd><em>{frames.inAnalysis}</em></dd></div></dl>
  </div></div>;
  return <div className="ep-service-mock" aria-hidden="true"><div className="ep-service-mock__window">
    <p className="ep-service-mock__label"><CalendarDays size={14} />{frames.agenda}</p>
    <ol className="ep-pl-frame__days">{[12, 13, 14, 15, 16, 17, 18].map((day) => <li key={day} className={day === 14 || day === 15 ? "is-booked" : undefined}>{day}</li>)}</ol>
    <dl><div><dt><UserRound size={12} />{frames.consultant}</dt><dd><em>{frames.inAnalysis}</em></dd></div></dl>
  </div></div>;
}

/** Alternativa ?cards=hero: o mesmo cartão de moldura dourada dupla do topo da página, com a foto da história. */
function PetLuxoStoryCard({ story }: { story: Story }) {
  const { path } = useLocale();
  const coming = story.direction === "vindo";
  const originCode = story.originCode ?? (coming ? story.countryCode : "BR");
  const destinationCode = coming ? "BR" : story.countryCode;
  return <a className="ep-pl-casecard" href={path(`/historias/${story.slug}`)}>
    <span className="ep-pl-casecard__seal"><CountryFlag code={destinationCode} className="ep-story-flag" />{coming ? "Brasil" : story.destinationCountry}</span>
    <span className="ep-pl-casecard__photo"><img src={story.card?.image ?? story.cover} alt={story.coverAlt} loading="lazy" decoding="async" style={story.card?.position ? { objectPosition: story.card.position } : undefined} /></span>
    <h3 className="ep-pl-casecard__title">{story.title}</h3>
    <span className="ep-pl-casecard__route"><span><CountryFlag code={originCode} className="ep-story-flag" />{story.origin}</span><Plane size={14} aria-hidden="true" /><span><CountryFlag code={destinationCode} className="ep-story-flag" />{story.destinationCity}</span></span>
    <span className="ep-pl-casecard__footer"><b>{story.pets}</b><span>Ver história<ChevronRight size={14} aria-hidden="true" /></span></span>
  </a>;
}

export default function PetLuxoPage({ isLp = false }: { isLp?: boolean }) {
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [analysisSource, setAnalysisSource] = useState("pet_luxo_hero");
  const analysisRoute: AnalysisRouteContext = {};
  const { locale, path } = useLocale();
  const lang = contentLocale(locale);
  const content = petLuxoContent[lang];
  const ui = petLuxoUi[lang];
  const seo = petLuxoSeo[lang];
  const canonicalPath = path("/pet-luxo");
  const flags = usePreviewFlags();

  useEffect(() => setPageMetadata({ title: seo.title, description: seo.description, canonicalPath }), [seo, canonicalPath]);

  const [videoPaused, setVideoPaused] = useState(false);
  const reducedMotionRef = useRef(false);
  const userStartedVideoRef = useRef(false);

  // Respeita prefers-reduced-motion: o vídeo do herói fica parado no poster até a pessoa pedir.
  useEffect(() => {
    reducedMotionRef.current = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
    if (reducedMotionRef.current) {
      heroVideoRef.current?.pause();
      setVideoPaused(true);
    }
  }, []);

  const handleVideoPlay = () => {
    // O autoplay pode disparar depois do efeito acima; sem pedido da pessoa, volta a pausar.
    if (reducedMotionRef.current && !userStartedVideoRef.current) {
      heroVideoRef.current?.pause();
      return;
    }
    setVideoPaused(false);
  };

  const toggleHeroVideo = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (video.paused) {
      userStartedVideoRef.current = true;
      void video.play().catch(() => setVideoPaused(true));
    } else {
      video.pause();
    }
  };

  const journeyVideoRef = useRef<HTMLVideoElement>(null);
  const [journeyPlaying, setJourneyPlaying] = useState(false);
  const toggleJourney = () => {
    const video = journeyVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = false;
      void video.play().catch(() => setJourneyPlaying(false));
    } else {
      video.pause();
    }
  };

  const startPlanning = (placement = "hero") => {
    setAnalysisSource(`pet_luxo_${placement}`);
    setAnalysisOpen(true);
  };

  const pageNavigation = [
    { label: ui.pageNavigation.how, href: "#processo" },
    { label: ui.pageNavigation.eligibility, href: "#elegibilidade" },
  ];

  const processHeading = <div className="ep-pl-stack"><h2 className="ep-title-lg">{content.process.title}</h2><p className="ep-copy">{content.process.copy}</p></div>;

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" overlay isLp={isLp} sections={pageNavigation} ctaLabel={ui.cta} onCtaClick={() => startPlanning("header")} />
    <main className="ep-petluxo-page">
      {/* Topo como convite: vídeo real ao fundo, cartão com moldura dourada no centro. */}
      <section className="ep-pl-invite" id="planejar" aria-labelledby="pl-invite-title">
        <div className="ep-pl-invite__media">
          <video ref={heroVideoRef} poster="/embarpet-pet-luxo-real.jpeg" aria-label={ui.heroVideoLabel} autoPlay loop muted playsInline preload="metadata" onPlay={handleVideoPlay} onPause={() => setVideoPaused(true)}>
            <source src="/embarpet-petluxo-preview-5s.webm" type="video/webm" />
            <source src="/embarpet-petluxo-preview-5s.mp4" type="video/mp4" />
          </video>
          <button type="button" className="ep-pl-round-btn ep-pl-invite__toggle" aria-label={ui.heroVideoPause} aria-pressed={videoPaused} title={ui.heroVideoPause} onClick={toggleHeroVideo}>
            {videoPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
          </button>
        </div>
        <div className="ep-container ep-pl-invite__stage">
          <div className="ep-pl-card">
            <span className="ep-pl-card__seal" aria-hidden="true"><PawPrint size={18} strokeWidth={2.2} />PetLuxo</span>
            <h1 id="pl-invite-title" className="ep-title-xl">{content.hero.titleLead} <em>{content.hero.titleHighlight}</em></h1>
            <p className="ep-copy">{content.hero.copy}</p>
            <ul className="ep-pl-criteria">{content.eligibility.points.map((point, index) => <li key={point}><b>{ui.criteriaLabels[index]}</b><span>{point}</span></li>)}</ul>
            <div className="ep-pl-card__actions">
              <AnalysisButton className="ep-ds-button--luxury" size="lg" onClick={() => startPlanning("hero")}>{ui.cta}</AnalysisButton>
              <InternalLink className="ep-ds-button--luxury" size="lg" href="#processo">{ui.howCta}</InternalLink>
            </div>
          </div>
          {/* Provas do topo (antes eram uma seção própria): número e rótulo curto, selos com as cores originais numa cápsula clara. */}
          <ul className="ep-pl-proof" aria-label={ui.authority.aria}>
            <li><strong>{ui.authority.tripsValue}</strong><span>{ui.authority.tripsLabel}</span></li>
            <li><strong>{ui.authority.ratingValue}</strong><span>{ui.authority.ratingLabel}</span></li>
            <li><span className="ep-pl-proof__logos"><img src="/logo-ipata-white.png" alt="IPATA" width="52" height="24" /><img src="/logo-iata-white.png" alt="IATA" width="36" height="24" /></span><span>{ui.authority.membership}</span></li>
          </ul>
        </div>
      </section>


      {flags.processSplit
        ? /* Opção B: de um lado o que a análise e a operação já validam, do outro o que o consultor soma. */
          <section className="ep-pl-section ep-pl-split" id="processo"><div className="ep-container">
            <div className="ep-pl-split__heading">{processHeading}</div>
            <div className="ep-pl-split__grid">
              <div className="ep-pl-split__col">
                <h3 className="ep-pl-split__title"><ShieldCheck size={20} aria-hidden="true" />{ui.processSplit.validatedTitle}</h3>
                <ul className="ep-pl-split__list">{ui.processSplit.validated.map((item) => <li key={item.title}><span className="ep-pl-split__check" aria-hidden="true"><Check size={12} strokeWidth={3} /></span><span><b>{item.title}</b>{item.copy}</span></li>)}</ul>
              </div>
              <span className="ep-pl-split__plus" aria-hidden="true"><Plus size={18} /></span>
              <div className="ep-pl-split__col ep-pl-split__col--adds">
                <h3 className="ep-pl-split__title"><UserRound size={20} aria-hidden="true" />{ui.processSplit.addsTitle}</h3>
                <ul className="ep-pl-split__list">{content.process.steps.map((step, index) => <li key={step.number}><span className={`ep-pl-split__marker${index === 1 ? " is-present" : ""}`} aria-hidden="true" /><span><b>{step.title}</b>{step.copy}</span></li>)}</ul>
              </div>
            </div>
          </div></section>
        : /* Opção A (padrão): a viagem real da Baeta e da Alpargata ao lado do trajeto, da casa ao encontro com a família. */
          <section className="ep-pl-section ep-pl-service" id="processo"><div className="ep-container ep-pl-service__grid">
            <figure className="ep-pl-journey">
              <video ref={journeyVideoRef} poster="/embarpet-petluxo-baeta-poster.jpg" aria-label={ui.journey.label} playsInline preload="none" onPlay={() => setJourneyPlaying(true)} onPause={() => setJourneyPlaying(false)} onEnded={() => setJourneyPlaying(false)}>
                <source src="/embarpet-petluxo-baeta-alpargata-540.mp4" type="video/mp4" />
              </video>
              {journeyPlaying
                ? <button type="button" className="ep-pl-round-btn ep-pl-journey__pause" aria-label={ui.journey.pause} onClick={toggleJourney}><Pause size={18} aria-hidden="true" /></button>
                // Igual ao botão da VSL da home: cartão no centro, pulsando, com o ícone de som (Igor, 17/12/2026).
                : <button type="button" className="ep-pl-journey__listen" onClick={toggleJourney}><span>{ui.journey.play}</span><VolumeX size={30} strokeWidth={1.8} aria-hidden="true" /></button>}
            </figure>
            <div className="ep-pl-service__menu">
              {processHeading}
              <ol className="ep-pl-route" aria-label={ui.journeyRoute.label}>
                <li className="ep-pl-route__end"><span className="ep-pl-route__pin" aria-hidden="true"><Home size={18} /></span><span>{ui.journeyRoute.start}</span></li>
                {content.process.steps.map((step, index) => <li key={step.number} className={`ep-pl-route__stop${index === 1 ? " is-present" : ""}`}>
                  <span className="ep-pl-route__marker" aria-hidden="true" />
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                  {index === 1 ? <ul className="ep-pl-route__presence">{ui.journeyRoute.stops.map((stop) => <li key={stop}><UserRound size={13} aria-hidden="true" />{stop}</li>)}</ul> : null}
                </li>)}
                <li className="ep-pl-route__end"><span className="ep-pl-route__pin" aria-hidden="true"><Heart size={18} /></span><span>{ui.journeyRoute.end}</span></li>
              </ol>
            </div>
          </div></section>}

      {/* Para quem é: os três critérios no mesmo desenho dos cartões de serviço das páginas de destino, com a pele dourada. */}
      <section className="ep-pl-section ep-pl-for" id="elegibilidade"><div className="ep-container">
        <div className="ep-pl-for__heading"><h2 className="ep-title-lg">{content.eligibility.title}</h2><p className="ep-copy">{content.eligibility.copy}</p></div>
        <div className="ep-destination-services__grid ep-pl-for__grid">{content.eligibility.items.map((item, index) => {
          const Icon = frameIcons[index];
          return <article key={item.title} className="ep-destination-services__card ep-pl-frame">
            <div className="ep-destination-services__copy"><span className="ep-pl-frame__icon" aria-hidden="true"><Icon size={20} /></span><h3>{item.title}</h3><p>{item.copy}</p></div>
            <CriteriaFrame index={index} frames={ui.frames} />
          </article>;
        })}</div>
        <CtaStrip tone="dark" className="ep-pl-strip" icon={ClipboardCheck} text={content.eligibility.note} action={<AnalysisButton className="ep-ds-button--luxury" size="lg" onClick={() => startPlanning("eligibility")}>{ui.cta}</AnalysisButton>} />
      </div></section>

      <section className="ep-pl-section ep-pl-cases"><div className="ep-container">
        <div className="ep-pl-cases__heading"><h2 className="ep-title-lg">{ui.casesSection.title}</h2><p className="ep-copy">{ui.casesSection.copy}</p></div>
        {/* Casos PetLuxo reais em grade (bento), fotos enviadas pelo Igor em 17/12/2026. */}
        <ul className="ep-pl-bento">{petLuxoCasePhotos.map((photo, index) => <li key={photo.src} className={`ep-pl-bento__${photo.area}`}><img src={photo.src} alt={ui.casesSection.alts[index]} width={photo.w} height={photo.h} loading="lazy" decoding="async" style={{ objectPosition: photo.position }} /></li>)}</ul>
      </div></section>

      <SiteFaq className="ep-home-faq--dark" eyebrow={ui.faqSection.eyebrow} title={ui.faqSection.title} items={content.faqs.map(([question, answer]) => ({ question, answer }))} ctaLabel={ui.cta} onCta={() => startPlanning("faq")} withSchema />

      <PreFooterCta tone="luxury" copy={{ lead: `${ui.final.titleLead} `, em: ui.final.titleHighlight, copy: ui.final.copy }} ctaLabel={ui.cta} onStart={() => startPlanning("final")} />
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={analysisRoute} analyticsSource={analysisSource} />
    <SiteFooter onAnalysisClick={() => startPlanning("footer")} />
  </>;
}
