import { useEffect, useRef, useState } from "react";
import { CalendarCheck, ChevronRight, CircleAlert, PawPrint, Pause, Play, Route, ShieldCheck } from "../../design-system/embarpet-icons";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { PreFooterCta } from "../../components/ui/pre-footer-cta";
import { AnalysisButton } from "../../components/ui/buttons";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { setPageMetadata } from "../../lib/seo";
import { contentLocale, useLocale } from "../../i18n/locale";
import { petLuxoContent, petLuxoSeo, petLuxoUi } from "./pet-luxo-content";

const eligibilityIcons = [PawPrint, Route, CalendarCheck];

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

  const startPlanning = (placement = "hero") => {
    setAnalysisSource(`pet_luxo_${placement}`);
    setAnalysisOpen(true);
  };

  const pageNavigation = [
    { label: ui.pageNavigation.why, href: "#dor" },
    { label: ui.pageNavigation.how, href: "#processo" },
    { label: ui.pageNavigation.eligibility, href: "#elegibilidade" },
  ];

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" overlay isLp={isLp} sections={pageNavigation} ctaLabel={ui.cta} onCtaClick={() => startPlanning("header")} />
    <main className="ep-petluxo-page">
      <section className="ep-petluxo-hero" id="planejar">
        <div className="ep-container ep-petluxo-hero__grid">
          <div className="ep-petluxo-hero__content">
            <p className="ep-eyebrow">{content.hero.eyebrow}</p>
            <h1 className="ep-title-xl">{content.hero.titleLead} <em>{content.hero.titleHighlight}</em></h1>
            <p className="ep-copy">{content.hero.copy}</p>
            <AnalysisButton className="ep-ds-button--luxury" size="lg" onClick={() => startPlanning("hero")}>{ui.cta}</AnalysisButton>
            <ul className="ep-petluxo-hero__facts">{content.hero.heroFacts.map((fact) => <li key={fact}><ShieldCheck size={14} aria-hidden="true" />{fact}</li>)}</ul>
          </div>
          <div className="ep-petluxo-hero__media">
            <video ref={heroVideoRef} poster="/embarpet-pet-luxo-real.jpeg" aria-label={ui.heroVideoLabel} autoPlay loop muted playsInline preload="metadata" onPlay={handleVideoPlay} onPause={() => setVideoPaused(true)}>
              <source src="/embarpet-petluxo-preview-5s.webm" type="video/webm" />
              <source src="/embarpet-petluxo-preview-5s.mp4" type="video/mp4" />
            </video>
            <button type="button" className="ep-petluxo-hero__video-toggle" aria-label={ui.heroVideoPause} aria-pressed={videoPaused} title={ui.heroVideoPause} onClick={toggleHeroVideo}>
              {videoPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </section>

      <section className="ep-section ep-petluxo-pain" id="dor"><div className="ep-container ep-petluxo-pain__grid">
        <div><p className="ep-eyebrow">{content.pain.eyebrow}</p><h2 className="ep-title-lg">{content.pain.title}</h2><p className="ep-copy">{content.pain.copy}</p></div>
        <ul>{content.pain.points.map((point) => <li key={point}><CircleAlert aria-hidden="true" /><span>{point}</span></li>)}</ul>
      </div></section>

      <section className="ep-section ep-petluxo-process" id="processo"><div className="ep-container">
        <div className="ep-petluxo-heading"><p className="ep-eyebrow">{content.process.eyebrow}</p><h2 className="ep-title-lg">{content.process.title}</h2><p className="ep-copy">{content.process.copy}</p></div>
        <ol className="ep-petluxo-process__steps">{content.process.steps.map((step) => <li key={step.number}><span className="ep-petluxo-process__marker" aria-hidden="true">{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol>
      </div></section>

      <section className="ep-section ep-petluxo-eligibility" id="elegibilidade"><div className="ep-container ep-petluxo-eligibility__grid">
        <div><p className="ep-eyebrow">{content.eligibility.eyebrow}</p><h2 className="ep-title-lg">{content.eligibility.title}</h2><p className="ep-copy">{content.eligibility.copy}</p><AnalysisButton className="ep-ds-button--luxury" size="lg" onClick={() => startPlanning("eligibility")}>{ui.cta}</AnalysisButton></div>
        <ul>{content.eligibility.points.map((point, index) => { const PointIcon = eligibilityIcons[index]; return <li key={point}><PointIcon aria-hidden="true" /><span>{point}</span></li>; })}</ul>
      </div></section>

      <section className="ep-section ep-petluxo-authority"><div className="ep-container">
        <div className="ep-petluxo-heading"><p className="ep-eyebrow">{ui.authority.eyebrow}</p><h2 className="ep-title-lg">{ui.authority.title}</h2></div>
        <div className="ep-petluxo-authority__grid">
          <div><strong>{ui.authority.tripsValue}</strong><span>{ui.authority.tripsLabel}</span></div>
          <div><strong>{ui.authority.ratingValue}</strong><span>{ui.authority.ratingLabel}</span></div>
          <div><span className="ep-petluxo-authority__logos"><img src="/logo-ipata-white.png" alt="IPATA" /><img src="/logo-iata-white.png" alt="IATA" /></span><span>{ui.authority.membership}</span></div>
        </div>
      </div></section>

      <section className="ep-section"><div className="ep-container">
        <div className="ep-petluxo-heading"><p className="ep-eyebrow">{ui.casesSection.eyebrow}</p><h2 className="ep-title-lg">{ui.casesSection.title}</h2></div>
        <div className="ep-petluxo-cases__grid">{content.cases.map((item) => <figure key={item.image}><img src={item.image} alt={item.alt} loading="lazy" /><figcaption>{item.label}</figcaption></figure>)}</div>
      </div></section>

      <section className="ep-section ep-petluxo-faq"><div className="ep-container ep-petluxo-faq__grid">
        <div className="ep-petluxo-heading"><p className="ep-eyebrow">{ui.faqSection.eyebrow}</p><h2 className="ep-title-lg">{ui.faqSection.title}</h2></div>
        <div>{content.faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronRight aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
      </div></section>

      <PreFooterCta tone="luxury" copy={{ lead: `${ui.final.titleLead} `, em: ui.final.titleHighlight, copy: ui.final.copy }} onStart={() => startPlanning("final")} />
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={analysisRoute} analyticsSource={analysisSource} />
    <SiteFooter onAnalysisClick={() => startPlanning("footer")} />
  </>;
}
