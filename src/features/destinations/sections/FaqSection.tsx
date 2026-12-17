import { SiteFaq } from "../../../components/ui/site-faq";
import type { DestinationLandingContent } from "../destination-content";
import { useDestinationUi } from "../destination-ui";

// Mesmo FAQ da home (pedido do Igor, 16/12/2026).
export function FaqSection({ destination, onStartPlanning }: { destination: DestinationLandingContent; onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const faqs = [...destination.faq, ...ui.faq.general].map(([question, answer]) => ({ question, answer }));
  return <SiteFaq eyebrow={ui.faq.kicker} title={ui.faq.title} copy={ui.faq.intro} items={faqs} ctaLabel={ui.analysisCta} onCta={onStartPlanning} withSchema />;
}
