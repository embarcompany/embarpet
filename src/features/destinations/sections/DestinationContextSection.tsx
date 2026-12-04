import { AnalysisButton } from "../../../components/ui/buttons";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";

export function DestinationContextSection({ destination, onStartPlanning }: { destination: DestinationLandingContent; onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { context } = destination;
  return <section className="ep-us-destination-context"><div className="ep-container"><div className="ep-us-destination-context__heading"><p className="ep-us-kicker">{ui.context.kicker}</p><h2>{context.title}{ui.space}{context.titleHighlight}</h2><p>{context.intro}{ui.space}<strong>{context.introHighlight}</strong></p></div><div className="ep-us-destination-context__grid">{context.cards.map(({ place, label, image, imageAlt, copy, route, tone }) => <article key={place} className={`ep-us-destination-context__card is-${tone}`}><div className="ep-us-destination-context__visual"><img src={image} alt={imageAlt} loading="lazy" /><span>{place}</span></div><div className="ep-us-destination-context__copy"><small>{label}</small><h3>{place}</h3><p>{copy}</p><strong>{route}</strong></div></article>)}</div><div className="ep-us-destination-context__closing"><p>{ui.context.closing}</p><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div></section>;
}
