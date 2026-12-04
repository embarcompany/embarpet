import type { MouseEvent } from "react";
import { useLocale, type Locale } from "../../i18n/locale";

type FooterLink = { label: string; href: string; analysis?: boolean };
type FooterCopy = { note: string; columns: Array<{ title: string; links: FooterLink[] }>; rights: string; socials: string; nav: string };

const WHATSAPP = "https://wa.me/5511978253579";

const footerCopy: Record<"pt-BR" | "en" | "es" | "ja", FooterCopy> = {
  "pt-BR": {
    note: "Transporte internacional de pets com planejamento individual, desde 2018 em Guarulhos.",
    columns: [
      { title: "Viagem", links: [{ label: "Como funciona", href: "/#como-funciona" }, { label: "Destinos", href: "/destinos/estados-unidos" }, { label: "Modalidades", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }] },
      { title: "Embarpet", links: [{ label: "Sobre nós", href: "/sobre" }, { label: "Histórias reais", href: "/#historias" }, { label: "Perguntas frequentes", href: "/#faq" }] },
      { title: "Atendimento", links: [{ label: "Começar minha análise", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP }] },
    ],
    rights: "Todos os direitos reservados", socials: "Redes sociais da Embarpet", nav: "Rodapé",
  },
  en: {
    note: "International pet transport with individual planning, based in Guarulhos since 2018.",
    columns: [
      { title: "Travel", links: [{ label: "How it works", href: "/#como-funciona" }, { label: "Destinations", href: "/destinos/estados-unidos" }, { label: "Travel options", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }] },
      { title: "Embarpet", links: [{ label: "About us", href: "/sobre" }, { label: "Real stories", href: "/#historias" }, { label: "FAQ", href: "/#faq" }] },
      { title: "Support", links: [{ label: "Start my assessment", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP }] },
    ],
    rights: "All rights reserved", socials: "Embarpet on social media", nav: "Footer",
  },
  es: {
    note: "Transporte internacional de mascotas con planificación individual, en Guarulhos desde 2018.",
    columns: [
      { title: "Viaje", links: [{ label: "Cómo funciona", href: "/#como-funciona" }, { label: "Destinos", href: "/destinos/estados-unidos" }, { label: "Modalidades", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }] },
      { title: "Embarpet", links: [{ label: "Sobre nosotros", href: "/sobre" }, { label: "Historias reales", href: "/#historias" }, { label: "Preguntas frecuentes", href: "/#faq" }] },
      { title: "Atención", links: [{ label: "Comenzar mi análisis", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP }] },
    ],
    rights: "Todos los derechos reservados", socials: "Redes sociales de Embarpet", nav: "Pie de página",
  },
  ja: {
    note: "2018年からグアルーリョスを拠点に、一頭ごとに計画するペットの国際輸送。",
    columns: [
      { title: "旅行", links: [{ label: "ご利用の流れ", href: "/#como-funciona" }, { label: "渡航先", href: "/destinos/estados-unidos" }, { label: "輸送方法", href: "/modalidades/viagem-na-cabine" }, { label: "PetLuxo", href: "/pet-luxo" }] },
      { title: "Embarpet", links: [{ label: "会社概要", href: "/sobre" }, { label: "お客様の事例", href: "/#historias" }, { label: "よくある質問", href: "/#faq" }] },
      { title: "サポート", links: [{ label: "相談を始める", href: "/viajar", analysis: true }, { label: "WhatsApp", href: WHATSAPP }] },
    ],
    rights: "All rights reserved", socials: "Embarpet のSNS", nav: "フッター",
  },
};

const pick = (locale: Locale): FooterCopy => footerCopy[locale as keyof typeof footerCopy] ?? footerCopy.en;

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/embarpet/", iconSrc: "/icons/social/instagram-white.svg" },
  { label: "Facebook", href: "https://www.facebook.com/embarpet/", iconSrc: "/icons/social/facebook-white.svg" },
  { label: "LinkedIn", href: "https://br.linkedin.com/company/embarpet", iconSrc: "/icons/social/linkedin-white.svg" },
  { label: "YouTube", href: "https://www.youtube.com/@embarpet", iconSrc: "/icons/social/youtube-white.svg" },
  { label: "TikTok", href: "https://www.tiktok.com/@embarpet", iconSrc: "/icons/social/tiktok-white.svg" },
];

/** Rodapé único do site: marca, três colunas curtas de links e a linha legal. O conteúdo vem do idioma atual. */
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
            <img src="/logo-embarpet-dark.png" alt="Embarpet" width="160" height="40" />
            <p>{copy.note}</p>
            <div className="ep-footer-socials" aria-label={copy.socials}>
              {socials.map(({ label, href: url, iconSrc }) => <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} title={label}><img src={iconSrc} alt="" /></a>)}
            </div>
          </div>
          <nav className="ep-footer-nav" aria-label={copy.nav}>
            {copy.columns.map((column) => (
              <div key={column.title} className="ep-footer-col">
                <p>{column.title}</p>
                <ul>{column.links.map((link) => <li key={link.label}><a href={href(link)} onClick={(event) => openAnalysis(event, link)} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label}</a></li>)}</ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="ep-footer-bottom">
          <span>© {new Date().getFullYear()} Embarpet · {copy.rights}</span>
          <span className="ep-footer-credit">Criado por <a href="https://igormarin.com.br" target="_blank" rel="noopener noreferrer">Igor Marin Santos</a> · Rastreado por <a href="https://montuan.com.br" target="_blank" rel="noopener noreferrer">Fernando Montuan</a></span>
        </div>
      </div>
    </footer>
  );
}
