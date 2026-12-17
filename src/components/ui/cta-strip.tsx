import type { ReactNode } from "react";
import type { EpIcon } from "../../design-system/embarpet-icons";
import { cn } from "../../lib/utils";
import "./cta-strip.css";

/* Faixa de chamada (pedido do Igor, 16/12/2026): quando uma seção termina com um botão,
   ele não fica solto embaixo dos cartões. Vai numa faixa de largura total com ícone de traço
   e uma frase curta à esquerda e o botão à direita. No celular empilha e o botão ocupa a largura.
   O botão entra pronto (AnalysisButton e afins), sem estilo novo. */
export function CtaStrip({ icon: Icon, text, action, tone = "light", className }: {
  icon: EpIcon;
  text: ReactNode;
  action: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return <div className={cn("ep-cta-strip", tone === "dark" && "ep-cta-strip--dark", className)}>
    <div className="ep-cta-strip__text"><span className="ep-cta-strip__icon" aria-hidden="true"><Icon /></span><span>{text}</span></div>
    <div className="ep-cta-strip__action">{action}</div>
  </div>;
}
