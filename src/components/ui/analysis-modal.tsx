"use client";

import { useEffect, useRef } from "react";
import { lockScroll } from "../../lib/scroll-lock";
import { panelStep } from "../../lib/panel";
import { X } from "../../design-system/embarpet-icons";
import { useLocale } from "../../i18n/locale";
import { DiagnosticFlow } from "./diagnostic-flow";

export type AnalysisRouteContext = {
  origin?: string;
  destination?: string;
  period?: string;
  originCode?: string;
  destinationCode?: string;
};

type AnalysisModalProps = {
  open: boolean;
  onClose: () => void;
  initialRoute?: AnalysisRouteContext;
  analyticsSource: string;
};

/** Entrada única para o diagnóstico. Cada página só informa contexto e origem do CTA. */
export function AnalysisModal({ open, onClose, initialRoute = {}, analyticsSource }: AnalysisModalProps) {
  const { text } = useLocale();
  const panelRef = useRef<HTMLElement>(null);
  // Ref: um onClose novo a cada render não pode reabrir o efeito e roubar o foco do campo.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    panelStep("form", "opened");
    // Foco entra no painel, o Tab não escapa dele e volta ao botão que abriu ao fechar.
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const panel = panelRef.current;
    panel?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { onCloseRef.current(); return; }
      if (event.key !== "Tab" || !panel) return;
      const focusable = [...panel.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([tabindex="-1"]),select,textarea,a[href],[tabindex]:not([tabindex="-1"])')].filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const unlockScroll = lockScroll();
    window.addEventListener("keydown", onKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", onKeyDown);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  if (!open) return null;

  const routeIsComplete = Boolean(initialRoute.origin && initialRoute.destination && initialRoute.period);
  const flowKey = `${analyticsSource}:${initialRoute.origin ?? ""}:${initialRoute.destination ?? ""}:${initialRoute.period ?? ""}`;

  return <div className="ep-analysis-modal" role="dialog" aria-modal="true" aria-label={text.startAnalysis}>
    {/* No celular o painel ocupa quase a tela toda: um toque na borda não deve fechar a análise. */}
    <button className="ep-analysis-modal__backdrop" type="button" onClick={() => { if (!window.matchMedia("(max-width: 700px)").matches) onClose(); }} aria-label={text.close} tabIndex={-1} />
    <section className="ep-analysis-modal__panel" ref={panelRef} tabIndex={-1}>
      <button className="ep-analysis-modal__close" type="button" onClick={onClose} aria-label={text.closeAnalysis}><X size={21} /></button>
      <div className="ep-analysis-modal__content">
        <DiagnosticFlow key={flowKey} routeFirst startAtPet={routeIsComplete} initialRoute={initialRoute} analyticsSource={analyticsSource} />
      </div>
    </section>
  </div>;
}
