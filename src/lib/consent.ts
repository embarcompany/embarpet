/**
 * Escolha de cookies (LGPD). Sem aceite, Google Tag Manager e Meta Pixel não carregam e os
 * eventos de conversão não vão para o dataLayer. Com aceite, o loader do index.html carrega os
 * dois e trackConversionEvent passa a enviar.
 */
export type CookieConsent = "granted" | "denied";

const STORAGE_KEY = "embarp:cookie-consent";
export const OPEN_CONSENT_EVENT = "embarp:open-cookie-consent";

declare global {
  interface Window {
    __embarpLoadMarketing?: () => void;
  }
}

export function readConsent(): CookieConsent | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: CookieConsent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // storage bloqueado: a escolha vale só nesta visita
  }
  window.__embarpConsentGranted = choice === "granted";
  if (choice === "granted") window.__embarpLoadMarketing?.();
}

/** Reabre o aviso (link "Cookies" do rodapé). */
export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
