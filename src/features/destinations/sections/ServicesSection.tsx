import { FileCheck2, Luggage, Plane, PlaneLanding, PlaneTakeoff, Stethoscope } from "lucide-react";
import { AnalysisButton } from "../../../components/ui/buttons";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";

const serviceIcons = {
  plane: Plane,
  document: FileCheck2,
  takeoff: PlaneTakeoff,
  landing: PlaneLanding,
  stethoscope: Stethoscope,
  box: Luggage,
};

export function ServicesSection({
  destination,
  onStartPlanning,
}: {
  destination: DestinationLandingContent;
  onStartPlanning: () => void;
}) {
  const ui = useDestinationUi();
  return <section className="ep-destination-services" aria-labelledby="destination-services-title"><div className="ep-container"><div className="ep-destination-services__heading"><p className="ep-us-kicker">{ui.services.kicker}</p><h2 id="destination-services-title">{destination.servicesHeading}<br className="ep-destination-services__title-break" />{ui.space}{destination.servicesHeadingHighlight}</h2><p>{destination.servicesIntro}</p></div><div className="ep-destination-services__grid">{destination.services.map(({ icon, title, copy, variant }) => {
    const Icon = serviceIcons[icon];
    return <article key={title} className={`ep-destination-services__card${variant === "luxury" ? " is-luxury" : ""}`}><span><Icon size={25} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{copy}</p></article>;
  })}</div><div className="ep-destination-services__cta"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div></section>;
}
