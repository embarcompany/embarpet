import { useEffect, useRef, useState } from "react";
import { ConversionHero } from "../../design-system/patterns";
import { ModalityRail, type RouteData } from "../../design-system/components";
import { Button, SectionHeading } from "../../design-system/primitives";
import { FAQItem } from "../../components/ui/system";
import { ArrowRight, ClipboardCheck, FileText, Globe2, Headset, MapPin, Pause, Play } from "lucide-react";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { openWhatsAppModal } from "../../components/ui/whatsapp-float";
import { trackConversionEvent } from "../../lib/analytics";
import { DEFAULT_EMBARPET_WHATSAPP, openWhatsApp } from "../../lib/whatsapp";
import { HeroRouteStarter } from "../../components/ui/hero-route-starter";
import { CaseDragCards } from "../../components/ui/case-drag-cards";
import { countryFlagSvg } from "../../lib/country-flag";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { AnalysisButton, InternalLink } from "../../components/ui/buttons";
import { PetLuxoSection } from "../../components/ui/pet-luxo-section";
import { contentLocale, useLocale } from "../../i18n/locale";
import { embarkationGallerySrcs, homeContent, type EmbarkationGallerySrc, type HomeCountryCode, type HomeRegionId } from "./home-content";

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

// Apenas pets em deslocamento, embarque ou cabine entram na sequência editorial.
const embarkationGallery: readonly EmbarkationGallerySrc[] = embarkationGallerySrcs;

