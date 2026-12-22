import { useEffect, useMemo, useState } from "react";
import { X } from "../../design-system/embarpet-icons";
import { AnalysisButton } from "../../components/ui/buttons";
import { CountryFlag } from "../../components/ui/country-flag";
import type { Story } from "./stories-types";

/* Filtros das Histórias, estilo blog (Igor, 22/12/2026): botões com os países que já têm história ao
   lado do título; o funil abre todos os países e as modalidades. O filtro fica no endereço
   (?pais=US&modalidade=cabine) para mandar o link já filtrado. Sem resultado: botão da análise. */

export const QUICK_COUNTRIES = ["US", "PT", "GB", "CA", "JP"] as const;

export const MODALITIES = [
  { key: "cabine", label: "Cabine" },
  { key: "bagagem", label: "Bagagem acompanhada" },
  { key: "carga", label: "Carga" },
  { key: "suporte-emocional", label: "Suporte emocional" },
  { key: "petluxo", label: "PetLuxo" },
] as const;

const countryNames = new Intl.DisplayNames(["pt-BR"], { type: "region" });
export const countryName = (code: string) => (code === "US" ? "EUA" : countryNames.of(code) ?? code);
/** País da história: para onde foi, ou de onde veio quando voltou para o Brasil. */
export const storyCountry = (story: Story) => story.countryCode;

function FunnelIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 5h16l-6.2 7.4v5.3L10.2 20v-7.6z" /></svg>;
}

function readFilters() {
  if (typeof window === "undefined") return { country: "", modality: "" };
  const query = new URLSearchParams(window.location.search);
  return { country: (query.get("pais") ?? "").toUpperCase(), modality: query.get("modalidade") ?? "" };
}

export function useStoryFilters() {
  // Começa sem filtro (igual ao HTML pronto do servidor) e lê o endereço depois de abrir a página.
  const [filters, setFilters] = useState({ country: "", modality: "" });
  useEffect(() => { setFilters(readFilters()); }, []);
  const update = (next: { country: string; modality: string }) => {
    setFilters(next);
    const url = new URL(window.location.href);
    if (next.country) url.searchParams.set("pais", next.country); else url.searchParams.delete("pais");
    if (next.modality) url.searchParams.set("modalidade", next.modality); else url.searchParams.delete("modalidade");
    window.history.replaceState(window.history.state, "", `${url.pathname}${url.search}${url.hash}`);
  };
  return { filters, update };
}

export function StoriesFilterBar({ stories, filters, onChange }: { stories: Story[]; filters: { country: string; modality: string }; onChange: (next: { country: string; modality: string }) => void }) {
  const [open, setOpen] = useState(false);
  const allCountries = useMemo(() => [...new Set(stories.map(storyCountry))].sort((a, b) => countryName(a).localeCompare(countryName(b), "pt-BR")), [stories]);
  const active = Boolean(filters.country || filters.modality);
  const pick = (country: string) => onChange({ ...filters, country: filters.country === country ? "" : country });
  const pickModality = (modality: string) => onChange({ ...filters, modality: filters.modality === modality ? "" : modality });

  return <div className="ep-stories-filter">
    <div className="ep-stories-filter__row" role="group" aria-label="Filtrar histórias por país">
      <button type="button" className={!active ? "is-active" : undefined} aria-pressed={!active} onClick={() => onChange({ country: "", modality: "" })}>Todas</button>
      {QUICK_COUNTRIES.map((code) => <button key={code} type="button" className={filters.country === code ? "is-active" : undefined} aria-pressed={filters.country === code} onClick={() => pick(code)}><CountryFlag code={code} className="ep-story-flag" />{countryName(code)}</button>)}
      <button type="button" className={`ep-stories-filter__more${open ? " is-open" : ""}${filters.modality || (filters.country && !QUICK_COUNTRIES.includes(filters.country as typeof QUICK_COUNTRIES[number])) ? " is-active" : ""}`} aria-expanded={open} aria-controls="stories-filter-panel" onClick={() => setOpen((current) => !current)}><FunnelIcon /><span>Mais filtros</span></button>
    </div>
    {open ? <div className="ep-stories-filter__panel" id="stories-filter-panel">
      <fieldset><legend>País</legend><div>{allCountries.map((code) => <button key={code} type="button" className={filters.country === code ? "is-active" : undefined} aria-pressed={filters.country === code} onClick={() => pick(code)}><CountryFlag code={code} className="ep-story-flag" />{countryName(code)}</button>)}</div></fieldset>
      <fieldset><legend>Modalidade</legend><div>{MODALITIES.map(({ key, label }) => <button key={key} type="button" className={filters.modality === key ? "is-active" : undefined} aria-pressed={filters.modality === key} onClick={() => pickModality(key)}>{label}</button>)}</div></fieldset>
      {active ? <button type="button" className="ep-stories-filter__clear" onClick={() => onChange({ country: "", modality: "" })}><X size={14} aria-hidden="true" />Limpar filtros</button> : null}
    </div> : null}
  </div>;
}

export function StoriesEmpty({ onStart, onClear }: { onStart: () => void; onClear: () => void }) {
  return <div className="ep-stories-empty">
    <h3>Ainda não temos história publicada com esse filtro</h3>
    <p>A próxima pode ser a do seu pet. Conte a rota na análise grátis e a equipe da Embarpet chama você no WhatsApp</p>
    <div className="ep-stories-empty__actions">
      <AnalysisButton size="lg" onClick={onStart}>Quero minha análise grátis</AnalysisButton>
      <button type="button" className="ep-stories-filter__clear" onClick={onClear}>Ver todas as histórias</button>
    </div>
  </div>;
}
