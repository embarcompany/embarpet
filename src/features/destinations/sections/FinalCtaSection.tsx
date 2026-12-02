import { ScrollFlyIn } from "../../../components/ui/hero-section-3";

export function FinalCtaSection({ onStartPlanning }: { onStartPlanning: () => void }) {
  return <ScrollFlyIn className="ep-final-fly-in" imageUrl="/embarpet-cta-plane-top.webp" imageAlt="Avião Embarpet cruzando a tela"><div className="mx-auto max-w-3xl px-4 text-center"><h2 className="mt-2 text-5xl font-bold leading-tight text-white md:text-7xl">Seu pet vai com você. <em>Vamos planejar essa viagem?</em></h2><p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-white/75">Conte o que você já sabe. A equipe Embarpet começa pela <strong>rota, pelo período e pelas informações do seu pet.</strong></p><button type="button" onClick={onStartPlanning} className="ep-button ep-button--primary mt-8">Começar minha análise</button><small className="mt-3 block text-xs text-white/65">Você não precisa ter tudo definido para começar.</small></div></ScrollFlyIn>;
}
