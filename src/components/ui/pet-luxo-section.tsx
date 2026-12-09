import { useState } from "react";
import { Crown, HeartHandshake, ShieldCheck, Volume2, VolumeX } from "lucide-react";
import { InternalLink } from "./buttons";
import { contentLocale, useLocale, type ContentLocale } from "../../i18n/locale";

const sectionCopy: Record<ContentLocale, { videoLabel: string; mute: string; unmute: string; eyebrow: string; title: string; copy: string; items: [string, string][]; more: string }> = {
  "pt-BR": { videoLabel: "Consultora Embarpet acompanhando pets no aeroporto", mute: "Silenciar", unmute: "Ativar som", eyebrow: "PetLuxo · cuidado dedicado", title: "Um consultor especializado acompanha seu pet até você", copy: "PetLuxo é um acompanhamento dedicado para jornadas que pedem presença e coordenação ainda mais próximas. Um consultor especializado conduz o pet com atenção aos marcos definidos até o encontro com a família.", items: [["Planejamento individual", "Uma leitura própria para a jornada da família"], ["Presença especializada", "Um consultor acompanha o pet nos marcos combinados"], ["Coordenação até o encontro", "Cuidado contínuo até a entrega planejada"]], more: "Saiba mais" },
  en: { videoLabel: "Embarpet consultant accompanying pets at the airport", mute: "Mute", unmute: "Turn on sound", eyebrow: "PetLuxo · dedicated care", title: "A specialist consultant travels with your pet all the way to you", copy: "PetLuxo is dedicated support for journeys that call for closer presence and coordination. A specialist consultant accompanies your pet through each agreed milestone until the reunion with the family.", items: [["Individual planning", "A plan built around your family’s journey"], ["Specialist presence", "A consultant accompanies your pet at the agreed milestones"], ["Coordination until the reunion", "Continuous care until the planned handover"]], more: "Learn more" },
  es: { videoLabel: "Consultora de Embarpet acompañando mascotas en el aeropuerto", mute: "Silenciar", unmute: "Activar sonido", eyebrow: "PetLuxo · cuidado dedicado", title: "Un consultor especializado acompaña a tu mascota hasta ti", copy: "PetLuxo es un acompañamiento dedicado para viajes que requieren una presencia y una coordinación aún más cercanas. Un consultor especializado acompaña a la mascota en cada etapa acordada hasta el reencuentro con la familia.", items: [["Planificación individual", "Un plan pensado para el viaje de tu familia"], ["Presencia especializada", "Un consultor acompaña a la mascota en las etapas acordadas"], ["Coordinación hasta el reencuentro", "Cuidado continuo hasta la entrega planificada"]], more: "Más información" },
  ja: { videoLabel: "空港でペットに付き添うEmbarpetのコンサルタント", mute: "ミュート", unmute: "音声をオン", eyebrow: "PetLuxo · 専任サポート", title: "専任コンサルタントが、ペットをご家族のもとまでお連れします", copy: "PetLuxoは、より手厚い付き添いと調整が必要な旅のための専任サポートです。専任コンサルタントが、あらかじめ決めた各ステップでペットに付き添い、ご家族との再会までお届けします。", items: [["一頭ごとの計画", "ご家族の旅に合わせたプラン"], ["専門スタッフの付き添い", "決められたステップでコンサルタントが同行"], ["再会までの調整", "お引き渡しまで途切れないケア"]], more: "詳しく見る" },
};

export function PetLuxoSection() {
  const { locale, path } = useLocale();
  const c = sectionCopy[contentLocale(locale)];
  const [isUnmuted, setIsUnmuted] = useState(false);
  const [isFullVideoLoaded, setIsFullVideoLoaded] = useState(false);

  const toggleSound = () => {
    if (!isFullVideoLoaded) {
      setIsFullVideoLoaded(true);
      setIsUnmuted(true);
      return;
    }
    setIsUnmuted((current) => !current);
  };

  return <section className="ep-home-luxury" id="pet-luxo"><div className="ep-container ep-home-luxury__grid"><div className="ep-home-luxury__image"><video key={isFullVideoLoaded ? "petluxo-full" : "petluxo-preview"} poster="/embarpet-pet-luxo-real.jpeg" aria-label={c.videoLabel} autoPlay loop muted={isFullVideoLoaded ? !isUnmuted : true} playsInline preload="metadata">{!isFullVideoLoaded ? <source src="/embarpet-petluxo-preview-5s.webm" type="video/webm" /> : null}<source src={isFullVideoLoaded ? "/embarpet-petluxo-baeta-alpargata-540.mp4" : "/embarpet-petluxo-preview-5s.mp4"} type="video/mp4" /></video><button type="button" className="ep-home-luxury__sound" onClick={toggleSound}>{isUnmuted ? <VolumeX size={15} /> : <Volume2 size={15} />}{isUnmuted ? c.mute : c.unmute}</button></div><div className="ep-home-luxury__content"><p className="ep-eyebrow">{c.eyebrow}</p><h2 className="ep-title-lg">{c.title}</h2><p className="ep-copy">{c.copy}</p><div className="ep-home-luxury__list"><span><i>01</i><Crown size={17} /><b>{c.items[0][0]}</b><small>{c.items[0][1]}</small></span><span><i>02</i><HeartHandshake size={17} /><b>{c.items[1][0]}</b><small>{c.items[1][1]}</small></span><span><i>03</i><ShieldCheck size={17} /><b>{c.items[2][0]}</b><small>{c.items[2][1]}</small></span></div><div className="ep-home-luxury__actions"><InternalLink className="ep-ds-button--luxury" href={path("/pet-luxo")}>{c.more}</InternalLink></div></div></div></section>;
}
