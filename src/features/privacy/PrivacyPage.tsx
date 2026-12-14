import { useEffect } from "react";
import { SiteFooter } from "../../components/ui/footer";
import { useLocale } from "../../i18n/locale";
import { setPageMetadata } from "../../lib/seo";
import { PRIVACY_POLICY_APPROVED, privacyPolicy } from "./privacy-policy";
import "./privacy.css";

/** Página de leitura simples. Só existe em pt-BR enquanto o texto não for aprovado e traduzido. */
export default function PrivacyPage() {
  const { path, text } = useLocale();
  useEffect(() => setPageMetadata({
    title: `${privacyPolicy.title} | Embarpet`,
    description: privacyPolicy.intro,
    canonicalPath: path("/privacidade"),
    robots: PRIVACY_POLICY_APPROVED ? "index, follow" : "noindex, nofollow",
  }), [path]);

  return <>
    <main className="ep-privacy-page">
      <header className="ep-privacy-page__header"><a href={path("/")} aria-label={text.backHome}><img src="/logo-embarpet-light.png" alt="Embarpet" /></a></header>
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
    <SiteFooter />
  </>;
}
