import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Heart,
  Pause,
  Play,
  HeartHandshake,
  Luggage,
  Plane,
  ShieldCheck,
  Star,
  Stethoscope,
  Target,
} from "lucide-react";
import { CaseDragCards } from "../../components/ui/case-drag-cards";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { PreFooterCta } from "../../components/ui/pre-footer-cta";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { InternalLink } from "../../components/ui/buttons";
import { setPageMetadata } from "../../lib/seo";
import { useLocale } from "../../i18n/locale";
import { aboutContent, aboutContentLocale, aboutSeo, type AboutCaseId, type AboutContent } from "./about-content";

const embarkationGallery = [
  "/embarpet-marquee-airport-crate.webp",
  "/embarpet-marquee-road-trip.webp",
  "/embarpet-marquee-cockatiel.webp",
  "/embarpet-marquee-carrier-car.webp",
  "/embarpet-marquee-window-flight.webp",
  "/embarpet-marquee-cabin-pomeranian.webp",
  "/embarpet-marquee-cabin-dog.webp",
  "/embarpet-viagem-cabine.jpg",
];

function EmbarkationMarquee({ content }: { content: AboutContent["marquee"] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const rails = [0, 1];
  const [isPaused, setIsPaused] = useState(false);
  const pausedRef = useRef(false);
  const hoverRef = useRef(false);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) setIsPaused(true);
  }, []);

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
    const speed = 46;

    const normalizeOffset = () => {
      if (railWidth <= 0) return;
      while (offset <= -railWidth) offset += railWidth;
      while (offset > 0) offset -= railWidth;
    };

    const render = (now: number) => {
      const elapsed = Math.min(now - lastFrame, 40);
      lastFrame = now;
      if (isVisible && !document.hidden && railWidth > 0 && !pausedRef.current && !hoverRef.current) {
        offset -= (elapsed / 1000) * speed;
        normalizeOffset();
        track.style.transform = `translate3d(${offset}px,0,0)`;
      }
      frame = window.requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(() => {
      railWidth = rail.getBoundingClientRect().width;
      if (railWidth > 0) offset = -(Math.abs(offset) % railWidth);
    });
    resizeObserver.observe(rail);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = Boolean(entry?.isIntersecting);
    });
    intersectionObserver.observe(viewport);

    frame = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <section
      className="ep-embarkation-marquee"
      aria-label={content.ariaLabel}
      ref={viewportRef}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") hoverRef.current = true; }}
      onPointerLeave={() => { hoverRef.current = false; }}
    >
      <button
        type="button"
        className="ep-ds-icon-button ep-ds-icon-button--lg ep-embarkation-marquee__toggle"
        aria-label={isPaused ? content.playLabel : content.pauseLabel}
        aria-pressed={isPaused}
        onClick={() => setIsPaused((value) => !value)}
      >
        {isPaused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      </button>
      <div className="ep-embarkation-marquee__track" ref={trackRef}>
        {rails.map((railIndex) => (
          <div key={railIndex} className="ep-embarkation-marquee__rail" aria-hidden={railIndex === 1}>
            {embarkationGallery.map((src, itemIndex) => {
              const { alt, destination } = content.items[itemIndex];
              return (
              <figure key={`${railIndex}-${itemIndex}`} className="ep-embarkation-marquee__item">
                <img src={src} alt={alt} loading="lazy" />
                <figcaption><span>{destination}</span></figcaption>
              </figure>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}

const methodologySteps = [
  { number: "01", icon: Compass },
  { number: "02", icon: Clock },
  { number: "03", icon: Stethoscope },
  { number: "04", icon: Plane },
  { number: "05", icon: Luggage },
  { number: "06", icon: ShieldCheck },
  { number: "07", icon: HeartHandshake },
];

const aboutCases: Array<{ id: AboutCaseId; title: string; instagramHandle: string; instagramUrl: string; imageSrc: string; videoSrc?: string; previewWebmSrc?: string; fullVideoSrc?: string }> = [
  { id: "leandro-hassum", title: "Leandro Hassum", instagramHandle: "@leandrohassum", instagramUrl: "https://www.instagram.com/leandrohassum/", imageSrc: "/case-leandro-hassum.webp" },
  { id: "talles-magno", title: "Talles Magno", instagramHandle: "@talles_magno", instagramUrl: "https://www.instagram.com/talles_magno/", imageSrc: "/case-talles-magno.jpg" },
  { id: "renato-paiva", title: "Renato Paiva", instagramHandle: "@renatopaiva009", instagramUrl: "https://www.instagram.com/renatopaiva009/", imageSrc: "/case-renato-paiva.jpeg" },
  { id: "kiliquinha", title: "Kiliquinha", instagramHandle: "@kiliquinha", instagramUrl: "https://www.instagram.com/kiliquinha/", imageSrc: "/embarpet-service-management.webp", videoSrc: "/case-kiliquinha-preview-5s.mp4", previewWebmSrc: "/case-kiliquinha-preview-5s.webm", fullVideoSrc: "/case-kiliquinha-540.mp4" },
];

function CenteredMethodologyTimeline({ content }: { content: AboutContent["methodology"] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progressHeight, setProgressHeight] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const startOffset = windowHeight * 0.65;
      const endOffset = windowHeight * 0.35;

      const totalDistance = rect.height;
      const currentScroll = startOffset - rect.top;

      if (currentScroll <= 0) {
        setProgressHeight(0);
      } else if (currentScroll >= totalDistance) {
        setProgressHeight(100);
      } else {
        const pct = (currentScroll / totalDistance) * 100;
        setProgressHeight(Math.min(Math.max(pct, 0), 100));
      }

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const stepRect = el.getBoundingClientRect();
        if (stepRect.top <= startOffset && stepRect.bottom >= endOffset) {
          setActiveStep(idx);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="ep-about-centered-timeline" ref={containerRef}>
      {/* Central Illuminated Spine */}
      <div className="ep-about-centered-timeline__spine" aria-hidden="true">
        <div
          className="ep-about-centered-timeline__bar"
          style={{ height: `${progressHeight}%` }}
        />
      </div>

      <div className="ep-about-centered-timeline__steps">
        {methodologySteps.map((step, idx) => {
          const Icon = step.icon;
          const { title, subtitle, copy } = content.steps[idx];
          const isPassed = (progressHeight / 100) * methodologySteps.length >= idx + 0.35;
          const isCurrent = activeStep === idx;
          const isEven = idx % 2 === 0;

          return (
            <div
              key={step.number}
              ref={(el) => { stepRefs.current[idx] = el; }}
              className={`ep-about-timeline-item ${isEven ? "is-left" : "is-right"} ${isPassed ? "is-passed" : ""} ${isCurrent ? "is-active" : ""}`}
            >
              {/* Central Node Badge with Number */}
              <div className="ep-about-timeline-item__center" aria-hidden="true">
                <div className="ep-about-timeline-item__node">
                  <span>{step.number}</span>
                </div>
              </div>

              {/* Minimal Card */}
              <div className="ep-about-timeline-item__card">
                <div className="ep-about-timeline-item__card-head">
                  <div className="ep-about-timeline-item__card-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div>
                    <span className="ep-about-timeline-item__eyebrow">{content.stepLabel} {step.number}</span>
                    <h3 className="ep-about-timeline-item__title">{title}</h3>
                    <p className="ep-about-timeline-item__subtitle">{subtitle}</p>
                  </div>
                </div>
                <p className="ep-about-timeline-item__copy">{copy}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AboutPage({ isLp = false }: { isLp?: boolean }) {
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [analysisRoute, setAnalysisRoute] = useState<{ origin?: string; destination?: string }>({});
  const { locale, path } = useLocale();
  const contentKey = aboutContentLocale(locale);
  const content = aboutContent[contentKey];
  const seo = aboutSeo[contentKey];

  useEffect(() => {
    setPageMetadata({
      title: seo.title,
      description: seo.description,
      canonicalPath: path(isLp ? "/sobre-lp" : "/sobre"),
      robots: isLp ? "noindex,nofollow" : "index,follow",
    });
  }, [isLp, seo, path]);

  const pageNavigation = [
    { label: content.pageNavigation.story, href: "#origem" },
    { label: content.pageNavigation.method, href: "#metodologia" },
    { label: content.pageNavigation.cases, href: "#historias" },
  ];

  const openAnalysis = (route = {}) => {
    setAnalysisRoute(route);
    setAnalysisOpen(true);
  };

  return (
    <div className="ep-about-page-v2">
      <AnalysisModal
        open={analysisOpen}
        onClose={() => setAnalysisOpen(false)}
        initialRoute={analysisRoute}
        analyticsSource="about_modal"
      />

      <AdaptiveHeader overlay logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" activeLabel={content.navActiveLabel} isLp={isLp} sections={pageNavigation} ctaLabel={content.headerCta} onCtaClick={() => openAnalysis()} />

      <main className="ep-about-main">
        {/* ==================================================================
            1. HERO: texto, prova (embarques, Google, IATA/IPATA) e foto real da operação
            ================================================================== */}
        <section className="ep-about-centered-hero" aria-label={content.hero.ariaLabel}>
          <div className="ep-container ep-about-centered-hero__container">
            <div className="ep-about-centered-hero__text">
            <h1 className="ep-title-xl ep-about-centered-hero__title">
              {content.hero.titleLead}{content.hero.titleSeparator}
              <span className="ep-hero-highlight">{content.hero.titleHighlight}</span>
            </h1>

            <p className="ep-about-centered-hero__copy">
              {content.hero.copy}
            </p>

            <div className="ep-about-centered-hero__actions">
              <button type="button" className="ep-button ep-button--primary" onClick={() => openAnalysis()}>
                {content.hero.primaryCta} <ArrowRight size={16} aria-hidden="true" />
              </button>
              <InternalLink href="#origem">{content.hero.secondaryCta}</InternalLink>
            </div>

            <ul className="ep-about-hero-proof" aria-label={content.hero.proof.ariaLabel}>
              {[
                { Icon: Plane, value: content.hero.proof.shippedValue, label: content.hero.proof.shippedLabel },
                { Icon: Star, value: content.hero.proof.ratingValue, label: content.hero.proof.ratingLabel },
                { Icon: Award, value: content.hero.proof.membershipValue, label: content.hero.proof.membershipLabel },
              ].map(({ Icon, value, label }) => (
                <li key={value}>
                  <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
                  <span><strong>{value}</strong> <small>{label}</small></span>
                </li>
              ))}
            </ul>
            </div>

            <figure className="ep-about-centered-hero__photo">
              <img
                src="/embarpet-carga-viva-operacao.jpeg"
                alt={content.hero.photoAlt}
                width={960}
                height={1280}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          </div>
        </section>

        {/* ==================================================================
            2. EMBARKATION MARQUEE: Galeria contínua de embarques reais
            ================================================================== */}
        <EmbarkationMarquee content={content.marquee} />

        {/* ==================================================================
            3. A FUNDAÇÃO: foto à esquerda, história à direita
            ================================================================== */}
        <section className="ep-about-split-origin" id="origem">
          <div className="ep-about-split-origin__grid">
            {/* Left Column: Pure Full-Bleed Photo on Left (No Overlapping Badge) */}
            <div className="ep-about-split-origin__visual">
              <div className="ep-about-split-origin__photo-frame">
                <img
                  src="/embarpet-fundacao-2018.webp"
                  alt={content.origin.photoAlt}
                  className="ep-about-split-origin__photo"
                />
              </div>
            </div>

            {/* Right Column: Editorial Storytelling Content with Turquoise Background */}
            <div className="ep-about-split-origin__content-wrap">
              <div className="ep-about-split-origin__content">
                <span className="ep-eyebrow ep-eyebrow--dark">{content.origin.eyebrow}</span>
                
                <h2 className="ep-title-lg ep-about-split-origin__title">
                  {content.origin.title.lead}<em>{content.origin.title.em}</em>
                </h2>

                <div className="ep-about-split-origin__text-body">
                  <p className="ep-copy ep-about-split-origin__lead">
                    {content.origin.leadBefore}<strong>{content.origin.leadStrong}</strong>{content.origin.leadAfter}
                  </p>

                  <p className="ep-copy ep-about-split-origin__text">
                    {content.origin.journeyBefore}<em>{content.origin.journeyQuote}</em>
                  </p>

                  <p className="ep-copy ep-about-split-origin__text">
                    {content.origin.today}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            4. PILARES INSTITUCIONAIS: Propósito, Missão, Visão & Valores
            ================================================================== */}
        <section className="ep-about-pillars-section" id="pilares">
          <div className="ep-container">
            <div className="ep-about-pillars-header">
              <span className="ep-eyebrow">{content.pillars.eyebrow}</span>
              <h2 className="ep-title-lg ep-about-pillars-header__title">
                {content.pillars.title.lead}<em>{content.pillars.title.em}</em>
              </h2>
              <p className="ep-copy ep-about-pillars-header__intro">
                {content.pillars.intro}
              </p>
            </div>

            <div className="ep-about-pillars-grid">
              {/* Propósito */}
              <div className="ep-about-pillar-card ep-about-pillar-card--highlight">
                <div className="ep-about-pillar-card__icon">
                  <Heart size={24} aria-hidden="true" />
                </div>
                <span className="ep-about-pillar-card__label">{content.pillars.purpose.label}</span>
                <h3>{content.pillars.purpose.title}</h3>
                <p>
                  {content.pillars.purpose.copy}
                </p>
              </div>

              {/* Missão */}
              <div className="ep-about-pillar-card">
                <div className="ep-about-pillar-card__icon">
                  <Target size={24} aria-hidden="true" />
                </div>
                <span className="ep-about-pillar-card__label">{content.pillars.mission.label}</span>
                <h3>{content.pillars.mission.title}</h3>
                <p>
                  {content.pillars.mission.copy}
                </p>
              </div>

              {/* Visão */}
              <div className="ep-about-pillar-card">
                <div className="ep-about-pillar-card__icon">
                  <Eye size={24} aria-hidden="true" />
                </div>
                <span className="ep-about-pillar-card__label">{content.pillars.vision.label}</span>
                <h3>{content.pillars.vision.title}</h3>
                <p>
                  {content.pillars.vision.copy}
                </p>
              </div>

              {/* Valores */}
              <div className="ep-about-pillar-card">
                <div className="ep-about-pillar-card__icon">
                  <Award size={24} aria-hidden="true" />
                </div>
                <span className="ep-about-pillar-card__label">{content.pillars.valuesLabel}</span>
                <ul className="ep-about-pillar-values-list">
                  {content.pillars.values.map((value) => (
                    <li key={value.name}><CheckCircle2 size={14} aria-hidden="true" /> <strong>{value.name}</strong> {value.copy}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            5. METODOLOGIA: Centralizada, Números na Linha Central & Menos Técnico
            ================================================================== */}
        <section className="ep-about-methodology-section" id="metodologia">
          <div className="ep-container ep-about-methodology-container">
            <div className="ep-about-methodology-header">
              <span className="ep-eyebrow">{content.methodology.eyebrow}</span>
              <h2 className="ep-title-lg">
                {content.methodology.title.lead}<em>{content.methodology.title.em}</em>
              </h2>
              <p className="ep-copy">
                {content.methodology.intro}
              </p>
            </div>

            {/* Central Illuminated Stepper Timeline */}
            <CenteredMethodologyTimeline content={content.methodology} />

            <div className="ep-about-methodology-footer">
              <button type="button" className="ep-button ep-button--primary" onClick={() => openAnalysis()}>
                {content.methodology.cta} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* ==================================================================
            6. AUTORIDADE & GRUPO EMBARCOMPANY: Split Invertido (Conteúdo Esquerda x Foto 100% Direita)
            ================================================================== */}
        <section className="ep-about-split-authority" id="autoridade">
          <div className="ep-about-split-authority__grid">
            {/* Left Column: Top 50% Editorial Content + Bottom 50% Full-Width Google Maps */}
            <div className="ep-about-split-authority__col-left">
              <div className="ep-about-split-authority__text-half">
                <div className="ep-about-split-authority__text-inner">
                  <span className="ep-eyebrow ep-eyebrow--dark">{content.authority.eyebrow}</span>

                  <h2 className="ep-title-lg ep-about-split-authority__title">
                    {content.authority.title.lead}<em>{content.authority.title.em}</em>
                  </h2>

                  <p className="ep-copy ep-about-split-authority__lead">
                    {content.authority.leadBefore}<strong>{content.authority.leadStrong}</strong>{content.authority.leadAfter}
                  </p>
                </div>
              </div>

              <div className="ep-about-split-authority__map-half">
                <iframe
                  title={content.authority.mapTitle}
                  src="https://maps.google.com/maps?q=Rua+Leonor+Bresser+Corr%C3%AAa,+33+-+Vila+Galv%C3%A3o,+Guarulhos+-+SP&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="ep-about-split-authority__map-iframe"
                />
              </div>
            </div>

            {/* Right Column: Pure Full-Bleed Photo on Right */}
            <div className="ep-about-split-authority__visual">
              <div className="ep-about-split-authority__photo-frame">
                <img
                  src="/embarpet-embarcompany-lideranca.webp"
                  alt={content.authority.photoAlt}
                  className="ep-about-split-authority__photo"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            8. CASOS REAIS: CaseDragCards
            ================================================================== */}
        <section className="ep-about-cases-section" id="historias">
          <CaseDragCards
            cases={aboutCases.map((item) => ({ ...item, ...content.cases[item.id] }))}
          />
        </section>

        <PreFooterCta onStart={() => openAnalysis()} />
      </main>

      <SiteFooter onAnalysisClick={() => openAnalysis()} />
    </div>
  );
}
