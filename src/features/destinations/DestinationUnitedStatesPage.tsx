import { useEffect, useRef, useState } from "react";
import { SiteFooter } from "../../components/ui/footer";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { setPageMetadata } from "../../lib/seo";
import { contentLocale, useLocale } from "../../i18n/locale";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { openWhatsAppModal } from "../../components/ui/whatsapp-float";
import { AiWarningSection } from "./sections/AiWarningSection";
import { AuthoritySection } from "./sections/AuthoritySection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { DestinationContextSection } from "./sections/DestinationContextSection";
import { EmbarkationMosaicSection } from "./sections/EmbarkationMosaicSection";
import { FaqSection } from "./sections/FaqSection";
import { FinalCtaSection } from "./sections/FinalCtaSection";
import { HeroPlannerSection } from "./sections/HeroPlannerSection";
import { MethodSection } from "./sections/MethodSection";
import { GoogleReviewsSection } from "./sections/GoogleReviewsSection";
import { RiskSection } from "./sections/RiskSection";
import { WhatsappSupportSection } from "./sections/WhatsappSupportSection";
import { ServicesSection } from "./sections/ServicesSection";
import { ModalitiesSection } from "./sections/ModalitiesSection";
import { PetLuxoSection } from "../../components/ui/pet-luxo-section";
import { unitedStatesDestination, type DestinationLandingContent } from "./destination-content";
import { getLocalizedDestination } from "./destination-i18n";
import { destinationSeo } from "./destination-seo";
import { destinationUi } from "./destination-ui";

/**
 * `destination` é sempre o objeto pt-BR vindo de getDestinationLanding (App.tsx); o conteúdo exibido
 * é resolvido aqui pelo idioma da rota. Dados enviados ao funil (nomes de país, período, analytics) seguem em pt-BR.
 */
export function DestinationPage({ destination: baseDestination, isLp = false }: { destination: DestinationLandingContent; isLp?: boolean }) {
  const { locale, path } = useLocale();
  const language = contentLocale(locale);
  const destination = getLocalizedDestination(baseDestination.slug, language) ?? baseDestination;
  const ui = destinationUi[language];
  const seo = destinationSeo[language][baseDestination.slug];
  const [period, setPeriod] = useState("");
  const [routeInverted, setRouteInverted] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [analysisSource, setAnalysisSource] = useState(`destination_${baseDestination.analyticsKey}_hero`);
  const heroRef = useRef<HTMLElement>(null);

  const canonicalPath = path(`/destinos/${baseDestination.slug}`);
  useEffect(() => setPageMetadata({
    title: seo.title,
    description: seo.description,
    canonicalPath,
  }), [seo, canonicalPath]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const analysisRoute: AnalysisRouteContext = routeInverted
    ? { origin: baseDestination.country, destination: "Brasil", originCode: baseDestination.countryCode, destinationCode: "BR", period }
    : { origin: "Brasil", destination: baseDestination.country, originCode: "BR", destinationCode: baseDestination.countryCode, period };
  const source = (placement: string) => `destination_${baseDestination.analyticsKey}_${placement}`;
  const startPlanning = (placement = "hero") => {
    setAnalysisSource(source(placement));
    if (placement === "whatsapp") {
      openWhatsAppModal(analysisRoute);
    } else {
      setAnalysisOpen(true);
    }
  };

  const pageNavigation = [
    { label: ui.nav.authority, href: "#autoridade" },
    { label: ui.nav.method, href: "#plano" },
    { label: ui.nav.stories, href: "#historias" },
  ];

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={pageNavigation} ctaLabel={ui.analysisCta} onCtaClick={() => startPlanning("header")} />
    <main className="ep-destination-lp">
      <HeroPlannerSection destination={destination} period={period} routeInverted={routeInverted} heroVisible={heroVisible} heroRef={heroRef} onPeriodChange={setPeriod} onToggleRoute={() => setRouteInverted((current) => !current)} onEditDestination={() => startPlanning("route_edit")} onStartPlanning={() => startPlanning()} />
      <AuthoritySection onStartPlanning={() => startPlanning("authority")} />
      <ServicesSection destination={destination} onStartPlanning={() => startPlanning("services")} />
      <RiskSection />
      <AiWarningSection />
      <MethodSection destination={destination} onStartPlanning={() => startPlanning("method")} />
      <ModalitiesSection onStartPlanning={() => startPlanning("modalities")} />
      <GoogleReviewsSection onStartPlanning={() => startPlanning("google_reviews")} />
      <WhatsappSupportSection onStartPlanning={() => startPlanning("whatsapp")} />
      <ComparisonSection onStartPlanning={() => startPlanning("comparison")} />
      <EmbarkationMosaicSection onStartPlanning={() => startPlanning("embarkations")} />
      <PetLuxoSection />
      <DestinationContextSection destination={destination} onStartPlanning={() => startPlanning("context")} />
      <FaqSection destination={destination} onStartPlanning={() => startPlanning("faq")} />
      <FinalCtaSection onStartPlanning={() => startPlanning("final_cta")} />
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={analysisRoute} analyticsSource={analysisSource} />
    <SiteFooter onAnalysisClick={() => startPlanning("footer")} />
  </>;
}

export default function DestinationUnitedStatesPage() {
  return <DestinationPage destination={unitedStatesDestination} />;
}