function EmbarkationMarquee({ label, pauseLabel, alts }: { label: string; pauseLabel: string; alts: Record<EmbarkationGallerySrc, string> }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // Quem pede menos movimento já começa com a fila parada; pode soltar pelo botão.
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  // A segunda trilha é a cópia técnica do loop. A sequência-base é longa o
  // bastante para que as fotos não se repitam visualmente durante a navegação.
  const rails = [0, 1];
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const rail = track?.querySelector<HTMLElement>(".ep-embarkation-marquee__rail");
    if (!viewport || !track || !rail) return;

    let frame = 0;
    let offset = 0;
    let lastFrame = performance.now();
    let railWidth = rail.getBoundingClientRect().width;
    let isVisible = true;
    let isDragging = false;
    let dragPointerId: number | null = null;
    let lastPointerX = 0;
    let lastPointerTime = 0;
    let velocity = 0;
    let resumeAt = 0;
    let isHovered = false;
    const speed = 46;
    // Pausa pelo botão, com o mouse em cima ou ao ativar "reduzir movimento"; arrastar continua funcionando.
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduceMotionChange = () => { if (reduceMotion.matches) setPaused(true); };
    const normalizeOffset = () => {
      if (railWidth <= 0) return;
      while (offset <= -railWidth) offset += railWidth;
      while (offset > 0) offset -= railWidth;
    };
    const render = (now: number) => {
      const elapsed = Math.min(now - lastFrame, 40);
      lastFrame = now;
      if (isVisible && !document.hidden && railWidth > 0 && !isDragging) {
        if (Math.abs(velocity) > .015) {
          offset += velocity * elapsed;
          velocity *= Math.pow(.9, elapsed / 16.67);
        } else if (now >= resumeAt && !pausedRef.current && !isHovered) {
          velocity = 0;
          offset -= (elapsed / 1000) * speed;
        }
        normalizeOffset();
        track.style.transform = `translate3d(${offset}px,0,0)`;
      }
      frame = window.requestAnimationFrame(render);
    };
    const resizeObserver = new ResizeObserver(() => {
      railWidth = rail.getBoundingClientRect().width;
      if (railWidth > 0) offset = -(Math.abs(offset) % railWidth);
    });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      lastFrame = performance.now();
    }, { threshold: 0.01 });
    const resetFrameTime = () => { lastFrame = performance.now(); };
    const hoverOn = (event: PointerEvent) => { if (event.pointerType === "mouse") isHovered = true; };
    const hoverOff = () => { isHovered = false; resumeAt = performance.now() + 200; };
    const startDrag = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      isDragging = true;
      dragPointerId = event.pointerId;
      lastPointerX = event.clientX;
      lastPointerTime = performance.now();
      velocity = 0;
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(event.pointerId);
    };
    const moveDrag = (event: PointerEvent) => {
      if (!isDragging || dragPointerId !== event.pointerId) return;
      const now = performance.now();
      const delta = event.clientX - lastPointerX;
      const elapsed = Math.max(now - lastPointerTime, 1);
      offset += delta;
      normalizeOffset();
      velocity = delta / elapsed;
      lastPointerX = event.clientX;
      lastPointerTime = now;
      track.style.transform = `translate3d(${offset}px,0,0)`;
      event.preventDefault();
    };
    const endDrag = (event: PointerEvent) => {
      if (!isDragging || dragPointerId !== event.pointerId) return;
      isDragging = false;
      dragPointerId = null;
      resumeAt = performance.now() + 650;
      viewport.classList.remove("is-dragging");
      if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    };

    resizeObserver.observe(rail);
    intersectionObserver.observe(viewport);
    document.addEventListener("visibilitychange", resetFrameTime);
    viewport.addEventListener("pointerdown", startDrag);
    viewport.addEventListener("pointermove", moveDrag);
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener("pointerenter", hoverOn);
    viewport.addEventListener("pointerleave", hoverOff);
    reduceMotion.addEventListener("change", onReduceMotionChange);
    frame = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", resetFrameTime);
      viewport.removeEventListener("pointerdown", startDrag);
      viewport.removeEventListener("pointermove", moveDrag);
      viewport.removeEventListener("pointerup", endDrag);
      viewport.removeEventListener("pointercancel", endDrag);
      viewport.removeEventListener("pointerenter", hoverOn);
      viewport.removeEventListener("pointerleave", hoverOff);
      reduceMotion.removeEventListener("change", onReduceMotionChange);
    };
  }, []);

  return <section className="ep-embarkation-marquee" aria-label={label}><div className="ep-embarkation-marquee__viewport" ref={viewportRef}><div className="ep-embarkation-marquee__track" ref={trackRef}>{rails.map((rail) => <div className="ep-embarkation-marquee__rail" key={rail} aria-hidden={rail ? "true" : undefined}>{embarkationGallery.map((src) => <figure className="ep-embarkation-marquee__item" key={`${src}-${rail}`}><img src={src} alt={rail ? "" : alts[src]} loading="lazy" decoding="async" draggable="false" /></figure>)}</div>)}</div></div><button type="button" className="ep-embarkation-marquee__toggle" aria-label={pauseLabel} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>{paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}</button></section>;
}

