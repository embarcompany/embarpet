import { useEffect, useRef, useState } from "react";
import { ConversionHero } from "../../design-system/patterns";
import { ModalityRail, type RouteData } from "../../design-system/components";
import { SiteFaq } from "../../components/ui/site-faq";
import { ArrowRight, ClipboardCheck, FileText, Globe2, Headset, MapPin, Pause, Play } from "../../design-system/embarpet-icons";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { openWhatsAppModal } from "../../components/ui/whatsapp-float";
import { trackConversionEvent } from "../../lib/analytics";
import { DEFAULT_EMBARPET_WHATSAPP, openWhatsApp } from "../../lib/whatsapp";
import { HeroRouteStarter } from "../../components/ui/hero-route-starter";
import { EmbarkationMarquee, HomeStoriesSection } from "../../components/ui/home-showcase";
import { countryFlagSvg } from "../../lib/country-flag";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { AnalysisButton, InternalLink } from "../../components/ui/buttons";
import { HeroVsl } from "./HeroVsl";
import { PetLuxoSection } from "../../components/ui/pet-luxo-section";
import { PreFooterCta } from "../../components/ui/pre-footer-cta";
import { AuthorityProof } from "../../components/ui/authority-proof";
import { contentLocale, useLocale } from "../../i18n/locale";
import { homeContent, type HomeCountryCode, type HomeRegionId } from "./home-content";

const images = {
  planning: "/embarpet-trip-planning.webp",
  crate: "/embarpet-crate-preparation.webp",
  documents: "/embarpet-autoridade-destino-real.webp",
  service: "/embarpet-service-management.webp",
  luxury: "/embarpet-pet-luxo.webp",
};

// Mesma ordem de prioridade que a home já usava para os destinos mais atendidos.
const priorityDestinations: Array<{ code: HomeCountryCode; region: HomeRegionId }> = [
  { code:"us", region:"eua" },
  { code:"pt", region:"ue" },
  { code:"es", region:"ue" },
  { code:"it", region:"ue" },
  { code:"ar", region:"mercosul" },
  { code:"uy", region:"mercosul" },
  { code:"py", region:"mercosul" },
];

