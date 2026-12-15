import { LEAD_CONSENT_TEXT } from "../../lead-contract";
import { useLocale } from "../../i18n/locale";

const POLICY = "Política de privacidade";

/** Texto do consentimento sem a versão; com a política aprovada, o nome dela vira link. */
export function LeadConsentText() {
  const { path } = useLocale();
  const text = LEAD_CONSENT_TEXT.replace(/ v\d+$/, "");
  const at = text.indexOf(POLICY);
  if (at < 0) return <>{text}</>;
  return <>{text.slice(0, at)}<a href={path("/privacidade")} target="_blank" rel="noopener">{POLICY}</a>{text.slice(at + POLICY.length)}</>;
}
