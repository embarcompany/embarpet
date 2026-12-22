import { useEffect, useRef, useState } from "react";
import { SiteFooter } from "../../components/ui/footer";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { setPageMetadata } from "../../lib/seo";
import { useLocale } from "../../i18n/locale";
import type { DestinationCountry } from "../../data/destination-countries";
import { AuthoritySection } from "./sections/AuthoritySection";
import { FaqSection } from "./sections/FaqSection";
import { FinalCtaSection } from "./sections/FinalCtaSection";
import { GenericRulesSection } from "./sections/GenericRulesSection";
import { GoogleReviewsSection } from "./sections/GoogleReviewsSection";
import { HeroPlannerSection } from "./sections/HeroPlannerSection";
import { MethodSection } from "./sections/MethodSection";
import { RiskSection } from "./sections/RiskSection";
import { ServicesSection } from "./sections/ServicesSection";
import { DestinationStoriesSection } from "../stories/DestinationStoriesSection";
import { destinationUi } from "./destination-ui";
import { genericDestinationContent, toCountry } from "./generic-destination";

/* Página de destino genérica, a "LPzona" (Igor, 22/12/2026): /destinos para qualquer país e
   /destinos/<país> com o país do endereço. Só /destinos entra no Google; as versões por país
   servem aos anúncios e apontam para ela (noindex + canonical). Só em português por enquanto. */
export default function GenericDestinationPage({ country, isLp = false }: { country?: DestinationCountry; isLp?: boolean }) {
  const { path } = useLocale();
  const ui = destinationUi["pt-BR"];
  const destination = genericDestinationContent(country);
  const [period, setPeriod] = useState("");
  const [routeInverted, setRouteInverted] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [analysisSource, setAnalysisSource] = useState(`destination_${destination.analyticsKey}_hero`);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => setPageMetadata({
    title: country ? `Levar pet ${toCountry(country)} | Embarpet` : "Transporte internacional de pets para qualquer país | Embarpet",
    description: country
      ? `Vai levar seu pet ${toCountry(country)}? Saiba o que o país pede antes de gastar: a análise grátis da Embarpet olha a rota, o pet e a data.`
      : "Vai levar seu pet para outro país? Saiba o que o destino pede antes de gastar: a análise grátis da Embarpet olha a rota, o pet e a data.",
    canonicalPath: path("/destinos"),
    robots: country ? "noindex, follow" : "index, follow",
  }), [country, path]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const abroad = country ? { name: country.name, code: country.code } : { name: "", code: undefined };
  const analysisRoute: AnalysisRouteContext = routeInverted
    ? { origin: abroad.name, destination: "Brasil", originCode: abroad.code, destinationCode: "BR", period }
    : { origin: "Brasil", destination: abroad.name, originCode: "BR", destinationCode: abroad.code, period };
  const startPlanning = (placement = "hero") => {
    setAnalysisSource(`destination_${destination.analyticsKey}_${placement}`);
    setAnalysisOpen(true);
  };

  const pageNavigation = [
    { label: ui.nav.authority, href: "#autoridade" },
    { label: ui.nav.method, href: "#plano" },
    { label: ui.nav.stories, href: "#historias" },
  ];

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={pageNavigation} ctaLabel={ui.analysisCta} onCtaClick={() => startPlanning("header")} />
    <main className="ep-destination-lp ep-destination-lp--generic">
      <HeroPlannerSection destination={destination} period={period} routeInverted={routeInverted} heroVisible={heroVisible} heroRef={heroRef} onPeriodChange={setPeriod} onToggleRoute={() => setRouteInverted((current) => !current)} onEditDestination={() => startPlanning("route_edit")} onStartPlanning={() => startPlanning()} />
      <AuthoritySection />
      <RiskSection />
      <MethodSection destination={destination} onStartPlanning={() => startPlanning("method")} />
      <ServicesSection destination={destination} onStartPlanning={() => startPlanning("services")} />
      <GenericRulesSection countryName={country ? `${country.article ? `${country.article} ` : ""}${country.name}` : undefined} onStartPlanning={() => startPlanning("rules")} />
      <DestinationStoriesSection destinationSlug={destination.slug} anyRoute />
      <GoogleReviewsSection />
      <FaqSection destination={destination} onStartPlanning={() => startPlanning("faq")} />
      <FinalCtaSection onStartPlanning={() => startPlanning("final")} />
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={analysisRoute} analyticsSource={analysisSource} />
    <SiteFooter onAnalysisClick={() => startPlanning("footer")} />
  </>;
}
