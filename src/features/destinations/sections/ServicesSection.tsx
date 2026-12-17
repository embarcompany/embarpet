import { AnalysisButton } from "../../../components/ui/buttons";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";
import { ServiceMockup } from "./ServiceMockups";

export function ServicesSection({
  destination,
  onStartPlanning,
}: {
  destination: DestinationLandingContent;
  onStartPlanning?: () => void;
}) {
  const ui = useDestinationUi();
  return <section className="ep-destination-services" aria-labelledby="destination-services-title"><div className="ep-container"><div className="ep-destination-services__heading"><p className="ep-us-kicker">{ui.services.kicker}</p><h2 id="destination-services-title">{destination.servicesHeading}<br className="ep-destination-services__title-break" />{ui.space}{destination.servicesHeadingHighlight}</h2><p>{destination.servicesIntro}</p></div><div className="ep-destination-services__grid">{destination.services.map(({ icon, title, copy, variant }, index) => (
    <article key={title} className={`ep-destination-services__card is-tone-${index % 3}${variant === "luxury" ? " is-luxury" : ""}`}><div className="ep-destination-services__copy"><h3>{title}</h3><p>{copy}</p></div><ServiceMockup icon={icon} countryCode={destination.countryCode} /></article>
  ))}</div>{onStartPlanning ? <div className="ep-destination-services__cta"><AnalysisButton onClick={onStartPlanning}>{ui.sectionCtas.services}</AnalysisButton></div> : null}</div></section>;
}
