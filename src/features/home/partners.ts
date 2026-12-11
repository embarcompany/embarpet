import type { ContentLocale } from "../../i18n/locale";
import type { CaseCard } from "../../components/ui/case-drag-cards";

// Parcerias da Embarpet no Instagram, em ordem de seguidores (pacote enviado pelo Igor, 11/12/2026).
// Viram cartões arrastáveis em "Histórias de quem confiou", depois dos casos que já existiam.
// Leandro Hassum e Kiliquinha já tinham cartão e não se repetem.
const subtitle: Record<ContentLocale, string> = {
  "pt-BR": "Parceria Embarpet",
  en: "Embarpet partner",
  es: "Alianza Embarpet",
  ja: "Embarpetパートナー",
};

const partners: { id: string; title: string; handle: string; alt: Record<ContentLocale, string> }[] = [
  { id: "patriciamaldonado", title: "Patricia Maldonado", handle: "patriciamaldonado", alt: { "pt-BR": "Patricia Maldonado abraçando o buldogue francês", en: "Patricia Maldonado hugging her French bulldog", es: "Patricia Maldonado abrazando a su bulldog francés", ja: "フレンチブルドッグを抱きしめるPatricia Maldonado" } },
  { id: "almeidafelipe88", title: "Felipe Almeida", handle: "almeidafelipe88", alt: { "pt-BR": "Felipe Almeida segurando a cobra de estimação", en: "Felipe Almeida holding his pet snake", es: "Felipe Almeida sosteniendo su serpiente", ja: "ペットのヘビを手にするFelipe Almeida" } },
  { id: "mariparaibaa", title: "Mariana C Lima", handle: "mariparaibaa", alt: { "pt-BR": "Mariana Lima e um acompanhante com os cachorros no colo", en: "Mariana Lima and a companion holding their dogs", es: "Mariana Lima y un acompañante con sus perros en brazos", ja: "愛犬を抱くMariana Limaと同行者" } },
  { id: "avidacomtheoemanu", title: "Mel Mendes, Theo e Manu", handle: "avidacomtheoemanu", alt: { "pt-BR": "Tutora e cachorro caminhando na ponte de embarque até o avião", en: "Owner and dog walking down the jet bridge to the plane", es: "Tutora y perro caminando por la pasarela hacia el avión", ja: "搭乗橋を飛行機へ向かう飼い主と犬" } },
  { id: "thiagomoisesmma", title: "Thiago Moises", handle: "thiagomoisesmma", alt: { "pt-BR": "Thiago Moises com o cachorro no saguão do aeroporto", en: "Thiago Moises with his dog in the airport terminal", es: "Thiago Moises con su perro en la terminal del aeropuerto", ja: "空港ターミナルで愛犬と一緒のThiago Moises" } },
  { id: "luizarodas", title: "Luiza Rodas", handle: "luiza.rodas", alt: { "pt-BR": "Cachorro dentro da bolsa na cabine do avião, ao lado da janela", en: "Dog inside a bag in the plane cabin, next to the window", es: "Perro dentro del bolso en la cabina del avión, junto a la ventana", ja: "飛行機の客室で窓際のバッグに入った犬" } },
  { id: "franciellepimenta", title: "Fran Pimenta", handle: "franciellepimenta", alt: { "pt-BR": "Cachorro de bandana em Londres, com o Big Ben ao fundo", en: "Dog in a bandana in London, with Big Ben behind", es: "Perro con pañuelo en Londres, con el Big Ben al fondo", ja: "ビッグ・ベンを背にしたバンダナ姿の犬（ロンドン）" } },
  { id: "mariaklopperc", title: "Maria Klopper", handle: "mariaklopperc", alt: { "pt-BR": "Cachorro de pelo longo em casa, depois da viagem", en: "Long-haired dog at home after the trip", es: "Perro de pelo largo en casa después del viaje", ja: "旅を終えて家でくつろぐ長毛の犬" } },
  { id: "jessicabarretoreges", title: "Jéssica Barreto Reges", handle: "jessicabarretoreges", alt: { "pt-BR": "Casal com os dois cachorros brancos em passeio no destino", en: "Couple with their two white dogs out at the destination", es: "Pareja con sus dos perros blancos paseando en el destino", ja: "渡航先で白い2匹の犬と散歩する夫婦" } },
  { id: "thaysbonini", title: "Thays Leão Bonini", handle: "thaysbonini", alt: { "pt-BR": "Família reunida com o pug de bandana laranja", en: "Family together with their pug in an orange bandana", es: "Familia reunida con su pug de pañuelo naranja", ja: "オレンジのバンダナのパグと家族" } },
  { id: "olivertheiggy", title: "Oliver the Italian Greyhound", handle: "oliver.the.iggy", alt: { "pt-BR": "Oliver, galgo italiano, em frente a um castelo de parque", en: "Oliver, an Italian greyhound, in front of a theme park castle", es: "Oliver, galgo italiano, frente a un castillo de parque", ja: "テーマパークの城の前に立つイタリアン・グレーハウンドのOliver" } },
];

export const partnerCases = (locale: ContentLocale): CaseCard[] =>
  partners.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: subtitle[locale],
    instagramHandle: `@${item.handle}`,
    instagramUrl: `https://www.instagram.com/${item.handle}/`,
    imageSrc: `/parcerias/parceria-${item.id}.webp`,
    imageAlt: item.alt[locale],
  }));
