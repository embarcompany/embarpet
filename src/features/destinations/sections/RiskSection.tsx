import { CircleAlert, MessageSquareWarning } from "../../../design-system/embarpet-icons";
import { useDestinationUi } from "../destination-ui";

/** `withAiNote` junta o aviso sobre informação isolada de IA ao bloco de risco (página de destino). */
export function RiskSection({ withAiNote = false }: { withAiNote?: boolean } = {}) {
  const { risk, aiWarning } = useDestinationUi();
  return <section className="ep-us-doubt"><div className="ep-container"><div className="ep-us-doubt__heading"><p className="ep-us-kicker">{risk.kicker}</p><h2>{risk.title}</h2></div><div className="ep-us-doubt__content"><figure className="ep-us-doubt__visual"><img src="/embarpet-pet-caixa-bagagem-dor.webp" alt={risk.imageAlt} loading="lazy" /></figure><div className="ep-us-doubt__questions">{risk.points.map(({ title, copy }) => <article key={title}><CircleAlert size={26} aria-hidden="true" /><p><b>{title}</b><small>{copy}</small></p></article>)}</div></div>{withAiNote ? <aside className="ep-us-doubt__ai-note" aria-label={aiWarning.aria}><MessageSquareWarning size={22} aria-hidden="true" /><p><b>{aiWarning.title}</b> {aiWarning.copy}</p></aside> : null}</div></section>;
}
