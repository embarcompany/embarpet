import type { ContentLocale } from "../../i18n/locale";
import { modalityContent, modalityPageCopyPtBr, modalityStorytelling, type ModalityContent, type ModalityPageCopy, type ModalitySlug, type ModalityStorytelling } from "./modality-content";
import { modalityContentEn, modalityPageCopyEn, modalityStorytellingEn } from "./modality-content.en";
import { modalityContentEs, modalityPageCopyEs, modalityStorytellingEs } from "./modality-content.es";
import { modalityContentJa, modalityPageCopyJa, modalityStorytellingJa } from "./modality-content.ja";

/** Conteúdo editorial de cada modalidade, por idioma de conteúdo. */
export const localizedModalityContent: Record<ContentLocale, Record<ModalitySlug, ModalityContent>> = {
  "pt-BR": modalityContent,
  en: modalityContentEn,
  es: modalityContentEs,
  ja: modalityContentJa,
};

export const localizedModalityStorytelling: Record<ContentLocale, Record<ModalitySlug, ModalityStorytelling>> = {
  "pt-BR": modalityStorytelling,
  en: modalityStorytellingEn,
  es: modalityStorytellingEs,
  ja: modalityStorytellingJa,
};

export const modalityPageCopy: Record<ContentLocale, ModalityPageCopy> = {
  "pt-BR": modalityPageCopyPtBr,
  en: modalityPageCopyEn,
  es: modalityPageCopyEs,
  ja: modalityPageCopyJa,
};

type ModalitySeo = { title: string; description: string };

const seoBySlug = (content: Record<ModalitySlug, ModalityContent>): Record<ModalitySlug, ModalitySeo> => ({
  "viagem-na-cabine": content["viagem-na-cabine"].seo,
  "bagagem-acompanhada": content["bagagem-acompanhada"].seo,
  "compartimento-de-cargas": content["compartimento-de-cargas"].seo,
  "suporte-emocional": content["suporte-emocional"].seo,
});

/** Título e descrição de cada página de modalidade por idioma (pt-BR igual ao prerender). */
export const modalitySeo: Record<ContentLocale, Record<ModalitySlug, ModalitySeo>> = {
  "pt-BR": seoBySlug(modalityContent),
  en: seoBySlug(modalityContentEn),
  es: seoBySlug(modalityContentEs),
  ja: seoBySlug(modalityContentJa),
};
