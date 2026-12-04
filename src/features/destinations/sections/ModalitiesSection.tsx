import { ModalityRail } from "../../../design-system/components";
import { useDestinationUi } from "../destination-ui";

/** Partes fixas de cada modalidade; título, texto e alt vêm de `modalities.items` em destination-ui (mesma ordem). */
const modalityMedia = [
  { icon: "plane" as const, imageSrc: "/embarpet-modalidade-viagem-cabine.jpg" },
  { icon: "document" as const, imageSrc: "/embarpet-bagagem-acompanhada.webp" },
  { icon: "home" as const, imageSrc: "/embarpet-compartimento-cargas.jpg" },
  { icon: "shield" as const, imageSrc: "/embarpet-suporte-emocional.jpg" },
];

export function ModalitiesSection({ onStartPlanning }: { onStartPlanning: (modality: string) => void }) {
  const { modalities } = useDestinationUi();
  const items = modalityMedia.map((media, index) => ({ ...media, ...modalities.items[index], ctaLabel: modalities.ctaLabel, detailHref: "#planejar" }));
  return <section className="ep-home-modalities" id="modalidades" aria-labelledby="modalities-title"><div className="ep-container">
    <div className="ep-home-modalities__intro"><div><p className="ep-eyebrow">{modalities.eyebrow}</p><h2 className="ep-title-lg" id="modalities-title">{modalities.title}</h2></div><p className="ep-copy">{modalities.copy}</p></div>
    <ModalityRail items={items} onItemAction={onStartPlanning} />
  </div></section>;
}
