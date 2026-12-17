"use client";

import { ArrowRight, Clock3, Globe2, ShieldCheck } from "../../design-system/embarpet-icons";
import type { ReactNode } from "react";
import { countryFlagSvg } from "../../lib/country-flag";

export interface Country { code: string; name: string; }
export interface Region { id: string; label: string; countries: Country[]; }
export interface InternationalTransferLabels { sectionLabel: string; requirementsTitle: string; requirementsCopy: string; routeTitle: string; routeCopy: string; panelTitle: string; panelCopy: string; otherDestinations: string; }
const defaultLabels: InternationalTransferLabels = { sectionLabel: "Destinos internacionais", requirementsTitle: "Exigências do destino", requirementsCopy: "Documentos e prazos mudam em cada país.", routeTitle: "Análise da rota", routeCopy: "Destino, perfil do pet e operação avaliados em conjunto.", panelTitle: "Selecione o país de destino", panelCopy: "Essa escolha inicia a análise da viagem.", otherDestinations: "Outros destinos" };
interface InternationalTransferProps { subtitle?: string; title?: ReactNode; description: string; regions: Region[]; labels?: InternationalTransferLabels; onCountrySelect?: (country: Country) => void; onOtherDestination?: () => void; }

/** Explorador de destinos prioritários: escolha simples, sem aspecto de catálogo. */
export function InternationalTransfer({ subtitle, title, description, regions, labels = defaultLabels, onCountrySelect, onOtherDestination }: InternationalTransferProps) {
  const priorityOrder = ["us", "pt", "es", "it", "ar", "uy", "py"];
  const allCountries = regions.flatMap((region) => region.countries);
  const countries = priorityOrder.map((code) => allCountries.find((country) => country.code === code)).filter((country): country is Country => Boolean(country));
  return <section className="ep-home-destinations" id="destinos" aria-label={labels.sectionLabel}><div className="ep-destination-selector">
    <div className="ep-destination-selector__intro">{subtitle ? <p className="ep-eyebrow">{subtitle}</p> : null}{title ? <h2>{title}</h2> : null}<p>{description}</p><div className="ep-destination-selector__benefits"><span><i><ShieldCheck size={18} /></i><b>{labels.requirementsTitle}<small>{labels.requirementsCopy}</small></b></span><span><i><Clock3 size={18} /></i><b>{labels.routeTitle}<small>{labels.routeCopy}</small></b></span></div></div>
    <div className="ep-destination-selector__panel"><div className="ep-destination-selector__panel-title"><span><Globe2 size={22} /></span><div><b>{labels.panelTitle}</b><small>{labels.panelCopy}</small></div></div><div className="ep-destination-selector__choices">{countries.map((country) => <button type="button" key={country.code} onClick={() => onCountrySelect?.(country)}><img src={countryFlagSvg(country.code)} alt="" width="40" height="40" loading="lazy" /><span>{country.name}</span><ArrowRight size={17} /></button>)}<button type="button" className="ep-destination-selector__other" onClick={() => { if (onOtherDestination) onOtherDestination(); else document.getElementById("analise")?.scrollIntoView({ behavior:"smooth" }); }}><i><Globe2 size={20} /></i><span>{labels.otherDestinations}</span><ArrowRight size={17} /></button></div></div>
  </div></section>;
}
