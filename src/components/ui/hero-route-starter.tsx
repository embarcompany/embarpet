"use client";

import { useState, type KeyboardEvent } from "react";
import { ArrowLeftRight, MapPin, PlaneTakeoff } from "../../design-system/embarpet-icons";
import { resolveCountryCode, useCountrySuggestions } from "../../hooks/use-country-suggestions";
import { useLocale } from "../../i18n/locale";
import { CountryFlag } from "./country-flag";

type RouteStarterData = { origin: string; destination: string; originCode?: string; destinationCode?: string };

export function HeroRouteStarter() {
  const { text, locale } = useLocale();
  const [route, setRoute] = useState<RouteStarterData>({ origin: "", destination: "" });
  const [activeField, setActiveField] = useState<"origin" | "destination" | null>(null);

  const setField = (field: "origin" | "destination", value: string) => setRoute((current) => ({
    ...current,
    [field]: value,
    [field === "origin" ? "originCode" : "destinationCode"]: resolveCountryCode(value, locale),
  }));
  const chooseRouteValue = (field: "origin" | "destination", value: string, code: string) => {
    const otherField = field === "origin" ? "destination" : "origin";
    const otherCodeField = field === "origin" ? "destinationCode" : "originCode";
    const codeField = field === "origin" ? "originCode" : "destinationCode";
    setRoute((current) => {
      const next = { ...current, [field]: value, [codeField]: code };
      if (code !== "BR") return { ...next, [otherField]: "Brasil", [otherCodeField]: "BR" };
      if (next[otherCodeField] === "BR") return { ...next, [otherField]: "", [otherCodeField]: undefined };
      return next;
    });
    setActiveField(null);
  };
  const swapRoute = () => {
    setRoute((current) => ({
      ...current,
      origin: current.destination,
      destination: current.origin,
      originCode: current.destinationCode,
      destinationCode: current.originCode,
    }));
    setActiveField(null);
  };

  const start = () => {
    window.dispatchEvent(new CustomEvent("embarp:open-analysis", { detail: route }));
  };

  return (
    <form className="ep-hero-route-starter" onSubmit={(event) => { event.preventDefault(); start(); }} noValidate>
      <div className="ep-hero-route-starter__route">
        <RouteField
          label={text.origin}
          field="origin"
          value={route.origin}
          active={activeField === "origin"}
          invalid={false}
          onChange={(value) => { setField("origin", value); setActiveField("origin"); }}
          onFocus={() => setActiveField("origin")}
          onBlur={() => window.setTimeout(() => setActiveField(null), 120)}
          onResolve={(value, code) => chooseRouteValue("origin", value, code)}
          counterpartCode={route.destinationCode}
          placeholder={text.cityPlaceholder}
        />
        <span className="ep-hero-route-starter__line" aria-hidden="true" />
        <RouteField
          label={text.destination}
          field="destination"
          value={route.destination}
          active={activeField === "destination"}
          invalid={false}
          onChange={(value) => { setField("destination", value); setActiveField("destination"); }}
          onFocus={() => setActiveField("destination")}
          onBlur={() => window.setTimeout(() => setActiveField(null), 120)}
          onResolve={(value, code) => chooseRouteValue("destination", value, code)}
          counterpartCode={route.originCode}
          placeholder={text.cityPlaceholder}
        />
        {route.origin && route.destination ? (
          <button
            type="button"
            className="ep-hero-route-starter__swap"
            onClick={swapRoute}
            aria-label="Inverter origem e destino"
            title="Inverter origem e destino"
          >
            <ArrowLeftRight aria-hidden="true" />
          </button>
        ) : null}
      </div>
      <button className="ep-hero-route-starter__submit is-ready" type="submit" aria-label={text.startAnalysis}><span className="ep-hero-route-starter__label-full">{text.startAnalysis}</span><span className="ep-hero-route-starter__label-short">{shortSubmitLabel(locale)}</span><img src="/embarpet-cta-plane-top.webp" alt="" aria-hidden="true" /></button>
    </form>
  );
}

