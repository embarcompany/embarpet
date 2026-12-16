import { Clock3, PawPrint, Smartphone } from "../../../design-system/embarpet-icons";
import { AnalysisButton } from "../../../components/ui/buttons";
import { useDestinationUi } from "../destination-ui";

const benefitIcons = [Clock3, Smartphone, PawPrint] as const;

export function WhatsappSupportSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { whatsapp } = ui;
  return <section className="ep-us-support"><div className="ep-container ep-us-support__grid"><figure className="ep-us-support__visual"><img src="/embarpet-whatsapp-suporte-pet.webp" alt={whatsapp.imageAlt} loading="lazy" /></figure><div className="ep-us-support__copy"><p className="ep-us-kicker">{whatsapp.kicker}</p><h2>{whatsapp.title}</h2><p>{whatsapp.body}</p><ul className="ep-us-support__benefits">{whatsapp.benefits.map(([label, detail], index) => {
    const Icon = benefitIcons[index];
    return <li key={label}><Icon size={20} aria-hidden="true" /><strong>{label}</strong><span>{detail}</span></li>;
  })}</ul><AnalysisButton className="ep-ds-button--legacy" onClick={onStartPlanning}>{ui.whatsappCta}</AnalysisButton></div></div></section>;
}