export default function EmbarpetHome({ isLp = false }: { isLp?: boolean }) {
  const { locale, text, path } = useLocale();
  const c = homeContent[contentLocale(locale)];

  const routeFromUrl = () => {
    const query = new URLSearchParams(window.location.search);
    return { origin: query.get("origin") ?? "", destination: query.get("destination") ?? "", period: query.get("period") ?? "" };
  };
  const [route, setRoute] = useState<RouteData>({ origin:"", destination:"", period:"" });
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [whatsappModalOpen, setWhatsappModalOpen] = useState(false);
  const [analysisRoute, setAnalysisRoute] = useState<Partial<RouteData>>({});

  const openAnalysis = (initialRoute: Partial<RouteData> = {}) => {
    const nextRoute = { origin: initialRoute.origin ?? "", destination: initialRoute.destination ?? "", period: initialRoute.period ?? "" };
    const query = new URLSearchParams();
    if (nextRoute.origin) query.set("origin", nextRoute.origin);
    if (nextRoute.destination) query.set("destination", nextRoute.destination);
    if (nextRoute.period) query.set("period", nextRoute.period);
    setAnalysisRoute(nextRoute);
    setAnalysisOpen(true);
    setWhatsappModalOpen(false);
    const analysisPath = path("/analise");
    if (window.location.pathname !== analysisPath) window.history.pushState({ embarpetAnalysis: true }, "", `${analysisPath}${query.size ? `?${query.toString()}` : ""}`);
  };

  const openWhatsappChat = (initialRoute: Partial<RouteData> = {}) => {
    const nextRoute = { origin: initialRoute.origin ?? "", destination: initialRoute.destination ?? "", period: initialRoute.period ?? "" };
    setAnalysisRoute(nextRoute);
    setAnalysisOpen(false);
    openWhatsAppModal(nextRoute);
  };


  const closeAnalysis = () => {
    if (window.location.pathname !== path("/analise")) { setAnalysisOpen(false); return; }
    if (window.history.state?.embarpetAnalysis) window.history.back();
    else {
      window.history.replaceState({}, "", path("/"));
      setAnalysisOpen(false);
    }
  };

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const customEvent = event as CustomEvent<Partial<RouteData> & { mode?: "standard" | "whatsapp" }>;
      const detail = customEvent.detail ?? {};
      if (detail.mode === "whatsapp") {
        openWhatsappChat(detail);
      } else {
        openAnalysis(detail);
      }
    };
    const handlePopState = () => {
      const isStandard = window.location.pathname === path("/analise") && !window.location.search.includes("mode=whatsapp");
      setAnalysisOpen(isStandard);
      if (isStandard) setAnalysisRoute(routeFromUrl());
    };
    handlePopState();
    window.addEventListener("embarp:open-analysis", handleOpen);
    window.addEventListener("popstate", handlePopState);
    return () => { window.removeEventListener("embarp:open-analysis", handleOpen); window.removeEventListener("popstate", handlePopState); };
  }, [path]);
  // Regra do Avião Único: no celular, o CTA do header some enquanto o da hero está na tela.
  useEffect(() => {
    const heroCta = document.querySelector(".ep-hero-mobile-analysis");
    if (!heroCta || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => root.classList.toggle("ep-hero-cta-in-view", entry.isIntersecting));
    observer.observe(heroCta);
    return () => { observer.disconnect(); root.classList.remove("ep-hero-cta-in-view"); };
  }, []);
  // Igual à hero: destino estrangeiro já vem com o Brasil como origem.
  const startFromDestination = (destination = "") => {
    const origin = destination ? "Brasil" : "";
    setRoute((current) => ({ ...current, origin, destination }));
    openAnalysis({ origin, destination });
  };

  const lpNavigation = [
    { label: c.lpNavigation.modalities, href: "#modalidades" },
    { label: c.lpNavigation.how, href: "#como-funciona" },
    { label: c.lpNavigation.stories, href: "#historias" },
  ];

  return <>
    <AnalysisModal open={analysisOpen} onClose={closeAnalysis} initialRoute={analysisRoute} analyticsSource="index_modal" />
    <AdaptiveHeader overlay logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={lpNavigation} ctaLabel={c.analysisCta} onCtaClick={() => openAnalysis()} /><main className="ep-home-main">
    <ConversionHero aside={<aside className="ep-hero-showcase" aria-label={c.hero.asideLabel}><HeroVsl copy={{ label: c.hero.videoLabel, listen: c.hero.vslListen, play: c.hero.playVideo, pause: c.hero.pauseVideo }} /></aside>}>
      <div className="ep-hero-proof" aria-label={c.hero.proofLabel}><div className="ep-hero-proof__metric"><span className="ep-team-avatars" aria-hidden="true"><i /><i /><i /><i /></span><strong>{c.hero.trips.value}</strong><small>{c.hero.trips.lineOne}<br />{c.hero.trips.lineTwo}</small></div><div className="ep-hero-proof__metric"><img src="/logo-google.svg" alt="Google" /><strong>{c.hero.rating.value}</strong><small>{c.hero.rating.lineOne}<br />{c.hero.rating.lineTwo}</small></div></div>
      <h1 className="ep-title-xl">{text.heroTitleBefore}<span className="ep-hero-highlight">{text.heroTitleHighlight}</span><span className="ep-hero-flags" aria-hidden="true">{["US", "PT", "ES", "IT", "CA"].map((code) => <img key={code} src={countryFlagSvg(code)} alt="" />)}</span> <span className="ep-hero-title-after">{text.heroTitleAfter}</span></h1>
      <p className="ep-hero-route-intro">{text.heroIntro}<strong>{text.heroIntroStrong}</strong>{text.heroIntroAfter}</p>
      <AnalysisButton className="ep-hero-mobile-analysis ep-ds-button--legacy" size="lg" fullWidth onClick={() => openAnalysis()}>{c.analysisCta}</AnalysisButton>
      <div className="ep-conversion-hero__form"><HeroRouteStarter /></div>
    </ConversionHero>
    <EmbarkationMarquee />

    <section className="ep-home-destinations ep-home-dest" id="destinos" aria-labelledby="home-destinations-title"><div className="ep-container">
      <div className="ep-home-dest__intro"><p className="ep-eyebrow">{c.destinations.eyebrow}</p><h2 id="home-destinations-title" className="ep-title-lg">{c.destinations.title}</h2><p className="ep-copy">{c.destinations.description}</p></div>
      <ul className="ep-home-dest__grid">{priorityDestinations.map(({ code, region }) => <li key={code}><button type="button" className="ep-home-dest__choice" onClick={() => startFromDestination(c.destinations.countries[code])}><img src={countryFlagSvg(code)} alt="" width="44" height="44" loading="lazy" /><span><strong>{c.destinations.countries[code]}</strong>{region === "eua" ? null : <small>{c.destinations.regions[region]}</small>}</span><ArrowRight size={18} aria-hidden="true" /></button></li>)}<li><button type="button" className="ep-home-dest__choice ep-home-dest__choice--other" onClick={() => startFromDestination()}><i aria-hidden="true"><Globe2 size={22} /></i><span><strong>{c.destinations.otherDestinations}</strong><small>{c.destinations.otherCopy}</small></span><ArrowRight size={18} aria-hidden="true" /></button></li></ul>
    </div></section>

    <section className="ep-home-process-section" id="como-funciona"><div className="ep-container ep-home-process ep-home-process--framework"><div className="ep-home-process__intro"><p className="ep-eyebrow">{c.process.eyebrow}</p><h2 className="ep-title-lg">{c.process.title}</h2><p className="ep-copy">{c.process.copy}</p><AnalysisButton className="ep-home-process__start" size="lg" onClick={() => openAnalysis()}>{c.analysisCta}</AnalysisButton></div><div className="ep-home-process__framework" aria-label={c.process.frameworkLabel}><ol>{[
      { icon:Globe2, title:c.process.steps[0].title, copy:c.process.steps[0].copy, number:"01" },
      { icon:ClipboardCheck, title:c.process.steps[1].title, copy:c.process.steps[1].copy, number:"02" },
      { icon:FileText, title:c.process.steps[2].title, copy:c.process.steps[2].copy, number:"03" },
      { icon:Headset, title:c.process.steps[3].title, copy:c.process.steps[3].copy, number:"04" },
    ].map(({ icon: Icon, title, copy, number }) => <li key={title}><div className="ep-home-process__framework-step"><span className="ep-home-process__framework-number">{number}</span><span className="ep-home-process__framework-icon"><Icon size={21} strokeWidth={1.8} /></span><span className="ep-home-process__framework-copy"><strong>{title}</strong><small>{copy}</small></span></div></li>)}</ol></div></div></section>

    <HomeStoriesSection />

    <PetLuxoSection />

    <section className="ep-home-modalities" id="modalidades"><div className="ep-container"><div className="ep-home-modalities__intro"><div><p className="ep-eyebrow">{c.modalities.eyebrow}</p><h2 className="ep-title-lg">{c.modalities.title}</h2></div><p className="ep-copy">{c.modalities.copy}</p></div>
      <ModalityRail items={[
        { icon:"plane", title:c.modalities.items.cabin.title, copy:c.modalities.items.cabin.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/viagem-na-cabine"), imageSrc:"/embarpet-viagem-cabine-hero.webp", imageAlt:c.modalities.items.cabin.imageAlt },
        { icon:"document", title:c.modalities.items.luggage.title, copy:c.modalities.items.luggage.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/bagagem-acompanhada"), imageSrc:"/embarpet-bagagem-acompanhada-hero.webp", imageAlt:c.modalities.items.luggage.imageAlt },
        { icon:"home", title:c.modalities.items.cargo.title, copy:c.modalities.items.cargo.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/compartimento-de-cargas"), imageSrc:"/embarpet-compartimento-cargas-hero.webp", imageAlt:c.modalities.items.cargo.imageAlt },
        { icon:"shield", title:c.modalities.items.emotional.title, copy:c.modalities.items.emotional.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/suporte-emocional"), imageSrc:"/embarpet-suporte-emocional-hero.webp", imageAlt:c.modalities.items.emotional.imageAlt },
      ]} />
    </div></section>

    <section className="ep-home-authority"><div className="ep-container ep-home-authority__grid"><div className="ep-home-authority__mosaic" aria-label={c.authority.mosaicLabel}><figure className="ep-home-authority__tile ep-home-authority__tile--main"><img loading="lazy" decoding="async" src={images.documents} alt={c.authority.mainAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--talles"><img loading="lazy" decoding="async" src="/embarpet-mosaico-cabine.jpeg" alt={c.authority.cabinAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--leandro"><img loading="lazy" decoding="async" src="/embarpet-mosaico-cuidado.jpg" alt={c.authority.careAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--renato"><img loading="lazy" decoding="async" src="/embarpet-mosaico-familia.webp" alt={c.authority.familyAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--luxury"><img loading="lazy" decoding="async" src="/embarpet-mosaico-encontro.jpg" alt={c.authority.reunionAlt} /></figure></div><div className="ep-home-authority__content"><p className="ep-eyebrow">{c.authority.eyebrow}</p><h2 className="ep-title-lg">{c.authority.title}</h2><p className="ep-copy">{c.authority.copy}</p><AuthorityProof /><InternalLink href={path("/sobre")}>{c.authority.cta}</InternalLink></div></div></section>

    <section className="ep-home-press" id="midia"><div className="ep-container"><div className="ep-home-press__heading"><p className="ep-eyebrow">{c.press.eyebrow}</p><h2 className="ep-title-lg">{c.press.title}</h2><p className="ep-copy">{c.press.copy}</p></div><div className="ep-home-press__grid"><a href="https://revistapegn.globo.com/Mulheres-empreendedoras/fotos/2019/11/mulheres-empreendedoras-10-negocios-de-sucesso-liderados-por-mulheres.html" target="_blank" rel="noopener noreferrer"><b className="ep-media-logo ep-media-logo--pegn">PEGN <i>/ Globo</i></b><strong>{c.press.articles.pegn}</strong><span>{c.press.readArticle} <ArrowRight size={15} /></span></a><a href="https://catracalivre.com.br/viagem-livre/conheca-as-regras-para-viajar-de-aviao-com-animais-exoticos/" target="_blank" rel="noopener noreferrer"><b className="ep-media-logo ep-media-logo--catraca">Catraca Livre</b><strong>{c.press.articles.catraca}</strong><span>{c.press.readArticle} <ArrowRight size={15} /></span></a><a href="https://visitebrasilia.com.br/noticias/pet-nas-alturas-entenda-como-funcionam-os-tipos-de-embarque-e-qual-o-melhor-para-o-seu-animal-de-estimacao" target="_blank" rel="noopener noreferrer"><b className="ep-media-logo ep-media-logo--visite">Visite Brasília</b><strong>{c.press.articles.visite}</strong><span>{c.press.readArticle} <ArrowRight size={15} /></span></a></div></div></section>

    <section className="ep-home-service" id="servicos"><div className="ep-container ep-home-service__grid"><figure className="ep-home-ceo" aria-label={c.service.figureLabel}><div className="ep-home-ceo__glow" aria-hidden="true" /><img loading="lazy" decoding="async" className="ep-home-ceo__portrait" src="/embarpet-thamires-felix.webp" alt={c.service.portraitAlt} /><span className="ep-home-ceo__fade" aria-hidden="true" /><figcaption className="ep-home-service__identity"><strong>{c.service.name}</strong><span>{c.service.role}</span></figcaption></figure><div className="ep-home-service__content"><p className="ep-eyebrow">{c.service.eyebrow}</p><h2 className="ep-title-lg">{c.service.title}</h2><p className="ep-copy">{c.service.copy[0]}<strong>{c.service.copy[1]}</strong>{c.service.copy[2]}<strong>{c.service.copy[3]}</strong>{c.service.copy[4]}</p><InternalLink className="ep-ds-button--on-dark" href={path("/sobre")}>{c.service.cta}</InternalLink></div></div></section>

    <SiteFaq eyebrow={c.faq.eyebrow} title={c.faq.title} copy={c.faq.copy} items={c.faq.items} ctaLabel={c.analysisCta} onCta={() => openAnalysis()} withSchema />
    <PreFooterCta onStart={() => openAnalysis()} />
  </main><SiteFooter onAnalysisClick={() => openAnalysis()} /></>;
}
