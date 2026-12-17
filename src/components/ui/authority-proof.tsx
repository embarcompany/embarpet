import { contentLocale, useLocale } from "../../i18n/locale";
import { homeContent } from "../../features/home/home-content";

/** Faixa de autoridade da home (+2.000 embarques, IPATA, IATA). Um componente só, usado na home e no Sobre,
    para os dois ficarem sempre iguais (pedido do Igor, 16/12/2026). Estilos em home.css, carregado no site todo. */
export function AuthorityProof({ className }: { className?: string }) {
  const { locale } = useLocale();
  const a = homeContent[contentLocale(locale)].authority;
  return <div className={`ep-home-authority__proof${className ? ` ${className}` : ""}`}>
    <div><strong>{a.trips.value}</strong><span>{a.trips.lineOne}<br />{a.trips.lineTwo}</span></div>
    <div><img loading="lazy" decoding="async" src="/logo-ipata.png" alt="IPATA" /><span>{a.ipataMember}</span></div>
    <div><img loading="lazy" decoding="async" src="/logo-iata.png" alt="IATA" /><span>{a.iataMember}</span></div>
  </div>;
}
