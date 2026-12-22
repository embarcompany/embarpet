// Memória da Maya no aparelho da pessoa (Igor, 22/12/2026).
// - A chamada (balão) aparece no máximo uma vez por dia: ignorada ou fechada, volta só no dia seguinte.
// - A conversa fica guardada por 7 dias, para continuar de onde parou em qualquer página.
// - As respostas do pop-up da análise e da Maya ficam numa ficha só, também por 7 dias.
// - Ao enviar a análise (pela Maya ou pelo formulário), conversa e ficha são apagadas na hora e fica só a
//   marca "análise enviada", também por 7 dias.
// Tudo fica só no navegador da pessoa (localStorage). A política de privacidade explica isso.

const CONVERSATION_KEY = "embarp:maya:conversa";
const SENT_KEY = "embarp:maya:enviada";
const RECORD_KEY = "embarp:ficha";
const FORM_DRAFT_KEY = "embarp:diagnostic-draft";
const NUDGE_KEY = "embarp:maya:chamada";
const KEEP_MS = 7 * 24 * 60 * 60 * 1000;

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

function today(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function readStamped<T>(key: string): { at: number; data: T } | null {
  const store = storage();
  if (!store) return null;
  try {
    const raw = store.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at?: number; data?: T };
    if (typeof parsed.at !== "number" || Date.now() - parsed.at > KEEP_MS) {
      store.removeItem(key);
      return null;
    }
    return { at: parsed.at, data: parsed.data as T };
  } catch {
    store.removeItem(key);
    return null;
  }
}

export function loadMayaConversation<T>(): T | null {
  return readStamped<T>(CONVERSATION_KEY)?.data ?? null;
}

function writeStamped<T>(key: string, data: T) {
  try {
    storage()?.setItem(key, JSON.stringify({ at: Date.now(), data }));
  } catch { /* sem espaço ou aba anônima: as respostas só não ficam guardadas */ }
}

export const saveMayaConversation = <T>(data: T) => writeStamped(CONVERSATION_KEY, data);

/** Ficha única da viagem, dividida entre o pop-up da análise e a Maya (ver travel-record.ts). */
export const loadTravelRecordData = <T>(): T | null => readStamped<T>(RECORD_KEY)?.data ?? null;
export const saveTravelRecordData = <T>(data: T) => writeStamped(RECORD_KEY, data);

/** Rascunho do pop-up da análise: a etapa exata em que a pessoa parou. */
export const loadFormDraft = <T>(): T | null => readStamped<T>(FORM_DRAFT_KEY)?.data ?? null;
export const saveFormDraft = <T>(data: T) => writeStamped(FORM_DRAFT_KEY, data);

/** "Começar de novo" e envio: apaga tudo, no pop-up e na conversa. */
export function clearTravelAnswers() {
  for (const key of [CONVERSATION_KEY, RECORD_KEY, FORM_DRAFT_KEY]) {
    try { storage()?.removeItem(key); } catch { /* nada a apagar */ }
  }
}

export function hasMayaConversation(): boolean {
  return readStamped(CONVERSATION_KEY) !== null;
}

/** Chamado logo antes de ir para a página de obrigado, pela Maya ou pelo formulário da análise. */
export function markAnalysisSent() {
  clearTravelAnswers();
  try { storage()?.setItem(SENT_KEY, JSON.stringify({ at: Date.now(), data: true })); } catch { /* sem storage */ }
}

export function analysisSentRecently(): boolean {
  return readStamped(SENT_KEY) !== null;
}

export function clearAnalysisSent() {
  try { storage()?.removeItem(SENT_KEY); } catch { /* nada a apagar */ }
}

export function mayaNudgedToday(): boolean {
  try { return storage()?.getItem(NUDGE_KEY) === today(); } catch { return false; }
}

export function markMayaNudged() {
  try { storage()?.setItem(NUDGE_KEY, today()); } catch { /* sem storage: pode chamar de novo */ }
}
