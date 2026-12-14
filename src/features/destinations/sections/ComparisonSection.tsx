import { CheckCircle2, X } from "../../../design-system/embarpet-icons";
import { useDestinationUi } from "../destination-ui";

/** No celular a tabela vira cartões com rolagem lateral manual (sem avanço automático). */
export function ComparisonSection(_props: { onStartPlanning?: () => void }) {
  const ui = useDestinationUi();
  const { comparison } = ui;

  return <section className="ep-us-comparison"><div className="ep-container"><div className="ep-us-comparison__heading"><p className="ep-us-kicker">{comparison.kicker}</p><h2>{comparison.title}</h2></div><div className="ep-us-comparison__table" role="table" aria-label={comparison.tableAria}><div className="ep-us-comparison__row ep-us-comparison__row--head" role="row"><b role="columnheader">{comparison.headNeed}</b><b role="columnheader"><span className="ep-us-comparison__alone-heading">{comparison.headAlone}</span></b><b role="columnheader">{comparison.headWithUs}</b></div>{comparison.rows.map(([need, alone, withUs]) => <div className="ep-us-comparison__row" role="row" key={need}><b role="cell">{need}</b><span role="cell" data-label={comparison.headAlone}><X size={15} aria-hidden="true" />{alone}</span><span role="cell" data-label={comparison.headWithUs}><CheckCircle2 size={15} aria-hidden="true" />{withUs}</span></div>)}</div></div></section>;
}
