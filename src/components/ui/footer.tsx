import { PRIVACY_POLICY_APPROVED } from "../../features/privacy/privacy-policy";
import { openConsentPreferences } from "../../lib/consent";
import type { CSSProperties, MouseEvent } from "react";
import { useLocale, type Locale } from "../../i18n/locale";

type FooterLink = { label: string; href: string; analysis?: boolean };
type FooterCopy = { note: string; links: FooterLink[]; rights: string; socials: string; nav: string };

const WHATSAPP = "https://wa.me/5511978253579";

const footerCopy: Record<"pt-BR" | "en" | "es" | "ja", FooterCopy> = {
  "pt-BR": {
    note: "Transporte internacional de pets com planejamento individual, a partir de Guarulhos.",
    links: [
      { label: "Como funciona", href: "/#como-funciona" }, { label: "Destinos", href: "/destinos/estados-unidos" }, { label: "Modalidades", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" },
      { label: "Sobre nós", href: "/sobre" }, { label: "Histórias reais", href: "/#historias" }, { label: "Perguntas frequentes", href: "/#faq" },
      { label: "Quero minha análise grátis", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP },
    ],
    rights: "Todos os direitos reservados", socials: "Redes sociais da Embarpet", nav: "Rodapé",
  },
  en: {
    note: "International pet transport with individual planning, based in Guarulhos.",
    links: [
      { label: "How it works", href: "/#como-funciona" }, { label: "Destinations", href: "/destinos/estados-unidos" }, { label: "Travel options", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" },
      { label: "About us", href: "/sobre" }, { label: "Family stories", href: "/#historias" }, { label: "FAQ", href: "/#faq" },
      { label: "Get my free assessment", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP },
    ],
    rights: "All rights reserved", socials: "Embarpet on social media", nav: "Footer",
  },
  es: {
    note: "Transporte internacional de mascotas con planificación individual, desde Guarulhos.",
    links: [
      { label: "Cómo funciona", href: "/#como-funciona" }, { label: "Destinos", href: "/destinos/estados-unidos" }, { label: "Modalidades", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" },
      { label: "Sobre nosotros", href: "/sobre" }, { label: "Historias reales", href: "/#historias" }, { label: "Preguntas frecuentes", href: "/#faq" },
      { label: "Quiero mi análisis gratis", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP },
    ],
    rights: "Todos los derechos reservados", socials: "Redes sociales de Embarpet", nav: "Pie de página",
  },
  ja: {
    note: "グアルーリョスを拠点に、一頭ごとに計画するペットの国際輸送。",
    links: [
      { label: "ご利用の流れ", href: "/#como-funciona" }, { label: "渡航先", href: "/destinos/estados-unidos" }, { label: "輸送方法", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" },
      { label: "会社概要", href: "/sobre" }, { label: "お客様の事例", href: "/#historias" }, { label: "よくある質問", href: "/#faq" },
      { label: "無料診断を受ける", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP },
    ],
    rights: "All rights reserved", socials: "Embarpet のSNS", nav: "フッター",
  },
};

const pick = (locale: Locale): FooterCopy => footerCopy[locale as keyof typeof footerCopy] ?? footerCopy.en;

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/embar.pet/", iconSrc: "/icons/social/instagram-white.svg" },
  { label: "Facebook", href: "https://www.facebook.com/embarpet/", iconSrc: "/icons/social/facebook-white.svg" },
  { label: "LinkedIn", href: "https://br.linkedin.com/company/embarpet", iconSrc: "/icons/social/linkedin-white.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@embarpet", iconSrc: "/icons/social/youtube-white.svg" },
  { label: "TikTok", href: "https://www.tiktok.com/@embarpet", iconSrc: "/icons/social/tiktok-white.svg" },
];

/** Rodapé único do site, em tema claro: marca e redes à esquerda, uma lista corrida de links e a linha legal. O conteúdo vem do idioma atual. */
export function SiteFooter({ onAnalysisClick }: { onAnalysisClick?: () => void }) {
  const { locale, path } = useLocale();
  const copy = pick(locale);
  const href = (link: FooterLink) => (link.href.startsWith("http") ? link.href : path(link.href));
  const openAnalysis = (event: MouseEvent<HTMLAnchorElement>, link: FooterLink) => {
    if (!link.analysis || !onAnalysisClick) return;
    event.preventDefault();
    onAnalysisClick();
  };

  return (
    <footer className="ep-site-footer">
      <div className="ep-container">
        <div className="ep-footer-main">
          <div className="ep-footer-brand">
            <img loading="lazy" decoding="async" src="/brand/embarpet_full_logo_original.svg" alt="Embarpet" width="150" height="38" />
            <p>{copy.note}</p>
          </div>
          <nav className="ep-footer-nav" aria-label={copy.nav}>
            <ul>{copy.links.map((link) => <li key={link.label}>{link.analysis && onAnalysisClick
              // Botão, não link: o GTM decora e reabre links clicados, o que atropelava o preventDefault.
              ? <button type="button" className="ep-footer-link-button" onClick={onAnalysisClick}>{link.label}</button>
              : <a href={href(link)} onClick={(event) => openAnalysis(event, link)} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label}</a>}</li>)}</ul>
          </nav>
          <div className="ep-footer-socials" aria-label={copy.socials}>
            {socials.map(({ label, href: url, iconSrc }) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}><span style={{ "--ep-icon": `url(${iconSrc})` } as CSSProperties} /></a>)}
          </div>
        </div>
        <div className="ep-footer-bottom">
          <span>© {new Date().getFullYear()} Embarpet · {copy.rights}{PRIVACY_POLICY_APPROVED ? <> · <a href={path("/privacidade")}>Política de privacidade</a></> : null} · <button type="button" className="ep-footer-cookies" onClick={openConsentPreferences}>Cookies</button></span>
          <span className="ep-footer-credit">Criado por <a href="https://igormarin.io" target="_blank" rel="noopener noreferrer">Igor Marin Santos</a> · Mensuração por <a href="https://montuan.com.br" target="_blank" rel="noopener noreferrer">Fernando Montuan</a></span>
        </div>
      </div>
    </footer>
  );
}
