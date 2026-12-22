import { useId, useRef, useState, type RefObject } from "react";
import { ArrowLeftRight, CalendarDays, Check, Pencil } from "../../../design-system/embarpet-icons";
import { AnalysisButton } from "../../../components/ui/buttons";
import type { DestinationLandingContent } from "../destination-content";
import { travelPeriodValues, useDestinationUi } from "../destination-ui";

type HeroPlannerSectionProps = {
  period: string;
  routeInverted: boolean;
  heroVisible: boolean;
  heroRef: RefObject<HTMLElement | null>;
  onPeriodChange: (period: string) => void;
  onToggleRoute: () => void;
  onEditDestination: () => void;
  onStartPlanning: () => void;
  destination: DestinationLandingContent;
};

export function HeroPlannerSection({
  period,
  routeInverted,
  heroVisible,
  heroRef,
  onPeriodChange,
  onToggleRoute,
  onEditDestination,
  onStartPlanning,
  destination,
}: HeroPlannerSectionProps) {
  const ui = useDestinationUi();
  const { hero } = ui;
  const [periodMissing, setPeriodMissing] = useState(false);
  const periodRowRef = useRef<HTMLDivElement>(null);
  const periodErrorId = useId();
  // Sem prazo, a análise abriria de novo na etapa da rota: pede o prazo aqui mesmo.
  const start = () => {
    if (!period) {
      setPeriodMissing(true);
      periodRowRef.current?.querySelector("button")?.focus();
      return;
    }
    onStartPlanning();
  };
  const brazil = { country: ui.brazil, flag: "/flags/br.svg", alt: ui.brazilFlagAlt };
  const abroad = { country: destination.country, flag: destination.flag, alt: ui.flagAlt(destination.countryOf) };
  const origin = routeInverted ? abroad : brazil;
  const routeDestination = routeInverted ? brazil : abroad;

  return <section ref={heroRef} className={heroVisible ? "ep-us-hero is-in-view" : "ep-us-hero"} id="planejar">
    <div className="ep-container ep-us-hero__grid">
      <div className="ep-us-hero__copy">
        <div className="ep-us-proof" aria-label={hero.proofAria}><div className="ep-us-proof__seal"><strong>{ui.shippedCount}</strong><span>{ui.shippedLabel}</span><i aria-hidden="true" /><img src="/logo-google.svg" alt="Google" /><strong>{ui.ratingValue}</strong><span>{ui.ratingLabel}</span></div></div>
        <h1>{destination.hero.titleLead}{ui.space}<em>{destination.hero.titleHighlight}</em><br />{destination.hero.titleTail ?? hero.titleTail}</h1>
        <p className="ep-us-hero__intro">{destination.hero.intro}{ui.space}<strong>{destination.hero.introHighlight}</strong></p>
      </div>
      <div className="ep-us-hero__planner-wrap">
        <img className="ep-us-planner__pet-documents" src="/embarpet-pet-documentos-formulario.webp" width="720" height="450" alt={hero.petDocumentsAlt} fetchPriority="high" decoding="async" />
        <div className="ep-us-hero__planner">
          <div className="ep-us-planner__heading"><div><h2>{hero.plannerTitle}</h2></div></div>
          <div className="ep-us-planner__route">
            <span><img src={origin.flag} alt={origin.alt} /><span><small>{hero.origin}</small><b>{origin.country}</b></span></span>
            <span><img src={routeDestination.flag} alt={routeDestination.alt} /><span><small>{hero.destination}</small><b>{routeDestination.country}</b></span><button className="ep-us-planner__route-edit" type="button" onClick={onEditDestination} aria-label={hero.editDestination} title={hero.editDestination}><Pencil size={14} aria-hidden="true" /></button></span>
            <button className="ep-us-planner__route-swap" type="button" onClick={onToggleRoute} aria-label={hero.swapRoute} title={hero.swapRoute} aria-pressed={routeInverted}><ArrowLeftRight size={16} aria-hidden="true" /></button>
          </div>
          <fieldset className={periodMissing ? "ep-us-planner__field is-invalid" : "ep-us-planner__field"} aria-describedby={periodMissing ? periodErrorId : undefined}><legend><span><CalendarDays size={16} aria-hidden="true" /></span>{hero.periodLegend}</legend><div className="ep-us-choice-row" ref={periodRowRef}>{travelPeriodValues.map((item) => <button type="button" key={item} className={period === item ? "is-selected" : ""} aria-pressed={period === item} onClick={() => { setPeriodMissing(false); onPeriodChange(item); }}>{period === item ? <Check size={14} aria-hidden="true" /> : null}{hero.periods[item]}</button>)}</div>{periodMissing ? <p className="ep-us-planner__error" id={periodErrorId} role="alert">{hero.periodRequired}</p> : null}</fieldset>
          <AnalysisButton className="ep-ds-button--legacy" size="lg" fullWidth onClick={start}>{ui.analysisCta}</AnalysisButton>
          <p className="ep-us-planner__note">{hero.plannerNote}</p>
        </div>
      </div>
    </div>
  </section>;
}
