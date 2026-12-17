/**
 * Escolha de cookies (LGPD), por categoria:
 * - analytics: Google Tag Manager e os eventos de conversão no dataLayer;
 * - ads: Meta Pixel.
 * Sem escolha, nada carrega. O loader do index.html lê a mesma chave na próxima visita.
 */
export type CookieConsent = { analytics: boolean; ads: boolean };

const STORAGE_KEY = "embarp:cookie-consent";
export const OPEN_CONSENT_EVENT = "embarp:open-cookie-consent";
export const CONSENT_SAVED_EVENT = "embarp:cookie-consent-saved";
export const ACCEPT_ALL: CookieConsent = { analytics: true, ads: true };
export const ONLY_NECESSARY: CookieConsent = { analytics: false, ads: false };

declare global {
  interface Window {
    __embarpLoadMarketing?: (choice: CookieConsent) => void;
  }
}

export function readConsent(): CookieConsent | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "granted") return ACCEPT_ALL; // valor da primeira versão do aviso
    if (raw === "denied") return ONLY_NECESSARY;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsent>;
    return { analytics: parsed.analytics === true, ads: parsed.ads === true };
  } catch {
    return null;
  }
}

export function saveConsent(choice: CookieConsent) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(choice));
  } catch {
    // storage bloqueado: a escolha vale só nesta visita
  }
  window.__embarpConsentGranted = choice.analytics;
  window.__embarpLoadMarketing?.(choice);
  window.dispatchEvent(new Event(CONSENT_SAVED_EVENT));
}

/** Reabre o aviso (link "Cookies" do rodapé). */
export function openConsentPreferences() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}
