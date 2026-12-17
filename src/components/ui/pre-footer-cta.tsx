import { contentLocale, useLocale, type ContentLocale } from "../../i18n/locale";
import { homeContent } from "../../features/home/home-content";
import { AnalysisButton } from "./buttons";

// PetLuxo usa um cachorro, as outras páginas o hamster (Igor, 17/12/2026: "na petluxo tem que ser cachorro").
const spitzAlt: Record<ContentLocale, string> = {
  "pt-BR": "Spitz espiando por cima da faixa",
  en: "Spitz peeking over the band",
  es: "Spitz asomándose por encima de la franja",
  ja: "帯の上からのぞくスピッツ",
};

const imageAlt: Record<ContentLocale, string> = {
  "pt-BR": "Hamster espiando por cima da faixa",
  en: "Hamster peeking over the band",
  es: "Hámster asomándose por encima de la franja",
  ja: "帯の上からのぞくハムスター",
};

/**
 * Bloco final único, igual em todas as páginas (o da home é o modelo): painel petróleo com texto,
 * botão da análise, prova curta e o gato segurando o painel por cima.
 * Sem atalho direto para o WhatsApp: todo contato passa pela triagem (análise).
 * `tone="luxury"` veste o painel na submarca PetLuxo; `copy` troca título e texto; `ctaLabel` troca o texto do botão
 * (o PetLuxo mantém "Avaliar meu caso").
 */
export function PreFooterCta({ onStart, tone, copy, ctaLabel }: { onStart: () => void; tone?: "luxury"; copy?: { lead: string; em: string; copy: string }; ctaLabel?: string }) {
  const locale = contentLocale(useLocale().locale);
  const home = homeContent[locale];
  const f = home.finalCta;
  const title = copy ? { before: copy.lead, em: copy.em, after: "" } : { before: f.titleBefore, em: f.titleEm, after: f.titleAfter };
  return (
    <section className={`ep-home-final${tone === "luxury" ? " ep-home-final--luxury" : ""}`} aria-labelledby="final-cta-title">
      <div className="ep-container ep-home-final__panel">
        <img className="ep-home-final__pet" src={tone === "luxury" ? "/embarpet-cta-spitz.webp" : "/embarpet-cta-hamster.webp"} alt={tone === "luxury" ? spitzAlt[locale] : imageAlt[locale]} width="800" height="966" loading="lazy" decoding="async" />
        <div className="ep-home-final__copy">
          <h2 id="final-cta-title" className="ep-title-lg">{title.before}<em>{title.em}</em>{title.after}</h2>
          <p className="ep-copy">{copy ? copy.copy : f.copy}</p>
        </div>
        <div className="ep-home-final__action">
          <AnalysisButton size="lg" fullWidth onClick={onStart}>{ctaLabel ?? home.analysisCta}</AnalysisButton>
          <p className="ep-home-final__proof">{f.proof}</p>
        </div>
      </div>
    </section>
  );
}