/* Rótulo curto da barra de busca no computador largo (pedido do Igor, 14/12/2026). */
// Texto curto do botão na barra de uma linha (pedido do Igor, 14/12/2026).
function shortSubmitLabel(locale: string) {
  const labels: Record<string, string> = { pt: "Análise grátis", en: "Free analysis", es: "Análisis gratis", ja: "無料診断" };
  return labels[locale.slice(0, 2)] ?? labels.pt!;
}

function shortRouteLabel(locale: string, field: "origin" | "destination") {
  const labels: Record<string, [string, string]> = { pt: ["Saindo de", "Indo para"], en: ["From", "To"], es: ["Desde", "Hacia"], ja: ["出発国", "到着国"] };
  const pair = labels[locale.slice(0, 2)] ?? labels.pt!;
  return field === "origin" ? pair[0] : pair[1];
}

function RouteField({ label, field, value, active, invalid, onChange, onFocus, onBlur, onResolve, counterpartCode, placeholder }: {
  label: string;
  field: "origin" | "destination";
  value: string;
  active: boolean;
  invalid: boolean;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onResolve: (value: string, code: string) => void;
  counterpartCode?: string;
  placeholder: string;
}) {
  const { text, locale } = useLocale();
  const suggestions = useCountrySuggestions(value, active, locale).filter((suggestion) => {
    if (!counterpartCode) return true;
    return counterpartCode === "BR" ? suggestion.code !== "BR" : suggestion.code === "BR";
  });
  const showOptions = active && value.trim().length >= 2 && suggestions.length > 0;
  const requiredMessage = field === "origin" ? text.originRequired : text.destinationRequired;
  const chooseSuggestion = (suggestion: typeof suggestions[number]) => onResolve(suggestion.name, suggestion.code);
  // Combobox: setas percorrem a lista, Enter escolhe e Esc fecha, sem tirar o foco do campo.
  const [activeIndex, setActiveIndex] = useState(-1);
  const highlighted = showOptions ? Math.min(activeIndex, suggestions.length - 1) : -1;
  const optionId = (index: number) => `hero-${field}-option-${index}`;
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (!showOptions) return;
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((current) => (Math.min(current, suggestions.length - 1) + step + suggestions.length) % suggestions.length);
    } else if (event.key === "Enter" && highlighted >= 0) {
      event.preventDefault();
      chooseSuggestion(suggestions[highlighted]);
      setActiveIndex(-1);
    } else if (event.key === "Escape" && showOptions) {
      event.preventDefault();
      setActiveIndex(-1);
      onBlur();
    }
  };

  return <label className={`ep-hero-route-starter__field${invalid ? " is-invalid" : ""}`}>
    <span className="ep-hero-route-starter__field-icon" aria-hidden="true">{field === "origin" ? <PlaneTakeoff /> : <MapPin />}</span>
    <span className="ep-hero-route-starter__field-content"><span><span className="ep-hero-route-starter__label-full">{label}</span><span className="ep-hero-route-starter__label-short" aria-hidden="true">{shortRouteLabel(locale, field)}</span></span><input data-hero-route-field={field} maxLength={70} value={value} onChange={(event) => { onChange(event.target.value); setActiveIndex(-1); }} onKeyDown={onKeyDown} onFocus={onFocus} onBlur={onBlur} placeholder={invalid ? requiredMessage : placeholder} autoComplete="off" role="combobox" aria-autocomplete="list" aria-invalid={invalid} aria-expanded={showOptions} aria-controls={`hero-${field}-options`} aria-activedescendant={highlighted >= 0 ? optionId(highlighted) : undefined} /></span>
    {showOptions ? <span className="ep-hero-route-starter__options" id={`hero-${field}-options`} role="listbox">
      {suggestions.map((suggestion, index) => <button type="button" key={suggestion.code} id={optionId(index)} role="option" tabIndex={-1} aria-selected={index === highlighted} className={index === highlighted ? "is-active" : undefined} onMouseDown={(event) => event.preventDefault()} onClick={() => chooseSuggestion(suggestion)}>
        <CountryFlag code={suggestion.code} name={suggestion.name} width={24} height={24} /><b>{suggestion.name}</b><small>{suggestion.code}</small>
      </button>)}
    </span> : null}
  </label>;
}
