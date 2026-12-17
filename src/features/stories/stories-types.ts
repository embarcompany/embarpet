/** Uma história real de embarque. Só o primeiro nome do tutor; nada de sobrenome, cidade exata de casa ou ficha. */
export type StoryMoment = { key: "preparacao" | "aeroporto" | "chegada" | "reencontro"; title: string; text: string; image: string; alt: string };

export type Story = {
  slug: string;
  pets: string;
  species: string;
  tutorFirstName: string | null;
  origin: string;
  destinationCity: string;
  destinationCountry: string;
  /** Código do país de destino (ou de origem, quando vem para o Brasil) para pré-preencher a análise. */
  countryCode: string;
  direction: "saindo" | "vindo";
  /** Quando a viagem não começa nem termina no Brasil (ex.: Peru para Canadá): bandeira de origem e texto da rota. */
  originCode?: string;
  routeLabel?: string;
  modality: string | null;
  title: string;
  summary: string;
  /** Frase curta do cartão do arquivo: gancho, não resumo (até 2 linhas). */
  hook?: string;
  cover: string;
  /** Ajuste do cartão do arquivo: outra foto e/ou ponto de foco (object-position) para o rosto aparecer no recorte 4:3. */
  card?: { image?: string; position?: string };
  coverAlt: string;
  moments: StoryMoment[];
  quote: string | null;
  /** Quem disse a frase: "pet" = narração em primeira pessoa escrita pela Embarpet (padrão); "tutor" = palavras reais da família (ex.: vídeo dela). Nunca creditar narração ao tutor. */
  quoteBy?: "pet" | "tutor";
  /** Avaliação real da família (Google ou palavras aprovadas por ela). Sem isso, a página mostra a nota geral do Google. */
  review?: { text: string; author: string; rating: number; source: string; /** Texto genérico só para ver o layout: aparece só no ambiente local, nunca no site publicado. */ placeholder?: boolean };
  /** História em destaque no topo da página /historias. */
  featured?: boolean;
  /** Fotos que alternam no topo da página de histórias quando esta história está em destaque (fixa). */
  heroImages?: Array<{ src: string; /** object-position da foto no topo, ex.: "center 40%" */ position?: string }>;
  video: { src: string; poster: string } | null;
  /** Página de destino do site que conversa com esta história (ex.: estados-unidos). */
  destinationPage: string | null;
};
