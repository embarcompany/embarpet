import { useEffect, useState } from "react";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { AnalysisModal } from "../../components/ui/analysis-modal";
import { SiteFooter } from "../../components/ui/footer";
import { useLocale } from "../../i18n/locale";
import { setPageMetadata } from "../../lib/seo";
import { Fragment, type ReactNode } from "react";
import { PRIVACY_POLICY_APPROVED, privacyPolicy, type PolicyBlock } from "./privacy-policy";
import "./privacy.css";

/** Destaca os campos que faltam preencher ([ASSIM]) para ninguém publicar sem ver. */
function withTodos(text: string): ReactNode {
  return text.split(/(\[[^\]]+\])/g).map((part, index) => /^\[[^\]]+\]$/.test(part)
    ? <mark key={index} className="ep-privacy__todo">{part}</mark>
    : <Fragment key={index}>{part}</Fragment>);
}

function Block({ block }: { block: PolicyBlock }) {
  if (typeof block === "string") return <p>{withTodos(block)}</p>;
  if ("h" in block) return <h3>{block.h}</h3>;
  if ("list" in block) return <ul>{block.list.map((item) => <li key={item}>{withTodos(item)}</li>)}</ul>;
  return <dl className="ep-privacy__fields">{block.fields.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{withTodos(value)}</dd></div>)}</dl>;
}

/** Página de leitura simples. Só existe em pt-BR enquanto o texto não for aprovado e traduzido. */
export default function PrivacyPage({ isLp = false }: { isLp?: boolean }) {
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
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={[]} ctaLabel="Quero minha análise grátis" onCtaClick={() => setAnalysisOpen(true)} />
    <main className="ep-privacy-page">
      <article className="ep-privacy">
        {PRIVACY_POLICY_APPROVED ? null : <p className="ep-privacy__draft" role="note">Rascunho em revisão jurídica. Este texto ainda não vale como política oficial.</p>}
        <h1>{privacyPolicy.title}</h1>
        <p className="ep-privacy__updated">Vigência e última atualização: {withTodos(privacyPolicy.updatedAt)} · Versão {withTodos(privacyPolicy.version)}</p>
        <p className="ep-privacy__intro">{privacyPolicy.intro}</p>
        <nav className="ep-privacy__toc" aria-label="Sumário">
          <ol>{privacyPolicy.sections.map((section) => <li key={section.id}><a href={`#${section.id}`}>{section.title.replace(/^\d+\.\s*/, "")}</a></li>)}</ol>
        </nav>
        {privacyPolicy.sections.map((section) => <section key={section.id} id={section.id}>
          <h2>{section.title}</h2>
          {section.blocks.map((block, index) => <Block key={index} block={block} />)}
        </section>)}
      </article>
    </main>
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={{}} analyticsSource="privacidade_header" />
    <SiteFooter onAnalysisClick={() => setAnalysisOpen(true)} />
  </>;
}
