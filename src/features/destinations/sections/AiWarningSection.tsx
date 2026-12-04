import { AlertTriangle } from "lucide-react";
import { useDestinationUi } from "../destination-ui";

export function AiWarningSection() {
  const { aiWarning } = useDestinationUi();
  return <section className="ep-us-ai-warning" aria-label={aiWarning.aria}><div className="ep-container"><span className="ep-us-ai-warning__eyebrow" aria-hidden="true"><AlertTriangle size={24} /></span><h2>{aiWarning.title}</h2><p className="ep-us-ai-warning__proof">{aiWarning.proof}</p></div></section>;
}
