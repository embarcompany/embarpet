import { useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronRight, ClipboardCheck, Clock, FileText, ListChecks, MessageCircleQuestion, Package, Route, Settings2, ShieldCheck } from "lucide-react";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { SiteFooter } from "../../components/ui/footer";
import { AnalysisButton } from "../../components/ui/buttons";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { openWhatsAppModal } from "../../components/ui/whatsapp-float";
import { setPageMetadata } from "../../lib/seo";
import { AuthoritySection } from "../destinations/sections/AuthoritySection";
import { RiskSection } from "../destinations/sections/RiskSection";
import { GoogleReviewsSection } from "../destinations/sections/GoogleReviewsSection";
import { WhatsappSupportSection } from "../destinations/sections/WhatsappSupportSection";
import { ComparisonSection } from "../destinations/sections/ComparisonSection";
import { EmbarkationMosaicSection } from "../destinations/sections/EmbarkationMosaicSection";
import { PetLuxoSection } from "../../components/ui/pet-luxo-section";
import { FinalCtaSection } from "../destinations/sections/FinalCtaSection";
import { contentLocale, useLocale } from "../../i18n/locale";
import type { ModalityContent, ModalityPageCopy } from "./modality-content";
import { localizedModalityContent, localizedModalityStorytelling, modalityPageCopy, modalitySeo } from "./modality-i18n";

const modalityStepIcons = [Route, ShieldCheck, FileText, ClipboardCheck];
const whatCardIcons = [Settings2, Clock, ListChecks];
const decisionIcons = [Route, ShieldCheck, Package];
const reassuranceIcons = [ClipboardCheck, ShieldCheck, ListChecks, MessageCircleQuestion];

