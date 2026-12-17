import { useEffect, useState } from "react";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { SiteFooter } from "../../components/ui/footer";
import { useLocale } from "../../i18n/locale";
import { setPageMetadata } from "../../lib/seo";
import { PRIVACY_POLICY_APPROVED, privacyPolicy } from "./privacy-policy";
import "./privacy.css";

/** Página de leitura simples. Só existe em pt-BR enquanto o texto não for aprovado e traduzido. */
export default function PrivacyPage() {
  const { path } = useLocale();
  const [analysisOpen, setAnalysisOpen] = useState(false);
  useEffect(() => setPageMetadata({
    title: `${privacyPolicy.title} | Embarpet`,
    description: privacyPolicy.intro,
    canonicalPath: path("/privacidade"),
    robots: PRIVACY_POLICY_APPROVED ? "index, follow" : "noindex, nofollow",
  }), [path]);

  return <>
    {/* Mesmo cabeçalho da home (menu, idioma e botão da análise), sem atalhos de seção. */}
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={false} sections={[]} ctaLabel="Quero minha análise grátis" onCtaClick={() => setAnalysisOpen(true)} />
    <main className="ep-privacy-page">
      <article className="ep-privacy">
        {PRIVACY_POLICY_APPROVED ? null : <p className="ep-privacy__draft" role="note">Rascunho em revisão jurídica. Este texto ainda não vale como política oficial.</p>}
        <h1>{privacyPolicy.title}</h1>
        <p className="ep-privacy__updated">Atualizada em {privacyPolicy.updatedAt}</p>
        <p className="ep-privacy__intro">{privacyPolicy.intro}</p>
        {privacyPolicy.sections.map((section) => <section key={section.title}>
          <h2>{section.title}</h2>
          {section.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </article>
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={{}} analyticsSource="privacidade_header" />
    <SiteFooter onAnalysisClick={() => setAnalysisOpen(true)} />
  </>;
}
