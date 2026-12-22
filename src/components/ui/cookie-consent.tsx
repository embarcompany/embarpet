import { useEffect, useId, useState } from "react";
import { PRIVACY_POLICY_APPROVED } from "../../features/privacy/privacy-policy";
import { useLocale, type Locale } from "../../i18n/locale";
import { ACCEPT_ALL, ONLY_NECESSARY, OPEN_CONSENT_EVENT, CONSENT_SAVED_EVENT, readConsent, saveConsent, type CookieConsent } from "../../lib/consent";

type Copy = {
  text: string; acceptAll: string; necessary: string; customize: string; save: string; policy: string; alwaysOn: string;
  categories: { necessary: [string, string]; analytics: [string, string]; ads: [string, string] };
};

const copy: Partial<Record<Locale, Copy>> = {
  "pt-BR": {
    text: "Usamos cookies para medir o site e nossas campanhas. Ao continuar navegando, você aceita.",
    acceptAll: "Aceitar", necessary: "Só necessários", customize: "Opções", save: "Salvar escolhas", policy: "Política de privacidade",
    alwaysOn: "Sempre ativos",
    categories: {
      necessary: ["Necessários", "Fazem o site funcionar, como lembrar esta escolha."],
      analytics: ["Medição", "Google e medição própria: mostram páginas, cliques e campanhas que trazem contatos."],
      ads: ["Anúncios", "Meta: mede os anúncios do Instagram e do Facebook."],
    },
  },
  en: {
    text: "We use cookies to measure our site and campaigns. By continuing to browse, you accept.",
    acceptAll: "Accept", necessary: "Necessary only", customize: "Options", save: "Save choices", policy: "Privacy policy",
    alwaysOn: "Always on",
    categories: {
      necessary: ["Necessary", "Keep the site working, like remembering this choice."],
      analytics: ["Measurement", "Google and our own measurement: show which pages, clicks and campaigns bring contacts."],
      ads: ["Ads", "Meta: measures Instagram and Facebook ads."],
    },
  },
  es: {
    text: "Usamos cookies para medir el sitio y nuestras campañas. Al seguir navegando, aceptas.",
    acceptAll: "Aceptar", necessary: "Solo necesarias", customize: "Opciones", save: "Guardar elección", policy: "Política de privacidad",
    alwaysOn: "Siempre activas",
    categories: {
      necessary: ["Necesarias", "Hacen funcionar el sitio, como recordar esta elección."],
      analytics: ["Medición", "Google y medición propia: muestran qué páginas, clics y campañas traen contactos."],
      ads: ["Anuncios", "Meta: mide los anuncios de Instagram y Facebook."],
    },
  },
  ja: {
    text: "広告の効果測定とサイト改善のためにCookieを使用します。閲覧を続けると同意したものとみなします。",
    acceptAll: "すべて許可", necessary: "必須のみ", customize: "カスタマイズ", save: "選択を保存", policy: "プライバシーポリシー",
    alwaysOn: "常に有効",
    categories: {
      necessary: ["必須", "この選択の記録など、サイトの動作に必要です。"],
      analytics: ["測定", "Googleと自社の測定：お問い合わせにつながったページ、クリック、広告を把握します。"],
      ads: ["広告", "Meta：InstagramとFacebookの広告効果を測定します。"],
    },
  },
};

/**
 * Aviso de cookies: cartão discreto no canto, aberto enquanto não há escolha e reaberto pelo rodapé.
 * "Aceitar todos" leva o destaque; "Só necessários" fica visível na mesma camada (orientação da ANPD).
 * Em "Personalizar" as opções começam desligadas: caixa já marcada não vale como consentimento.
 * Decide só no navegador, para o HTML pré-renderizado ser igual para todos.
 */
