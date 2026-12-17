import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Heart,
  HeartHandshake,
  Luggage,
  Plane,
  ShieldCheck,
  Stethoscope,
  Target,
} from "../../design-system/embarpet-icons";
import { EmbarkationMarquee, HomeStoriesSection } from "../../components/ui/home-showcase";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { PreFooterCta } from "../../components/ui/pre-footer-cta";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { AnalysisButton, InternalLink } from "../../components/ui/buttons";
import { CtaStrip } from "../../components/ui/cta-strip";
import { AuthorityProof } from "../../components/ui/authority-proof";
import { setPageMetadata } from "../../lib/seo";
import { useLocale } from "../../i18n/locale";
import { aboutContent, aboutContentLocale, aboutSeo, type AboutContent } from "./about-content";

const methodologySteps = [
  { number: "01", icon: Compass },
  { number: "02", icon: Clock },
  { number: "03", icon: Stethoscope },
  { number: "04", icon: Plane },
  { number: "05", icon: Luggage },
  { number: "06", icon: ShieldCheck },
  { number: "07", icon: HeartHandshake },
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
              style={{ "--ep-step-row": idx + 1 } as CSSProperties}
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

      <AdaptiveHeader overlay logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={pageNavigation} ctaLabel={content.headerCta} onCtaClick={() => openAnalysis()} />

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
              <AnalysisButton size="lg" onClick={() => openAnalysis()}>
                {content.hero.primaryCta}
              </AnalysisButton>
              <InternalLink size="lg" href="#origem">{content.hero.secondaryCta}</InternalLink>
            </div>

            <AuthorityProof className="ep-about-authority-proof" />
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
        <EmbarkationMarquee />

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

            <CtaStrip
              className="ep-about-methodology-footer"
              icon={HeartHandshake}
              text={content.methodology.strip}
              action={<AnalysisButton size="lg" onClick={() => openAnalysis()}>{content.methodology.cta}</AnalysisButton>}
            />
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
            8. CASOS REAIS: a mesma seção de histórias da home
            ================================================================== */}
        <HomeStoriesSection />

        <PreFooterCta onStart={() => openAnalysis()} />
      </main>

      <SiteFooter onAnalysisClick={() => openAnalysis()} />
    </div>
  );
}
