import { useEffect, useState } from "react";
import { AdaptiveHeader } from "../../components/ui/navigation";
import { AnalysisModal, type AnalysisRouteContext } from "../../components/ui/analysis-modal";
import { HeroRouteStarter } from "../../components/ui/hero-route-starter";
import { SiteFooter } from "../../components/ui/footer";
import { contentLocale, useLocale, type ContentLocale } from "../../i18n/locale";
import { setPageMetadata } from "../../lib/seo";
import "./not-found.css";

/* Página de endereço que não existe (Igor, 22/12/2026): em vez de cair na home sem aviso, diz que a
   página não foi encontrada e oferece a busca de destino e a análise grátis. O servidor responde 404. */

const copy: Record<ContentLocale, { eyebrow: string; title: string; text: string; cta: string; home: string }> = {
  "pt-BR": { eyebrow: "Erro 404", title: "Não encontramos essa página", text: "O endereço pode ter mudado ou ter sido digitado errado. Diga para onde o seu pet vai e a gente começa por aqui", cta: "Quero minha análise grátis", home: "Ir para a página inicial" },
  en: { eyebrow: "Error 404", title: "We couldn’t find this page", text: "The address may have changed or been mistyped. Tell us where your pet is going and we’ll start from here", cta: "Get my free analysis", home: "Go to the home page" },
  es: { eyebrow: "Error 404", title: "No encontramos esta página", text: "La dirección puede haber cambiado o estar mal escrita. Dinos adónde va tu mascota y empezamos desde aquí", cta: "Quiero mi análisis gratis", home: "Ir a la página inicial" },
  ja: { eyebrow: "エラー 404", title: "このページは見つかりませんでした", text: "アドレスが変更されたか、入力に誤りがある可能性があります。ペットの行き先を入力して、ここから始めましょう", cta: "無料診断を受ける", home: "トップページへ" },
};

export default function NotFoundPage({ isLp = false }: { isLp?: boolean }) {
  const { locale, path } = useLocale();
  const c = copy[contentLocale(locale)];
  const [analysisOpen, setAnalysisOpen] = useState(false);
  const [analysisRoute, setAnalysisRoute] = useState<AnalysisRouteContext>({});

  useEffect(() => setPageMetadata({ title: `${c.title} | Embarpet`, description: c.text, canonicalPath: path("/"), robots: "noindex, follow" }), [c, path]);
  // A busca de destino (a mesma da home) avisa por evento; aqui ela abre a análise já com a rota.
  useEffect(() => {
    const open = (event: Event) => {
      const detail = (event as CustomEvent<AnalysisRouteContext>).detail ?? {};
      setAnalysisRoute({ origin: detail.origin, destination: detail.destination });
      setAnalysisOpen(true);
    };
    window.addEventListener("embarp:open-analysis", open);
    return () => window.removeEventListener("embarp:open-analysis", open);
  }, []);
  const openAnalysis = () => { setAnalysisRoute({}); setAnalysisOpen(true); };

  return <>
    <AdaptiveHeader logoSrc="/brand/embarpet_full_logo_word-white_support-cyan_tagline-cyan.svg" isLp={isLp} sections={[]} ctaLabel={c.cta} onCtaClick={openAnalysis} />
    <main className="ep-not-found-page">
      <section className="ep-not-found" aria-labelledby="not-found-title">
        <span className="ep-not-found__code">{c.eyebrow}</span>
        <h1 id="not-found-title" className="ep-title-xl">{c.title}</h1>
        <p className="ep-copy">{c.text}</p>
        {/* A busca já traz o botão "Quero minha análise grátis"; um segundo botão igual só repetia. */}
        <div className="ep-not-found__search"><HeroRouteStarter /></div>
        <div className="ep-not-found__actions">
          <a className="ep-not-found__home" href={path("/")}>{c.home}</a>
        </div>
      </section>
    </main>
    <SiteFooter onAnalysisClick={openAnalysis} />
    <AnalysisModal open={analysisOpen} onClose={() => setAnalysisOpen(false)} initialRoute={analysisRoute} analyticsSource="not_found" />
  </>;
}
