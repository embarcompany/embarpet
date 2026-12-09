import { useEffect, useState } from "react";
import { PRIVACY_POLICY_APPROVED } from "../../features/privacy/privacy-policy";
import { useLocale, type Locale } from "../../i18n/locale";
import { OPEN_CONSENT_EVENT, readConsent, saveConsent } from "../../lib/consent";

const copy: Partial<Record<Locale, { text: string; accept: string; decline: string; policy: string; label: string }>> = {
  "pt-BR": { label: "Aviso de cookies", text: "Usamos cookies do Google e da Meta para medir nossas campanhas. Você escolhe se aceita.", accept: "Aceitar", decline: "Recusar", policy: "Como usamos seus dados" },
  en: { label: "Cookie notice", text: "We use Google and Meta cookies to measure our campaigns. It is your choice.", accept: "Accept", decline: "Decline", policy: "How we use your data" },
  es: { label: "Aviso de cookies", text: "Usamos cookies de Google y Meta para medir nuestras campañas. Tú decides si aceptas.", accept: "Aceptar", decline: "Rechazar", policy: "Cómo usamos tus datos" },
  ja: { label: "Cookieに関するお知らせ", text: "広告の効果測定のため、GoogleとMetaのCookieを使用します。同意するかはお選びいただけます。", accept: "同意する", decline: "同意しない", policy: "データの取り扱い" },
};

/**
 * Aviso de cookies: aparece enquanto não há escolha salva e pode ser reaberto pelo rodapé.
 * Só decide no navegador (depois de montar), para o HTML pré-renderizado ficar igual para todos.
 */
export function CookieConsentBanner() {
  const { locale, path } = useLocale();
  const t = copy[locale] ?? (locale.startsWith("pt") ? copy["pt-BR"] : copy.en)!;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(readConsent() === null);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!open) return null;
  const choose = (choice: "granted" | "denied") => {
    saveConsent(choice);
    setOpen(false);
  };

  return <section className="ep-cookie-consent" role="region" aria-label={t.label}>
    <p>
      {t.text}
      {PRIVACY_POLICY_APPROVED ? <> <a href={path("/privacidade")}>{t.policy}</a></> : null}
    </p>
    <div className="ep-cookie-consent__actions">
      <button type="button" className="ep-cookie-consent__decline" onClick={() => choose("denied")}>{t.decline}</button>
      <button type="button" className="ep-cookie-consent__accept" onClick={() => choose("granted")}>{t.accept}</button>
    </div>
  </section>;
}
