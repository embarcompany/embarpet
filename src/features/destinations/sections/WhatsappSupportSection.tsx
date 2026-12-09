import { MessageCircle, PawPrint, Smartphone } from "lucide-react";
import { AnalysisButton } from "../../../components/ui/buttons";
import { useDestinationUi } from "../destination-ui";

const benefitIcons = [Smartphone, MessageCircle, PawPrint] as const;

export function WhatsappSupportSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { whatsapp } = ui;
  return <section className="ep-us-support"><div className="ep-container ep-us-support__grid"><figure className="ep-us-support__visual"><img src="/embarpet-whatsapp-suporte-pet.webp" alt={whatsapp.imageAlt} loading="lazy" /></figure><div className="ep-us-support__copy"><p className="ep-us-kicker">{whatsapp.kicker}</p><h2>{whatsapp.title}</h2><p>{whatsapp.body}</p><ul>{whatsapp.benefits.map((label, index) => {
    const Icon = benefitIcons[index];
    return <li key={label}><Icon size={19} aria-hidden="true" />{label}</li>;
  })}</ul><AnalysisButton onClick={onStartPlanning}>{ui.whatsappCta}</AnalysisButton></div></div></section>;
}
