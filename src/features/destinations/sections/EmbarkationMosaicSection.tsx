import { AnalysisButton } from "../../../components/ui/buttons";
import { useDestinationUi } from "../destination-ui";

export function EmbarkationMosaicSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { mosaic } = ui;
  return <section className="ep-us-mosaic" id="historias"><div className="ep-container"><div className="ep-us-mosaic__heading"><p className="ep-us-kicker">{mosaic.kicker}</p><h2>{mosaic.title}</h2><p>{mosaic.body}</p></div><div className="ep-us-mosaic__grid" aria-label={mosaic.gridAria}><figure className="is-main"><img src="/embarpet-marquee-family-airport.webp" alt={mosaic.alts[0]} loading="lazy" /></figure><figure className="is-wide"><img src="/embarpet-marquee-cabin-dog.webp" alt={mosaic.alts[1]} loading="lazy" /></figure><figure><img src="/embarpet-marquee-window-flight.webp" alt={mosaic.alts[2]} loading="lazy" /></figure><figure><img src="/embarpet-marquee-cabin-pomeranian.webp" alt={mosaic.alts[3]} loading="lazy" /></figure><figure className="is-tall"><img src="/embarpet-marquee-welcome-family.webp" alt={mosaic.alts[4]} loading="lazy" /></figure></div><div className="ep-us-mosaic__cta"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div></section>;
}