export default function EmbarpetHome({ isLp = false }: { isLp?: boolean }) {
  const { locale, text, path } = useLocale();
  const c = homeContent[contentLocale(locale)];

  const routeFromUrl = () => {
    const query = new URLSearchParams(window.location.search);
    return { origin: query.get("origin") ?? "", destination: query.get("destination") ?? "", period: query.get("period") ?? "" };
  };
  const [route, setRoute] = useState<RouteData>({ origin:"", destination:"", period:"" });
  const [heroVideoFullLoaded, setHeroVideoFullLoaded] = useState(false);
  const [heroVideoPaused, setHeroVideoPaused] = useState(false);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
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

  // "Falar com a equipe no WhatsApp" abre o WhatsApp de verdade (não o chat do site), com a rota se já houver.
  const talkOnWhatsApp = () => {
    const known = [route.origin, route.destination].every(Boolean) ? ` Rota: ${route.origin} para ${route.destination}.` : "";
    trackConversionEvent("whatsapp_clicked", { source: "home_final_cta", has_route: Boolean(known) });
    openWhatsApp(DEFAULT_EMBARPET_WHATSAPP, `Olá, Embarpet! Quero conversar sobre a viagem do meu pet.${known}`);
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
    <ConversionHero aside={<aside className="ep-hero-showcase" aria-label={c.hero.asideLabel}><section className="ep-hero-showcase__vsl"><div className="ep-hero-showcase__video">{heroVideoFullLoaded ? <><video ref={heroVideoRef} src="/embarpet-hero-vsl-540.mp4" poster="/embarpet-hero-vsl-poster.jpg" aria-label={c.hero.videoLabel} autoPlay playsInline preload="auto" onPause={() => setHeroVideoPaused(true)} onPlay={() => setHeroVideoPaused(false)} /><button type="button" aria-label={heroVideoPaused ? c.hero.playVideo : c.hero.pauseVideo} className="ep-hero-video__sound is-playing" onClick={() => { if (heroVideoRef.current?.paused) void heroVideoRef.current.play(); else heroVideoRef.current?.pause(); }}>{heroVideoPaused ? <Play size={14} /> : <Pause size={14} />}</button></> : <button type="button" className="ep-hero-showcase__poster" aria-label={c.hero.posterButtonLabel} onClick={() => { setHeroVideoFullLoaded(true); setHeroVideoPaused(false); }}><img src="/embarpet-hero-vsl-poster.jpg" alt={c.hero.posterAlt} fetchPriority="high" decoding="async" /><span><Play size={18} fill="currentColor" /></span></button>}</div></section></aside>}>
      <div className="ep-hero-proof" aria-label={c.hero.proofLabel}><div className="ep-hero-proof__metric"><span className="ep-team-avatars" aria-hidden="true"><i /><i /><i /><i /></span><strong>{c.hero.trips.value}</strong><small>{c.hero.trips.lineOne}<br />{c.hero.trips.lineTwo}</small></div><div className="ep-hero-proof__metric"><img src="/logo-google.svg" alt="Google" /><strong>{c.hero.rating.value}</strong><small>{c.hero.rating.lineOne}<br />{c.hero.rating.lineTwo}</small></div></div>
      <h1 className="ep-title-xl">{text.heroTitleBefore}<span className="ep-hero-highlight">{text.heroTitleHighlight}</span><span className="ep-hero-flags" aria-hidden="true">{["US", "PT", "ES", "IT", "CA"].map((code) => <img key={code} src={countryFlagSvg(code)} alt="" />)}</span></h1>
      <p className="ep-hero-route-intro">{text.heroIntro}<strong>{text.heroIntroStrong}</strong>{text.heroIntroAfter}</p>
      <AnalysisButton className="ep-hero-mobile-analysis" size="lg" fullWidth onClick={() => openAnalysis()}>{c.analysisCta}</AnalysisButton>
      <div className="ep-conversion-hero__form"><HeroRouteStarter /></div>
    </ConversionHero>
    <EmbarkationMarquee label={c.marqueeLabel} pauseLabel={c.marqueePause} alts={c.galleryAlts} />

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

    <section className="ep-home-cases" id="historias"><CaseDragCards cases={[
      { id:"leandro-hassum", title:"Leandro Hassum", subtitle:c.cases["leandro-hassum"].subtitle, instagramHandle:"@leandrohassum", instagramUrl:"https://www.instagram.com/leandrohassum/", imageSrc:"/case-leandro-hassum.webp", imageAlt:c.cases["leandro-hassum"].imageAlt },
      { id:"talles-magno", title:"Talles Magno", subtitle:c.cases["talles-magno"].subtitle, instagramHandle:"@talles_magno", instagramUrl:"https://www.instagram.com/talles_magno/", imageSrc:"/case-talles-magno.jpg", imageAlt:c.cases["talles-magno"].imageAlt },
      { id:"kiliquinha", title:"Kiliquinha", subtitle:c.cases["kiliquinha"].subtitle, instagramHandle:"@kiliquinha", instagramUrl:"https://www.instagram.com/kiliquinha/", imageSrc:images.service, videoSrc:"/case-kiliquinha-preview-5s.mp4", previewWebmSrc:"/case-kiliquinha-preview-5s.webm", fullVideoSrc:"/case-kiliquinha-540.mp4", imageAlt:c.cases["kiliquinha"].imageAlt },
      { id:"renato-paiva", title:"Renato Paiva", subtitle:c.cases["renato-paiva"].subtitle, instagramHandle:"@renatopaiva009", instagramUrl:"https://www.instagram.com/renatopaiva009/", imageSrc:"/case-renato-paiva.jpeg", imageAlt:c.cases["renato-paiva"].imageAlt },
    ]} showProof={false} /></section>

    <PetLuxoSection />

    <section className="ep-home-modalities" id="modalidades"><div className="ep-container"><div className="ep-home-modalities__intro"><div><p className="ep-eyebrow">{c.modalities.eyebrow}</p><h2 className="ep-title-lg">{c.modalities.title}</h2></div><p className="ep-copy">{c.modalities.copy}</p></div>
      <ModalityRail items={[
        { icon:"plane", title:c.modalities.items.cabin.title, copy:c.modalities.items.cabin.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/viagem-na-cabine"), imageSrc:"/embarpet-viagem-cabine-hero.webp", imageAlt:c.modalities.items.cabin.imageAlt },
        { icon:"document", title:c.modalities.items.luggage.title, copy:c.modalities.items.luggage.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/bagagem-acompanhada"), imageSrc:"/embarpet-bagagem-acompanhada-hero.webp", imageAlt:c.modalities.items.luggage.imageAlt },
        { icon:"home", title:c.modalities.items.cargo.title, copy:c.modalities.items.cargo.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/compartimento-de-cargas"), imageSrc:"/embarpet-compartimento-cargas-hero.webp", imageAlt:c.modalities.items.cargo.imageAlt },
        { icon:"shield", title:c.modalities.items.emotional.title, copy:c.modalities.items.emotional.copy, ctaLabel:c.modalities.ctaLabel, detailHref:path("/modalidades/suporte-emocional"), imageSrc:"/embarpet-suporte-emocional-hero.webp", imageAlt:c.modalities.items.emotional.imageAlt },
      ]} />
    </div></section>

    <section className="ep-home-authority"><div className="ep-container ep-home-authority__grid"><div className="ep-home-authority__mosaic" aria-label={c.authority.mosaicLabel}><figure className="ep-home-authority__tile ep-home-authority__tile--main"><img loading="lazy" decoding="async" src={images.documents} alt={c.authority.mainAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--talles"><img loading="lazy" decoding="async" src="/embarpet-mosaico-cabine.jpeg" alt={c.authority.cabinAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--leandro"><img loading="lazy" decoding="async" src="/embarpet-mosaico-cuidado.jpg" alt={c.authority.careAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--renato"><img loading="lazy" decoding="async" src="/embarpet-mosaico-familia.webp" alt={c.authority.familyAlt} /></figure><figure className="ep-home-authority__tile ep-home-authority__tile--luxury"><img loading="lazy" decoding="async" src="/embarpet-mosaico-encontro.jpg" alt={c.authority.reunionAlt} /></figure></div><div className="ep-home-authority__content"><p className="ep-eyebrow">{c.authority.eyebrow}</p><h2 className="ep-title-lg">{c.authority.title}</h2><p className="ep-copy">{c.authority.copy}</p><div className="ep-home-authority__proof"><div><strong>{c.authority.trips.value}</strong><span>{c.authority.trips.lineOne}<br />{c.authority.trips.lineTwo}</span></div><div><img loading="lazy" decoding="async" src="/logo-ipata.png" alt="IPATA" /><span>{c.authority.ipataMember}</span></div><div><img loading="lazy" decoding="async" src="/logo-iata.png" alt="IATA" /><span>{c.authority.iataMember}</span></div></div><InternalLink href={path("/sobre")}>{c.authority.cta}</InternalLink></div></div></section>

    <section className="ep-home-press" id="midia"><div className="ep-container"><div className="ep-home-press__heading"><p className="ep-eyebrow">{c.press.eyebrow}</p><h2 className="ep-title-lg">{c.press.title}</h2><p className="ep-copy">{c.press.copy}</p></div><div className="ep-home-press__grid"><a href="https://revistapegn.globo.com/Mulheres-empreendedoras/fotos/2019/11/mulheres-empreendedoras-10-negocios-de-sucesso-liderados-por-mulheres.html" target="_blank" rel="noopener noreferrer"><b className="ep-media-logo ep-media-logo--pegn">PEGN <i>/ Globo</i></b><strong>{c.press.articles.pegn}</strong><span>{c.press.readArticle} <ArrowRight size={15} /></span></a><a href="https://catracalivre.com.br/viagem-livre/conheca-as-regras-para-viajar-de-aviao-com-animais-exoticos/" target="_blank" rel="noopener noreferrer"><b className="ep-media-logo ep-media-logo--catraca">Catraca Livre</b><strong>{c.press.articles.catraca}</strong><span>{c.press.readArticle} <ArrowRight size={15} /></span></a><a href="https://visitebrasilia.com.br/noticias/pet-nas-alturas-entenda-como-funcionam-os-tipos-de-embarque-e-qual-o-melhor-para-o-seu-animal-de-estimacao" target="_blank" rel="noopener noreferrer"><b className="ep-media-logo ep-media-logo--visite">Visite Brasília</b><strong>{c.press.articles.visite}</strong><span>{c.press.readArticle} <ArrowRight size={15} /></span></a></div></div></section>

    <section className="ep-home-service" id="servicos"><div className="ep-container ep-home-service__grid"><figure className="ep-home-ceo" aria-label={c.service.figureLabel}><div className="ep-home-ceo__glow" aria-hidden="true" /><img loading="lazy" decoding="async" className="ep-home-ceo__portrait" src="/embarpet-thamires-felix.webp" alt={c.service.portraitAlt} /><span className="ep-home-ceo__fade" aria-hidden="true" /><figcaption className="ep-home-service__identity"><strong>{c.service.name}</strong><span>{c.service.role}</span></figcaption></figure><div className="ep-home-service__content"><p className="ep-eyebrow">{c.service.eyebrow}</p><h2 className="ep-title-lg">{c.service.title}</h2><p className="ep-copy">{c.service.copy[0]}<strong>{c.service.copy[1]}</strong>{c.service.copy[2]}<strong>{c.service.copy[3]}</strong>{c.service.copy[4]}</p><InternalLink className="ep-ds-button--on-dark" href={path("/sobre")}>{c.service.cta}</InternalLink></div></div></section>

    <section className="ep-section ep-container ep-home-faq" id="faq"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faq.items.map((item) => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })) }) }} /><div><SectionHeading eyebrow={c.faq.eyebrow} title={c.faq.title} copy={c.faq.copy} /></div><div className="ds-faq">{c.faq.items.map((item) => <FAQItem key={item.question} question={item.question} action={item.withAnalysisCta ? <AnalysisButton onClick={() => openAnalysis()}>{c.analysisCta}</AnalysisButton> : undefined}><p>{item.answer}</p></FAQItem>)}</div></section>
    <section className="ep-home-final" aria-labelledby="home-final-title"><div className="ep-container ep-home-final__panel"><div className="ep-home-final__copy"><h2 id="home-final-title" className="ep-title-lg">{c.finalCta.titleBefore}<em>{c.finalCta.titleEm}</em>{c.finalCta.titleAfter}</h2><p className="ep-copy">{c.finalCta.copy}</p></div><div className="ep-home-final__action"><AnalysisButton size="lg" fullWidth onClick={() => openAnalysis()}>{c.analysisCta}</AnalysisButton><p className="ep-home-final__proof">{c.finalCta.proof}</p><p className="ep-home-final__alt">{c.finalCta.whatsappLead} <button type="button" onClick={talkOnWhatsApp}>{c.finalCta.whatsappLink}</button></p></div></div></section>
  </main><SiteFooter onAnalysisClick={() => openAnalysis()} /></>;
}
