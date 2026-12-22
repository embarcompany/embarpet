import { AnalysisButton } from "../../../components/ui/buttons";
import { CalendarDays, ClipboardCheck, ShieldCheck } from "../../../design-system/embarpet-icons";

/* Página de destino genérica: países com regra mais rígida, em texto geral e sem prometer prazo
   (Igor, 22/12/2026). Mesmo desenho do bloco de risco das páginas de destino, em tom neutro. */
const points = [
  { icon: CalendarDays, title: "Exame com prazo de espera", copy: "Alguns países pedem exame de sangue da raiva e esperam semanas ou meses antes da entrada." },
  { icon: ShieldCheck, title: "Quarentena ou inspeção", copy: "Há destinos com quarentena na chegada ou inspeção obrigatória no aeroporto." },
  { icon: ClipboardCheck, title: "Autorização antes do voo", copy: "Outros exigem licença de importação emitida antes da viagem, com data marcada." },
] as const;

export function GenericRulesSection({ countryName, onStartPlanning }: { countryName?: string; onStartPlanning: () => void }) {
  return <section className="ep-generic-rules" aria-labelledby="generic-rules-title"><div className="ep-container">
    <div className="ep-generic-rules__heading">
      <p className="ep-us-kicker">Países com regra mais rígida</p>
      <h2 id="generic-rules-title">Alguns destinos pedem <em>meses de preparo</em></h2>
      <p>Japão, Austrália, Nova Zelândia e Reino Unido estão entre os países mais exigentes para a entrada de animais. Outros pedem só microchip, vacinas e documentos. A Embarpet não promete prazo antes de olhar o seu caso: a análise mostra o que {countryName ?? "o seu destino"} pede hoje e quanto tempo o seu pet precisa.</p>
    </div>
    <ul className="ep-generic-rules__list">{points.map(({ icon: Icon, title, copy }) => <li key={title}><Icon size={22} aria-hidden="true" /><b>{title}</b><small>{copy}</small></li>)}</ul>
    <div className="ep-generic-rules__cta"><AnalysisButton size="lg" onClick={onStartPlanning}>Quero minha análise grátis</AnalysisButton></div>
  </div></section>;
}
