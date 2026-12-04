import { ScrollFlyIn } from "../../../components/ui/hero-section-3";
import { useDestinationUi } from "../destination-ui";

export function FinalCtaSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  const ui = useDestinationUi();
  const { finalCta } = ui;
  return <ScrollFlyIn className="ep-final-fly-in" imageUrl="/embarpet-cta-plane-top.webp" imageAlt={finalCta.imageAlt}><div className="mx-auto max-w-3xl px-4 text-center"><h2 className="mt-2 text-5xl font-bold leading-tight text-white md:text-7xl">{finalCta.title}</h2><p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/75">{finalCta.body}</p><button type="button" onClick={onStartPlanning} className="ep-button ep-button--primary mt-8">{ui.analysisCta}</button><small className="mt-3 block text-xs text-white/65">{finalCta.note}</small></div></ScrollFlyIn>;
}
