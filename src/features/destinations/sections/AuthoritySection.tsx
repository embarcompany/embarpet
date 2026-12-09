import { AnalysisButton } from "../../../components/ui/buttons";
import { useDestinationUi } from "../destination-ui";

export function AuthoritySection({ onStartPlanning }: { onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { authority } = ui;
  return <section className="ep-us-authority" id="autoridade">
    <div className="ep-container ep-us-authority__grid"><div className="ep-us-authority__copy"><p className="ep-us-kicker">{authority.kicker}</p><h2>{authority.title}</h2><p>{authority.body}</p><div className="ep-us-authority__proof"><strong>{ui.shippedCount} <span>{ui.shippedLabel}</span></strong><div className="ep-us-authority__credentials" aria-label={authority.credentialsAria}><span><img src="/logo-ipata.png" alt="IPATA" loading="lazy" decoding="async" /><small>{authority.ipataMember}</small></span><i aria-hidden="true" /><span><img src="/logo-iata.png" alt="IATA" loading="lazy" decoding="async" /><small>{authority.iataMember}</small></span></div></div><div className="ep-us-section-cta"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div><div className="ep-us-authority__bento" aria-label={authority.bentoAria}><figure><img src="/case-leandro-hassum.webp" alt={authority.bentoAlts[0]} loading="lazy" /></figure><figure><img src="/case-talles-magno.jpg" alt={authority.bentoAlts[1]} loading="lazy" /></figure><figure><img src="/embarpet-marquee-welcome-family.webp" alt={authority.bentoAlts[2]} loading="lazy" /></figure></div></div>
  </section>;
}
