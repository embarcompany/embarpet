import { Route, ShieldCheck, UsersRound } from "../../../design-system/embarpet-icons";
import { AnalysisButton } from "../../../components/ui/buttons";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";

const stepIcons = [UsersRound, Route, ShieldCheck] as const;

export function MethodSection({ destination, onStartPlanning }: { destination: DestinationLandingContent; onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { method } = ui;
  return <section className="ep-us-method" id="plano"><div className="ep-container"><div className="ep-us-section-heading"><p className="ep-us-kicker">{method.kicker}</p><h2>{method.title}</h2><p>{method.body}</p></div><ol className="ep-us-steps">{method.steps.map((step, index) => {
    const Icon = stepIcons[index];
    return <li key={step.title}><span aria-hidden="true">0{index + 1}</span><Icon size={25} aria-hidden="true" /><h3>{step.title}</h3><p>{"copy" in step ? step.copy : destination.methodArrivalCopy}</p></li>;
  })}</ol><div className="ep-us-method__cta"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div></section>;
}
