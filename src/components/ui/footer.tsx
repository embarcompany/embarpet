import { PRIVACY_POLICY_APPROVED } from "../../features/privacy/privacy-policy";
// No site local o link aparece mesmo antes da aprovação, para revisar a página (pedido do Igor, 15/12/2026).
import { openConsentPreferences } from "../../lib/consent";
import type { CSSProperties, MouseEvent } from "react";
import { useLocale, type Locale } from "../../i18n/locale";

type FooterLink = { label: string; href: string; analysis?: boolean };
type FooterGroup = { title: string; links: FooterLink[] };
type FooterCopy = { note: string; groups: [FooterGroup, FooterGroup]; rights: string; socials: string; nav: string; privacy: string; group: string; member: string; seals: string };

const footerCopy: Record<"pt-BR" | "en" | "es" | "ja", FooterCopy> = {
  "pt-BR": {
    note: "Transporte internacional de pets com planejamento individual, a partir de Guarulhos",
    groups: [
      { title: "Serviços", links: [{ label: "Como funciona", href: "/#como-funciona" }, { label: "Destinos", href: "/destinos" }, { label: "Modalidades", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }, { label: "Quero minha análise grátis", href: "/viajar", analysis: true }] },
      { title: "Institucional", links: [{ label: "Sobre Nós", href: "/sobre" }, { label: "Histórias", href: "/historias" }, { label: "Perguntas frequentes", href: "/#faq" }] },
    ],
    rights: "Todos os direitos reservados", socials: "Redes sociais da Embarpet", nav: "Rodapé", privacy: "Política de privacidade", group: "Uma empresa do grupo", member: "Membro", seals: "Grupo e associações",
  },
  en: {
    note: "International pet transport with individual planning, based in Guarulhos",
    groups: [
      { title: "Services", links: [{ label: "How it works", href: "/#como-funciona" }, { label: "Destinations", href: "/destinos/estados-unidos" }, { label: "Travel options", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }, { label: "Get my free assessment", href: "/viajar", analysis: true }] },
      { title: "Company", links: [{ label: "About Us", href: "/sobre" }, { label: "Family stories", href: "/#historias" }, { label: "FAQ", href: "/#faq" }] },
    ],
    rights: "All rights reserved", socials: "Embarpet on social media", nav: "Footer", privacy: "Privacy policy", group: "Part of the group", member: "Member", seals: "Group and memberships",
  },
  es: {
    note: "Transporte internacional de mascotas con planificación individual, desde Guarulhos",
    groups: [
      { title: "Servicios", links: [{ label: "Cómo funciona", href: "/#como-funciona" }, { label: "Destinos", href: "/destinos/estados-unidos" }, { label: "Modalidades", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }, { label: "Quiero mi análisis gratis", href: "/viajar", analysis: true }] },
      { title: "Institucional", links: [{ label: "Sobre Nosotros", href: "/sobre" }, { label: "Historias reales", href: "/#historias" }, { label: "Preguntas frecuentes", href: "/#faq" }] },
    ],
    rights: "Todos los derechos reservados", socials: "Redes sociales de Embarpet", nav: "Pie de página", privacy: "Política de privacidad", group: "Una empresa del grupo", member: "Miembro", seals: "Grupo y asociaciones",
  },
  ja: {
    note: "グアルーリョスを拠点に、一頭ごとに計画するペットの国際輸送",
    groups: [
      { title: "サービス", links: [{ label: "ご利用の流れ", href: "/#como-funciona" }, { label: "渡航先", href: "/destinos/estados-unidos" }, { label: "輸送方法", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }, { label: "無料診断を受ける", href: "/viajar", analysis: true }] },
      { title: "会社情報", links: [{ label: "会社概要", href: "/sobre" }, { label: "お客様の事例", href: "/#historias" }, { label: "よくある質問", href: "/#faq" }] },
    ],
    rights: "All rights reserved", socials: "Embarpet のSNS", nav: "フッター", privacy: "プライバシーポリシー", group: "グループ会社", member: "会員", seals: "グループと加盟団体",
  },
};

