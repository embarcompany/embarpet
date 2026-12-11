import type { ContentLocale } from "../../i18n/locale";
import type { CaseCard } from "../../components/ui/case-drag-cards";

// Parcerias da Embarpet no Instagram, em ordem de seguidores (pacote enviado pelo Igor, 11/12/2026).
// Viram cartões arrastáveis em "Histórias de quem confiou", depois dos casos que já existiam.
// Leandro Hassum e Kiliquinha já tinham cartão (rota Brasil → Estados Unidos) e não se repetem.
const subtitle: Record<ContentLocale, string> = {
  "pt-BR": "Parceria Embarpet",
  en: "Embarpet partner",
  es: "Alianza Embarpet",
  ja: "Embarpetパートナー",
};

// Rotas vindas dos posts (lista do Igor, 11/12/2026). Sem rota nos posts: fica o papel da pessoa na marca.
const dest: Record<string, Record<ContentLocale, string>> = {
  us: { "pt-BR": "Estados Unidos", en: "United States", es: "Estados Unidos", ja: "アメリカ" },
  pt: { "pt-BR": "Portugal", en: "Portugal", es: "Portugal", ja: "ポルトガル" },
  de: { "pt-BR": "Alemanha", en: "Germany", es: "Alemania", ja: "ドイツ" },
  gb: { "pt-BR": "Inglaterra", en: "England", es: "Inglaterra", ja: "イギリス" },
  ie: { "pt-BR": "Irlanda", en: "Ireland", es: "Irlanda", ja: "アイルランド" },
  many: { "pt-BR": "11 países", en: "11 countries", es: "11 países", ja: "11か国" },
};
const brazil: Record<ContentLocale, string> = { "pt-BR": "Brasil", en: "Brazil", es: "Brasil", ja: "ブラジル" };
const ambassador: Record<ContentLocale, string> = { "pt-BR": "Embaixadora Embarpet", en: "Embarpet ambassador", es: "Embajadora Embarpet", ja: "Embarpetアンバサダー" };
const routeOf: Record<string, string> = {
  mariparaibaa: "pt", avidacomtheoemanu: "many", thiagomoisesmma: "us", luizarodas: "de",
  franciellepimenta: "gb", mariaklopperc: "ie", thaysbonini: "us", olivertheiggy: "us",
};
const subtitleFor = (id: string, locale: ContentLocale) => {
  const route = routeOf[id];
  if (route) return `${brazil[locale]} → ${dest[route][locale]}`;
  return id === "patriciamaldonado" ? ambassador[locale] : subtitle[locale];
};

const partners: { id: string; title: string; handle: string; alt: Record<ContentLocale, string> }[] = [
  { id: "patriciamaldonado", title: "Patricia Maldonado", handle: "patriciamaldonado", alt: { "pt-BR": "Patricia Maldonado abraçando o buldogue francês", en: "Patricia Maldonado hugging her French bulldog", es: "Patricia Maldonado abrazando a su bulldog francés", ja: "フレンチブルドッグを抱きしめるPatricia Maldonado" } },
  { id: "almeidafelipe88", title: "Felipe Almeida", handle: "almeidafelipe88", alt: { "pt-BR": "Felipe Almeida segurando a cobra de estimação", en: "Felipe Almeida holding his pet snake", es: "Felipe Almeida sosteniendo su serpiente", ja: "ペットのヘビを手にするFelipe Almeida" } },
  { id: "mariparaibaa", title: "Mariana C Lima", handle: "mariparaibaa", alt: { "pt-BR": "Mariana Lima e um acompanhante com os cachorros no colo", en: "Mariana Lima and a companion holding their dogs", es: "Mariana Lima y un acompañante con sus perros en brazos", ja: "愛犬を抱くMariana Limaと同行者" } },
  { id: "avidacomtheoemanu", title: "Mel Mendes, Theo e Manu", handle: "avidacomtheoemanu", alt: { "pt-BR": "Tutora e cachorro caminhando na ponte de embarque até o avião", en: "Owner and dog walking down the jet bridge to the plane", es: "Tutora y perro caminando por la pasarela hacia el avión", ja: "搭乗橋を飛行機へ向かう飼い主と犬" } },
  { id: "thiagomoisesmma", title: "Thiago Moises", handle: "thiagomoisesmma", alt: { "pt-BR": "Thiago Moises com o cachorro no saguão do aeroporto", en: "Thiago Moises with his dog in the airport terminal", es: "Thiago Moises con su perro en la terminal del aeropuerto", ja: "空港ターミナルで愛犬と一緒のThiago Moises" } },
  { id: "luizarodas", title: "Luiza Rodas", handle: "luiza.rodas", alt: { "pt-BR": "Fluffy dentro da bolsa na cabine do avião, no voo para Frankfurt", en: "Fluffy inside a bag in the plane cabin, on the flight to Frankfurt", es: "Fluffy dentro del bolso en la cabina del avión, en el vuelo a Fráncfort", ja: "フランクフルト行きの機内で、バッグに入ったFluffy" } },
  { id: "franciellepimenta", title: "Fran Pimenta", handle: "franciellepimenta", alt: { "pt-BR": "Yoshi de bandana em Londres, com o Big Ben ao fundo", en: "Yoshi in a bandana in London, with Big Ben behind", es: "Yoshi con pañuelo en Londres, con el Big Ben al fondo", ja: "ビッグ・ベンを背にしたバンダナ姿のYoshi（ロンドン）" } },
  { id: "mariaklopperc", title: "Maria Klopper", handle: "mariaklopperc", alt: { "pt-BR": "Magali em casa na Irlanda, depois da viagem", en: "Magali at home in Ireland after the trip", es: "Magali en casa en Irlanda después del viaje", ja: "旅を終えてアイルランドの家でくつろぐMagali" } },
  { id: "jessicabarretoreges", title: "Jéssica Barreto Reges", handle: "jessicabarretoreges", alt: { "pt-BR": "Casal com os dois cachorros brancos em passeio no destino", en: "Couple with their two white dogs out at the destination", es: "Pareja con sus dos perros blancos paseando en el destino", ja: "渡航先で白い2匹の犬と散歩する夫婦" } },
  { id: "thaysbonini", title: "Thays Leão Bonini", handle: "thaysbonini", alt: { "pt-BR": "Família reunida com o Lancelot, pug de bandana laranja", en: "Family together with Lancelot, their pug in an orange bandana", es: "Familia reunida con Lancelot, su pug de pañuelo naranja", ja: "オレンジのバンダナのパグLancelotと家族" } },
  { id: "olivertheiggy", title: "Oliver the Italian Greyhound", handle: "oliver.the.iggy", alt: { "pt-BR": "Oliver, galgo italiano, em frente ao castelo da Disney", en: "Oliver, an Italian greyhound, in front of the Disney castle", es: "Oliver, galgo italiano, frente al castillo de Disney", ja: "ディズニーの城の前に立つイタリアン・グレーハウンドのOliver" } },
];

export const partnerCases = (locale: ContentLocale): CaseCard[] =>
  partners.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: subtitleFor(item.id, locale),
    instagramHandle: `@${item.handle}`,
    instagramUrl: `https://www.instagram.com/${item.handle}/`,
    imageSrc: `/parcerias/parceria-${item.id}.webp`,
    imageAlt: item.alt[locale],
  }));
