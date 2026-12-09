import { CircleAlert } from "lucide-react";
import { useDestinationUi } from "../destination-ui";

export function RiskSection() {
  const { risk } = useDestinationUi();
  return <section className="ep-us-doubt"><div className="ep-container"><div className="ep-us-doubt__heading"><p className="ep-us-kicker">{risk.kicker}</p><h2>{risk.title}</h2></div><div className="ep-us-doubt__content"><figure className="ep-us-doubt__visual"><img src="/embarpet-pet-caixa-bagagem-dor.webp" alt={risk.imageAlt} loading="lazy" /></figure><div className="ep-us-doubt__questions">{risk.points.map(({ title, copy }) => <article key={title}><CircleAlert size={26} aria-hidden="true" /><p><b>{title}</b><small>{copy}</small></p></article>)}</div></div></div></section>;
}