function ReassuranceTimeline({ points }: { points: string[] }) {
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
        setProgressHeight(Math.min(Math.max((currentScroll / totalDistance) * 100, 0), 100));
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
    <div className="ep-modality-reassurance__timeline" ref={containerRef}>
      <div className="ep-modality-reassurance__timeline-spine" aria-hidden="true">
        <div className="ep-modality-reassurance__timeline-bar" style={{ height: `${progressHeight}%` }} />
      </div>
      <div className="ep-modality-reassurance__timeline-steps">
        {points.map((point, index) => {
          const Icon = reassuranceIcons[index];
          const isPassed = (progressHeight / 100) * points.length >= index + 0.35;
          const isCurrent = activeStep === index;
          const isEven = index % 2 === 0;
          return (
            <div
              key={point}
              ref={(el) => { stepRefs.current[index] = el; }}
              className={`ep-modality-reassurance__timeline-item ${isEven ? "is-left" : "is-right"} ${isPassed ? "is-passed" : ""} ${isCurrent ? "is-active" : ""}`}
            >
              <div className="ep-modality-reassurance__timeline-item__center">
                <div className="ep-modality-reassurance__timeline-item__node"><span>0{index + 1}</span></div>
              </div>
              <div className="ep-modality-reassurance__timeline-item__card">
                <div className="ep-modality-reassurance__timeline-item__icon"><Icon size={17} strokeWidth={2.2} aria-hidden="true" /></div>
                <p className="ep-modality-reassurance__timeline-item__text">{point}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const decisionMapIcons = [Route, Package, ShieldCheck, ClipboardCheck];

function BagagemDecisionMap({ copy, onStartPlanning }: { copy: ModalityPageCopy["decisionMap"]; onStartPlanning: (placement: string) => void }) {
  const cards = copy.cards.map((card, index) => ({ ...card, icon: decisionMapIcons[index] }));
  return <section className="ep-section ep-modality-fit">
    <div className="ep-container ep-modality-fit__grid">
      <div className="ep-modality-fit__content">
        <p className="ep-eyebrow">{copy.eyebrow}</p>
        <h2 className="ep-title-lg">{copy.title}</h2>
        <p className="ep-copy">{copy.copy}</p>
        <AnalysisButton onClick={() => onStartPlanning("decision_map")}>{copy.cta}</AnalysisButton>
      </div>
      <div className="ep-modality-fit__cards">
        {cards.map((card) => {
          const CardIcon = card.icon;
          return <article key={card.title}>
            <CardIcon aria-hidden="true" />
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

function FaqAccordion({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return <div className="ep-modality-faq__list">
    {faqs.map((faq, index) => {
      const isOpen = index === openIndex;
      return <div key={faq.question} className={`ep-modality-faq__item${isOpen ? " is-open" : ""}`}>
        <button type="button" className="ep-modality-faq__question" aria-expanded={isOpen} aria-controls={`faq-panel-${index}`} onClick={() => setOpenIndex(isOpen ? null : index)}>
          <span>{faq.question}</span>
          <ChevronRight aria-hidden="true" />
        </button>
        <div className="ep-modality-faq__answer-wrap" id={`faq-panel-${index}`} role="region">
          <div className="ep-modality-faq__answer-inner"><p>{faq.answer}</p></div>
        </div>
      </div>;
    })}
  </div>;
}

export function ModalityPage({ modality: baseModality, isLp = false }: { modality: ModalityContent; isLp?: boolean }) {
  const { locale, path } = useLocale();
  const lang = contentLocale(locale);
  const slug = baseModality.slug;
  const modality = localizedModalityContent[lang][slug];
  const storytelling = localizedModalityStorytelling[lang][slug];
  const copy = modalityPageCopy[lang];
  const seo = modalitySeo[lang][slug];
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [analysisSource, setAnalysisSource] = useState(`modality_${modality.slug}_hero`);
  const analysisRoute: AnalysisRouteContext = {};

  const canonicalPath = path(`/modalidades/${slug}`);
  useEffect(() => setPageMetadata({ title: seo.title, description: seo.description, canonicalPath }), [seo, canonicalPath]);

  const startPlanning = (placement = "hero") => {
    setAnalysisSource(`modality_${modality.slug}_${placement}`);
    if (placement === "whatsapp") {
      openWhatsAppModal(analysisRoute);
    } else {
      setAnalysisOpen(true);
    }
  };

  const pageNavigation = [
    { label: copy.nav.authority, href: "#autoridade" },
    { label: copy.nav.process, href: "#processo" },
    { label: copy.nav.faq, href: "#faq" },
  ];

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={pageNavigation} ctaLabel={copy.analysisCta} onCtaClick={() => startPlanning("header")} />
    <main className={`ep-modality-page ep-modality-page--${modality.slug}`}>
      <section className="ep-modality-hero" id="planejar">
        <div className="ep-modality-hero__grid">
          <div className="ep-modality-hero__content-wrap">
            <div className="ep-modality-hero__content">
              <p className="ep-eyebrow">{modality.eyebrow}</p>
              <h1 className="ep-title-xl">{modality.title}{copy.titleGap}<em>{modality.titleHighlight}</em></h1>
              <p className="ep-copy">{modality.intro}</p>
              <div className="ep-modality-hero__actions">
                <AnalysisButton size="lg" onClick={() => startPlanning("hero")}>{copy.analysisCta}</AnalysisButton>
                <a href="#entenda" className="ep-button ep-button--outline">{copy.understandCta} <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <div className="ep-modality-hero__visual"><img src={modality.heroImage} alt={modality.heroAlt} /></div>
        </div>
      </section>

      <AuthoritySection onStartPlanning={() => startPlanning("authority")} />

      <section className="ep-section ep-modality-introduction" id="entenda"><div className="ep-container ep-modality-introduction__grid">
        <div className="ep-modality-introduction__content">
          <p className="ep-eyebrow">{copy.understandEyebrow}</p>
          <h2 className="ep-title-lg">{modality.whatTitle}{copy.titleGap}{modality.whatTitleHighlight}</h2>
          <ul className="ep-modality-introduction__cards">{modality.whatCards.map((card, index) => { const CardIcon = whatCardIcons[index]; return <li key={card.title}><CardIcon aria-hidden="true" /><div><h3>{card.title}</h3><p>{card.copy}</p></div></li>; })}</ul>
        </div>
        <div className="ep-modality-introduction__media"><img src={modality.whatImage} alt={modality.whatImageAlt} loading="lazy" /></div>
      </div></section>

      <RiskSection />

      <section className="ep-section ep-modality-reassurance">
        <div className="ep-container ep-modality-reassurance__heading"><p className="ep-eyebrow">{copy.reassuranceEyebrow}</p><h2 className="ep-title-lg">{storytelling.reassuranceTitle}{copy.titleGap}{storytelling.reassuranceTitleHighlight}</h2><p className="ep-copy">{storytelling.reassuranceCopy}</p></div>
        <div className="ep-container">
          <ReassuranceTimeline points={storytelling.reassurancePoints} />
        </div>
        <div className="ep-modality-reassurance__cta"><AnalysisButton onClick={() => startPlanning("reassurance")}>{copy.analysisCta}</AnalysisButton></div>
      </section>

      <section className="ep-section ep-modality-process" id="processo"><div className="ep-container">
        <div className="ep-modality-section-heading"><p className="ep-eyebrow">{copy.processEyebrow}</p><h2 className="ep-title-lg">{copy.processTitle}</h2></div>
        <ol className="ep-modality-steps">{modality.howItWorks.map((step, index) => { const StepIcon = modalityStepIcons[index]; return <li key={step.number}><div className="ep-modality-steps__icon-wrap"><span aria-hidden="true">{step.number}</span><StepIcon className="ep-modality-steps__icon" aria-hidden="true" /></div><div><h3>{step.title}</h3><p>{step.copy}</p></div></li>; })}</ol>
      </div></section>

      <section className="ep-section ep-modality-decision">
        <div className="ep-container ep-modality-decision__heading"><p className="ep-eyebrow">{copy.decisionEyebrow}</p><h2 className="ep-title-lg">{modality.decisionTitle}{copy.titleGap}{modality.decisionTitleHighlight}</h2></div>
        <div className="ep-container">
          <ul className="ep-modality-decision__points">{modality.decisionPoints.map((point, index) => { const PointIcon = decisionIcons[index]; return <li key={point.title}><PointIcon aria-hidden="true" /><h3>{point.title}</h3><p>{point.copy}</p></li>; })}</ul>
        </div>
      </section>

      {modality.slug === "bagagem-acompanhada" ? <BagagemDecisionMap copy={copy.decisionMap} onStartPlanning={startPlanning} /> : null}

      <ComparisonSection onStartPlanning={() => startPlanning("comparison")} />

      <GoogleReviewsSection onStartPlanning={() => startPlanning("google_reviews")} />
      <EmbarkationMosaicSection onStartPlanning={() => startPlanning("embarkations")} />

      <section className="ep-section ep-modality-faq" id="faq">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: modality.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
        }) }} />
        <div className="ep-container ep-modality-faq__grid">
          <div>
            <p className="ep-eyebrow">{copy.faqEyebrow(modality.label)}</p>
            <h2 className="ep-title-lg">{copy.faqTitle}</h2>
            <div className="ep-modality-faq__support">
              <MessageCircleQuestion aria-hidden="true" />
              <h3>{copy.faqSupportTitle}</h3>
              <p>{copy.faqSupportCopy(modality.label)}</p>
              <AnalysisButton onClick={() => startPlanning("whatsapp")}>{copy.whatsappCta}</AnalysisButton>
            </div>
          </div>
          <FaqAccordion faqs={modality.faqs} />
        </div>
      </section>

      <PetLuxoSection />

      <WhatsappSupportSection onStartPlanning={() => startPlanning("whatsapp")} />

      <FinalCtaSection onStartPlanning={() => startPlanning("final_cta")} />
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={analysisRoute} analyticsSource={analysisSource} />
    <SiteFooter onAnalysisClick={() => startPlanning("footer")} />
  </>;
}
