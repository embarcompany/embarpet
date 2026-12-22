import { useCallback, useEffect, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, type EpIcon } from "../../design-system/embarpet-icons";
import { cn } from "../../lib/utils";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonTone = "primary" | "secondary" | "ghost" | "danger";

type SharedProps = {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
  size?: ButtonSize;
};

export function AnalysisButton({ children, className, fullWidth, size = "md", demoAutoPlay = false, demoDelay = 0, onPointerEnter, ...props }: SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { demoAutoPlay?: boolean; demoDelay?: number }) {
  const [flightId, setFlightId] = useState(0);
  const launchPlane = useCallback(() => {
    setFlightId((current) => current + 1);
  }, []);
  useEffect(() => {
    if (!demoAutoPlay) return;
    let interval = 0;
    const firstRun = window.setTimeout(() => {
      launchPlane();
      interval = window.setInterval(launchPlane, 6200);
    }, 850 + demoDelay);
    return () => { window.clearTimeout(firstRun); window.clearInterval(interval); };
  }, [demoAutoPlay, demoDelay, launchPlane]);
  const flying = flightId > 0;
  return <button
    className={cn("ep-ds-button ep-ds-button--analysis", `ep-ds-button--${size}`, flying && "is-flying", fullWidth && "ep-ds-button--full", className)}
    {...props}
    onPointerEnter={(event) => { launchPlane(); onPointerEnter?.(event); }}
    onFocus={(event) => { launchPlane(); props.onFocus?.(event); }}
  >
    <span>{children}</span>
    <i key={`glow-${flightId}`} className={cn("ep-ds-button__glow", flying && "is-flying")} aria-hidden="true" />
    <img key={flightId} className={cn("ep-ds-button__plane", flying && "is-flying")} src="/embarpet-cta-plane-top.webp" alt="" aria-hidden="true" onAnimationEnd={() => setFlightId(0)} />
  </button>;
}

/* Link que rola a própria página (#secao) leva seta para baixo; os que abrem outra página, seta para o lado (Igor, 22/12/2026). */
export function InternalLink({ children, className, fullWidth, size = "md", href, external = false, icon: Icon = /^#./.test(href) ? ArrowDown : ArrowRight, ...props }: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; external?: boolean; icon?: EpIcon }) {
  return <a className={cn("ep-ds-button ep-ds-button--internal", `ep-ds-button--${size}`, fullWidth && "ep-ds-button--full", className)} href={href} {...(external ? { target:"_blank", rel:"noopener noreferrer" } : {})} {...props}>
    <span>{children}</span><i className="ep-ds-button__arrow" aria-hidden="true"><Icon /></i>
  </a>;
}

export function InterfaceButton({ children, className, fullWidth, size = "md", tone = "primary", leadingIcon: LeadingIcon, trailingIcon: TrailingIcon, ...props }: SharedProps & ButtonHTMLAttributes<HTMLButtonElement> & { tone?: ButtonTone; leadingIcon?: EpIcon; trailingIcon?: EpIcon }) {
  return <button className={cn("ep-ds-button ep-ds-button--interface", `ep-ds-button--${tone}`, `ep-ds-button--${size}`, LeadingIcon && "ep-ds-button--has-leading", TrailingIcon && "ep-ds-button--has-trailing", fullWidth && "ep-ds-button--full", className)} {...props}>
    {LeadingIcon ? <LeadingIcon aria-hidden="true" /> : null}<span>{children}</span>{TrailingIcon ? <TrailingIcon aria-hidden="true" /> : null}
  </button>;
}

export function BackButton({ children = "Voltar", className, size = "md", ...props }: Omit<SharedProps, "children"> & { children?: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <InterfaceButton className={className} size={size} tone="ghost" leadingIcon={ArrowLeft} {...props}>{children}</InterfaceButton>;
}

export function CircleIconButton({ icon: Icon, label, className, size = "md", ...props }: Omit<SharedProps, "children"> & ButtonHTMLAttributes<HTMLButtonElement> & { icon: EpIcon; label: string }) {
  return <button className={cn("ep-ds-icon-button", `ep-ds-icon-button--${size}`, className)} aria-label={label} {...props}><Icon aria-hidden="true" /></button>;
}

/* Chamada discreta dentro das respostas do FAQ (pedido do Igor, 14/12/2026): texto simples,
   só uma palavra em cor de destaque. Sem seta nem ícone: botão de análise nunca leva seta (Igor, 16/12/2026). */
const faqHighlightWords = ["grátis", "gratis", "free", "無料"];
export function FaqAnalysisLink({ label, onClick }: { label: string; onClick: () => void }) {
  const word = faqHighlightWords.find((candidate) => label.includes(candidate));
  const at = word ? label.indexOf(word) : -1;
  return (
    <button type="button" className="ep-faq-link" onClick={onClick}>
      <span>
        {at < 0 ? label : <>{label.slice(0, at)}<em>{word}</em>{label.slice(at + (word?.length ?? 0))}</>}
      </span>
    </button>
  );
}
