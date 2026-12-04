import { useEffect, useRef } from "react";
import { CheckCircle2, X } from "lucide-react";
import { AnalysisButton } from "../../../components/ui/buttons";
import { useDestinationUi } from "../destination-ui";

export function ComparisonSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { comparison } = ui;
  const tableRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const table = tableRef.current;
    if (!table) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let isVisible = false;

    const stop = () => {
      if (timeout) window.clearTimeout(timeout);
      timeout = undefined;
    };
    const canAutoplay = () => window.innerWidth <= 700 && !motionPreference.matches && !document.hidden && isVisible;
    const moveToNextCard = () => {
      const cards = Array.from(table.querySelectorAll<HTMLElement>(".ep-us-comparison__row:not(.ep-us-comparison__row--head)"));
      if (!cards.length) return;
      const current = cards.reduce((closestIndex, card, index) => {
        const closest = cards[closestIndex];
        return Math.abs(card.offsetLeft - table.scrollLeft) < Math.abs(closest.offsetLeft - table.scrollLeft) ? index : closestIndex;
      }, 0);
      const next = current >= cards.length - 1 ? 0 : current + 1;
      table.scrollTo({ left: cards[next].offsetLeft, behavior: "smooth" });
    };
    const schedule = (delay = 3600) => {
      stop();
      if (!canAutoplay()) return;
      timeout = window.setTimeout(() => {
        moveToNextCard();
        schedule();
      }, delay);
    };
    const restart = () => schedule(1200);
    const resumeAfterInteraction = () => schedule(5000);
    const onVisibilityChange = () => document.hidden ? stop() : restart();
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      isVisible ? restart() : stop();
    }, { threshold: 0.35 });

    observer.observe(table);
    table.addEventListener("pointerenter", stop);
    table.addEventListener("pointerleave", restart);
    table.addEventListener("focusin", stop);
    table.addEventListener("focusout", restart);
    table.addEventListener("pointerdown", resumeAfterInteraction);
    window.addEventListener("resize", restart);
    document.addEventListener("visibilitychange", onVisibilityChange);
    motionPreference.addEventListener("change", restart);

    return () => {
      stop();
      table.removeEventListener("pointerenter", stop);
      table.removeEventListener("pointerleave", restart);
      table.removeEventListener("focusin", stop);
      table.removeEventListener("focusout", restart);
      table.removeEventListener("pointerdown", resumeAfterInteraction);
      window.removeEventListener("resize", restart);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      motionPreference.removeEventListener("change", restart);
      observer.disconnect();
    };
  }, []);

  return <section className="ep-us-comparison"><div className="ep-container"><div className="ep-us-comparison__heading"><p className="ep-us-kicker">{comparison.kicker}</p><h2>{comparison.title}</h2></div><div ref={tableRef} className="ep-us-comparison__table" role="table" aria-label={comparison.tableAria}><div className="ep-us-comparison__row ep-us-comparison__row--head" role="row"><b role="columnheader">{comparison.headNeed}</b><b role="columnheader"><span className="ep-us-comparison__alone-heading">{comparison.headAlone}</span></b><b role="columnheader">{comparison.headWithUs}</b></div>{comparison.rows.map(([need, alone, withUs]) => <div className="ep-us-comparison__row" role="row" key={need}><b role="cell">{need}</b><span role="cell"><X size={15} aria-hidden="true" />{alone}</span><span role="cell"><CheckCircle2 size={15} aria-hidden="true" />{withUs}</span></div>)}</div><div className="ep-us-comparison__cta"><AnalysisButton onClick={onStartPlanning}>{ui.analysisCta}</AnalysisButton></div></div></section>;
}
