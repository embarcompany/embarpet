import { AnalysisButton, FaqAnalysisLink } from "../../../components/ui/buttons";
import { FAQItem } from "../../../components/ui/system";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";

export function FaqSection({ destination, onStartPlanning }: { destination: DestinationLandingContent; onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const faqs = [...destination.faq, ...ui.faq.general];
  return <section className="ep-us-faq" id="faq"><div className="ep-container ep-us-faq__grid"><div><p className="ep-us-kicker">{ui.faq.kicker}</p><h2>{ui.faq.title}</h2><p className="ep-us-faq__intro">{ui.faq.intro}</p><div className="ep-us-section-cta ep-us-faq__cta--desktop"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div><div className="ep-us-faq__list">{faqs.map(([question, answer]) => <FAQItem key={question} question={question} action={<FaqAnalysisLink label={ui.analysisCta} onClick={onStartPlanning} />}>{answer}</FAQItem>)}</div><div className="ep-us-section-cta ep-us-faq__cta--mobile"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div></section>;
}
