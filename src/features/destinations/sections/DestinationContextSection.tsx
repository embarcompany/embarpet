import { Globe2, MapPin } from "../../../design-system/embarpet-icons";
import { AnalysisButton } from "../../../components/ui/buttons";
import { CtaStrip } from "../../../components/ui/cta-strip";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";

export function DestinationContextSection({ destination, onStartPlanning }: { destination: DestinationLandingContent; onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { context } = destination;
  return <section className="ep-us-destination-context"><div className="ep-container"><div className="ep-us-destination-context__heading"><p className="ep-us-kicker">{ui.context.kicker}</p><h2>{context.title}{ui.space}{context.titleHighlight}</h2><p>{context.intro}{ui.space}<strong>{context.introHighlight}</strong></p></div><div className="ep-us-destination-context__grid">{context.cards.map(({ place, label, image, imageAlt, copy, route, tone }) => <article key={place} className={`ep-us-destination-context__card is-${tone}${image ? "" : " is-no-photo"}`}><div className="ep-us-destination-context__visual">{image ? <img src={image} alt={imageAlt} loading="lazy" /> : <MapPin size={26} aria-hidden="true" />}<span>{place}</span></div><div className="ep-us-destination-context__copy"><small>{label}</small><h3>{place}</h3><p>{copy}</p><strong>{route}</strong></div></article>)}</div><CtaStrip icon={Globe2} text={ui.ctaStrips.context} action={<AnalysisButton onClick={onStartPlanning}>{ui.sectionCtas.context}</AnalysisButton>} /></div></section>;
}