const pick = (locale: Locale): FooterCopy => footerCopy[locale as keyof typeof footerCopy] ?? footerCopy.en;

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/embar.pet/", iconSrc: "/icons/social/instagram-white.svg" },
  { label: "Facebook", href: "https://www.facebook.com/embar.pet", iconSrc: "/icons/social/facebook-white.svg" },
  { label: "LinkedIn", href: "https://br.linkedin.com/company/embarpet", iconSrc: "/icons/social/linkedin-white.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@embarpet", iconSrc: "/icons/social/youtube-white.svg" },
  { label: "TikTok", href: "https://www.tiktok.com/@embar.pet", iconSrc: "/icons/social/tiktok-white.svg" },
];

/** Rodapé único do site, institucional: marca e redes à esquerda; colunas Serviços e Institucional à direita; linha legal com CNPJ. Sem link direto de WhatsApp. */
export function SiteFooter({ onAnalysisClick }: { onAnalysisClick?: () => void }) {
  const { locale, path } = useLocale();
  const copy = pick(locale);
  const href = (link: FooterLink) => (link.href.startsWith("http") ? link.href : path(link.href));
  const openAnalysis = (event: MouseEvent<HTMLAnchorElement>, link: FooterLink) => {
    if (!link.analysis || !onAnalysisClick) return;
    event.preventDefault();
    onAnalysisClick();
  };

  const showPrivacy = PRIVACY_POLICY_APPROVED || import.meta.env.DEV;
  const renderLink = (link: FooterLink) => link.analysis && onAnalysisClick
    // Botão, não link: o GTM decora e reabre links clicados, o que atropelava o preventDefault.
    ? <button type="button" className="ep-footer-link-button" onClick={onAnalysisClick}>{link.label}</button>
    : <a href={href(link)} onClick={(event) => openAnalysis(event, link)}>{link.label}</a>;

  return (
    <footer className="ep-site-footer">
      <div className="ep-container">
        <div className="ep-footer-main">
          <div className="ep-footer-brand">
            <img loading="lazy" decoding="async" src="/brand/embarpet-logo-horizontal.svg" alt="Embarpet" width="150" height="38" />
            <p>{copy.note}</p>
            <div className="ep-footer-socials" aria-label={copy.socials}>
              {socials.map(({ label, href: url, iconSrc }) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}><span style={{ "--ep-icon": `url(${iconSrc})` } as CSSProperties} /></a>)}
            </div>
          </div>
          <nav className="ep-footer-nav" aria-label={copy.nav}>
            {copy.groups.map((group) => <div key={group.title} className="ep-footer-group">
              <h2 className="ep-footer-group__title">{group.title}</h2>
              <ul>
                {group.links.map((link) => <li key={link.label}>{renderLink(link)}</li>)}
              </ul>
            </div>)}
          </nav>
        </div>
        <div className="ep-footer-bottom">
          <ul className="ep-footer-seals" aria-label={copy.seals}>
            <li>
              <a className="ep-footer-seal" href="https://embarcompany.com.br" target="_blank" rel="noopener noreferrer">
                <span>{copy.group}</span>
                <img loading="lazy" decoding="async" src="/brand/embarcompany-logo.png" alt="Embarcompany" width="120" height="42" />
              </a>
            </li>
            <li className="ep-footer-seal"><span>{copy.member}</span><img loading="lazy" decoding="async" src="/brand/ipata-selo.svg" alt="IPATA" width="92" height="42" /></li>
            <li className="ep-footer-seal"><span>{copy.member}</span><img loading="lazy" decoding="async" src="/logo-iata.svg" alt="IATA" width="69" height="42" /></li>
          </ul>
          <span>© {new Date().getFullYear()} Embarpet · CNPJ 29.922.919/0001-14 · {copy.rights}{showPrivacy ? <> · <a className="ep-footer-legal-link" href={path("/privacidade")}>{copy.privacy}</a></> : null} · <button type="button" className="ep-footer-cookies" onClick={openConsentPreferences}>Cookies</button></span>
          <span className="ep-footer-credit">Criado por <a href="https://igormarin.io" target="_blank" rel="noopener noreferrer">Igor Marin Santos</a> · Mensuração por <a href="https://montuan.com.br" target="_blank" rel="noopener noreferrer">Fernando Montuan</a></span>
        </div>
      </div>
    </footer>
  );
}
