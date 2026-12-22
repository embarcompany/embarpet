import { useRef, useState, useEffect, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { ArrowRight } from "./embarpet-icons";
import { Icon, type IconName } from "./icons";
import { Button, Notice, SelectField, TextField } from "./primitives";
import { trackConversionEvent } from "../lib/analytics";
import { InternalLink } from "../components/ui/buttons";
import { contentLocale, useLocale, type ContentLocale } from "../i18n/locale";

const modalityRailGoTo: Record<ContentLocale, (title: string) => string> = {
  "pt-BR": (title) => `Ir para ${title}`,
  en: (title) => `Go to ${title}`,
  es: (title) => `Ir a ${title}`,
  ja: (title) => `${title}へ移動`,
};

export type RouteData = { origin: string; destination: string; period: string };

export function RouteFieldGroup({ values, onChange, compact = false }: { values: RouteData; onChange: (next: RouteData) => void; compact?: boolean }) {
  const change = (key: keyof RouteData, value: string) => onChange({ ...values, [key]: value });
  return <div className={`ep-route-fields ${compact ? "ep-route-fields--compact" : ""}`}><div className="ep-route-pair"><span className="ep-route-line" aria-hidden="true" /><TextField label="De onde seu pet parte?" icon="location" placeholder="Ex.: São Paulo, Brasil" value={values.origin} onChange={(event) => change("origin", event.target.value)} /><TextField label="Para onde ele vai?" icon="route" placeholder="Ex.: Lisboa, Portugal" value={values.destination} onChange={(event) => change("destination", event.target.value)} /></div><SelectField label="Quando pretende viajar?" icon="calendar" value={values.period} onChange={(event) => change("period", event.target.value)}><option value="">Escolher período</option><option>Nos próximos 3 meses</option><option>Entre 3 e 6 meses</option><option>Mais de 6 meses</option><option>Ainda estou planejando</option></SelectField></div>;
}

export function DiagnosticForm({ value, onChange, onSubmit }: { value: RouteData; onChange: (next: RouteData) => void; onSubmit: (data: RouteData) => void }) {
  const submit = (event: FormEvent) => { event.preventDefault(); onSubmit(value); };
  return <form className="ep-diagnostic-form" onSubmit={submit}><div className="ep-diagnostic-meta"><b>Etapa 1 de 3 · A sua viagem</b><span>Leva menos de um minuto</span></div><div className="ep-diagnostic-layout"><RouteFieldGroup values={value} onChange={onChange} /><Button type="submit" icon="arrow">Continuar análise</Button></div><Notice>A modalidade é definida a partir da rota, do pet e das regras vigentes.</Notice></form>;
}

export function TrustStrip({ items }: { items: Array<{ icon: IconName; children: string }> }) {
  return <div className="ep-trust-strip">{items.map((item) => <span key={item.children}><Icon name={item.icon} />{item.children}</span>)}</div>;
}

export function ModalityRail({ items, onItemAction }: { items: Array<{ icon: IconName; title: string; copy: string; detailHref: string; imageSrc: string; imageAlt: string; ctaLabel: string; featured?: boolean; videoSrc?: string }>; onItemAction?: (title: string) => void }) {
  const railRef = useRef<HTMLDivElement>(null);
  const goTo = modalityRailGoTo[contentLocale(useLocale().locale)];
  const [activeIndex, setActiveIndex] = useState(0);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);
  const suppressClickRef = useRef(false);

  // Sincronizar dot ativo durante rolagem / swipe horizontal
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleScroll = () => {
      const scrollLeft = rail.scrollLeft;
      const card = rail.querySelector("article");
      const cardWidth = card ? card.offsetWidth + 16 : 320;
      const idx = Math.round(scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(items.length - 1, idx)));
    };

    rail.addEventListener("scroll", handleScroll, { passive: true });
    return () => rail.removeEventListener("scroll", handleScroll);
  }, [items.length]);

  const scrollToCard = (index: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = rail.querySelectorAll("article");
    if (cards[index]) {
      cards[index].scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "start",
      });
      setActiveIndex(index);
    }
  };

  // Arraste com mouse no desktop/trackpad
  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    isDraggingRef.current = true;
    startXRef.current = event.clientX;
    startScrollLeftRef.current = event.currentTarget.scrollLeft;
    // Sem capturar o ponteiro aqui: a captura desviava o clique para o carrossel e o botão "Avaliar modalidade" não abria a página.
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const distance = event.clientX - startXRef.current;
    if (Math.abs(distance) > 5) {
      suppressClickRef.current = true;
      // Só captura o ponteiro quando vira arraste de verdade.
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.setPointerCapture(event.pointerId);
    }
    event.currentTarget.scrollLeft = startScrollLeftRef.current - distance;
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  return (
    <div className="ep-modality-rail-wrapper">
      <div
        ref={railRef}
        className="ep-modality-rail"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={(event) => {
          if (suppressClickRef.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {items.map((item) => (
          <article key={item.title} className={item.featured ? "is-featured" : ""}>
            <div className="ep-modality-rail__media">
              {item.videoSrc ? (
                <video
                  className="ep-modality-rail__video"
                  src={item.videoSrc}
                  poster={item.imageSrc}
                  aria-label={item.imageAlt}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img src={item.imageSrc} alt={item.imageAlt} loading="lazy" decoding="async" />
              )}
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
              <div className="ep-modality-actions">
                <InternalLink
                  fullWidth
                  href={onItemAction ? "#planejar" : item.detailHref}
                  icon={ArrowRight}
                  onClick={(event) => {
                    if (onItemAction) {
                      event.preventDefault();
                      trackConversionEvent("modality_clicked", { modality: item.title, action: "start_analysis" });
                      onItemAction(item.title);
                      return;
                    }
                    trackConversionEvent("modality_clicked", { modality: item.title, action: "learn_more" });
                  }}
                >
                  {item.ctaLabel}
                </InternalLink>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="ep-modality-rail__pagination" aria-hidden="true">
        {items.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            className={`ep-modality-rail__dot ${activeIndex === idx ? "is-active" : ""}`}
            onClick={() => scrollToCard(idx)}
            aria-label={goTo(item.title)}
            tabIndex={-1}
          />
        ))}
      </div>
    </div>
  );
}

export function ProcessList({ items }: { items: Array<{ title: string; copy: string }> }) {
  return <ol className="ep-process-list">{items.map((item, index) => <li key={item.title}><b>{String(index + 1).padStart(2, "0")}</b><div><h3>{item.title}</h3><p>{item.copy}</p></div><Icon name="arrow" /></li>)}</ol>;
}

export function DestinationExplorer({ onSelect }: { onSelect: (destination: string) => void }) {
  const regions = [{ icon:"route" as IconName, title:"Estados Unidos", subtitle:"Planejamento para a rota Brasil–EUA", copy:"Uma boa viagem começa antes da passagem. Conte seu caso para uma análise individual.", countries:["Estados Unidos"] }, { icon:"world" as IconName, title:"União Europeia", subtitle:"Contextos diferentes dentro da mesma região", copy:"Comece pelos destinos mais procurados e mantenha o contexto no diagnóstico.", countries:["Portugal","Espanha","Itália","França","Alemanha"] }, { icon:"document" as IconName, title:"Mercosul", subtitle:"Planejamento regional, com atenção ao caso", copy:"A proximidade não tira a necessidade de um plano bem montado.", countries:["Argentina","Uruguai","Paraguai"] }];
  return <div className="ep-destination-explorer">{regions.map((region, index) => <details key={region.title} open={index === 0}><summary><span><Icon name={region.icon} /><span><b>{region.title}</b><small>{region.subtitle}</small></span></span><Icon name="chevron" /></summary><div className="ep-region-body"><p>{region.copy}</p><div>{region.countries.map((country) => <Button type="button" variant="secondary" key={country} onClick={() => onSelect(country)}>{country}</Button>)}</div></div></details>)}</div>;
}

export function ScrollRouteIn({ imageSrc, imageAlt, eyebrow, title }: { imageSrc: string; imageAlt: string; eyebrow: string; title: string }) {
  return <section className="ep-scroll-route"><div className="ep-scroll-route__frame"><div><p className="ep-eyebrow">{eyebrow}</p><h2 className="ep-title-lg">{title}</h2></div><img src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" /></div></section>;
}

export function SourceBlock({ title, children }: { title: string; children: ReactNode }) {
  return <aside className="ep-source-block"><Icon name="document" /><div><b>{title}</b><p>{children}</p></div></aside>;
}