export function CookieConsentBanner() {
  const { locale, path } = useLocale();
  const t = copy[locale] ?? (locale.startsWith("pt") ? copy["pt-BR"] : copy.en)!;
  const [open, setOpen] = useState(false);
  const [customizing, setCustomizing] = useState(false);
  // Aviso aberto sozinho (primeira visita): continuar navegando vale como aceite. Reaberto pelo rodapé, não.
  const [autoAccept, setAutoAccept] = useState(false);
  const [draft, setDraft] = useState<CookieConsent>(ONLY_NECESSARY);
  const textId = useId();

  useEffect(() => {
    // Aviso só depois da segunda dobra (pedido do Igor, 14/12/2026). Página curta: aparece perto do fim.
    let removeScroll = () => {};
    if (readConsent() === null) {
      const check = () => {
        if (readConsent() !== null) {
          removeScroll();
          return;
        }
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const threshold = Math.min(window.innerHeight * 2, maxScroll * 0.8);
        if (window.scrollY >= threshold) {
          setAutoAccept(true);
          setOpen(true);
          removeScroll();
        }
      };
      // Só conta depois que a pessoa rola: na carga a página ainda pode estar sem o estilo e parecer curta.
      // Página que não rola (curta de verdade) mostra o aviso depois de 2 s.
      const shortPageTimer = window.setTimeout(() => {
        if (document.documentElement.scrollHeight - window.innerHeight < 40) { setAutoAccept(true); setOpen(true); }
      }, 2000);
      window.addEventListener("scroll", check, { passive: true });
      removeScroll = () => {
        window.clearTimeout(shortPageTimer);
        window.removeEventListener("scroll", check);
      };
    }
    const reopen = () => {
      setAutoAccept(false);
      setDraft(readConsent() ?? ONLY_NECESSARY);
      setCustomizing(true);
      setOpen(true);
    };
    // Escolha feita no formulário da análise: o aviso fecha sozinho.
    const onSaved = () => {
      removeScroll();
      setOpen(false);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    window.addEventListener(CONSENT_SAVED_EVENT, onSaved);
    return () => {
      removeScroll();
      window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
      window.removeEventListener(CONSENT_SAVED_EVENT, onSaved);
    };
  }, []);

  // Aceite ao continuar navegando (decisão do Igor, 17/12/2026, avisado do risco na LGPD): rolar mais uma tela
  // depois que o aviso apareceu, ou clicar num link do site, grava "aceitar todos". "Só necessários" e "Opções" seguem no aviso e no rodapé.
  useEffect(() => {
    if (!open || !autoAccept || customizing) return;
    const startY = window.scrollY;
    const accept = () => {
      saveConsent(ACCEPT_ALL);
      setOpen(false);
      setAutoAccept(false);
    };
    const onScroll = () => { if (Math.abs(window.scrollY - startY) >= window.innerHeight) accept(); };
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      if (!target || target.closest(".ep-cookie-consent")) return;
      if (target.closest("a[href], button")) accept();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
    };
  }, [open, autoAccept, customizing]);

  if (!open) return null;
  const choose = (choice: CookieConsent) => {
    saveConsent(choice);
    setOpen(false);
    setCustomizing(false);
  };

  const toggle = (key: keyof CookieConsent, [name, description]: [string, string]) => (
    <label className="ep-cookie-consent__option">
      <span><b>{name}</b><small>{description}</small></span>
      <input type="checkbox" role="switch" checked={draft[key]} onChange={(event) => setDraft((current) => ({ ...current, [key]: event.target.checked }))} />
    </label>
  );

  return <section className={`ep-cookie-consent${customizing ? " is-customizing" : ""}`} role="region" aria-labelledby={textId}>
    <p className="ep-cookie-consent__text" id={textId}>
      <span>
        {t.text}
        {PRIVACY_POLICY_APPROVED
          // pt-BR: a frase cobre a política inteira (pedido do Igor, 15/12/2026).
          ? locale === "pt-BR"
            ? <> Veja na <a href={path("/privacidade")}>{t.policy}</a> como tratamos seus dados.</>
            : <> <a href={path("/privacidade")}>{t.policy}</a></>
          : null}
      </span>
    </p>

    {customizing ? <div className="ep-cookie-consent__options">
      <div className="ep-cookie-consent__option is-locked">
        <span><b>{t.categories.necessary[0]}</b><small>{t.categories.necessary[1]}</small></span>
        <em>{t.alwaysOn}</em>
      </div>
      {toggle("analytics", t.categories.analytics)}
      {toggle("ads", t.categories.ads)}
    </div> : null}

    <div className="ep-cookie-consent__actions">
      <button type="button" className="ep-cookie-consent__accept" onClick={() => choose(ACCEPT_ALL)}>{t.acceptAll}</button>
      {customizing
        ? <button type="button" className="ep-cookie-consent__secondary" onClick={() => choose(draft)}>{t.save}</button>
        : <button type="button" className="ep-cookie-consent__secondary" onClick={() => choose(ONLY_NECESSARY)}>{t.necessary}</button>}
      {customizing ? null : <button type="button" className="ep-cookie-consent__link" onClick={() => setCustomizing(true)}>{t.customize}</button>}
    </div>
  </section>;
}
