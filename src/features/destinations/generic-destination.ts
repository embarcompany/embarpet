import type { DestinationCountry } from "../../data/destination-countries";
import type { DestinationLandingContent, DestinationSlug } from "./destination-content";

/* Página de destino genérica (Igor, 22/12/2026): uma página para qualquer país sem página própria.
   Estrutura aprovada pelo Igor: topo com o país do endereço, o problema, como a análise resolve,
   como funciona, o que a Embarpet cuida, países com regra mais rígida, histórias, perguntas e
   chamada final. Sem prometer prazo: país com regra difícil recebe texto geral. */

const contraction: Record<DestinationCountry["article"], string> = { o: "ao", a: "à", os: "aos", as: "às", "": "a" };

/** "para o Japão", "para a França", "para Singapura". */
export const toCountry = (country: DestinationCountry) => `para ${country.article ? `${country.article} ` : ""}${country.name}`;
/** "ao Japão", "à França", "a Singapura". */
export const atCountry = (country: DestinationCountry) => `${contraction[country.article]} ${country.name}`;
/** "do Japão", "da França", "de Singapura". */
const ofCountry = (country: DestinationCountry) => ({ o: "do", a: "da", os: "dos", as: "das", "": "de" })[country.article] + ` ${country.name}`;

export function genericDestinationContent(country?: DestinationCountry): DestinationLandingContent {
  const name = country?.name ?? "outro país";
  const lead = country ? `Vai levar seu pet ${country.article ? `para ${country.article}` : "para"}` : "Vai levar seu pet para";
  return {
    slug: (country?.slug ?? "outros-paises") as DestinationSlug,
    analyticsKey: country ? `generic_${country.code.toLowerCase()}` : "generic",
    country: country?.name ?? "Seu destino",
    countryOf: country ? ofCountry(country) : "do seu destino",
    // Sem país no endereço, os desenhos dos serviços usam Portugal só como exemplo.
    countryCode: country?.code ?? "PT",
    flag: country ? `/flags/${country.code.toLowerCase()}.svg` : "/icons/destino-mundo.svg",
    hero: {
      titleLead: lead,
      titleHighlight: `${name}?`,
      titleTail: "Veja o que o país pede",
      intro: "Microchip, vacinas, exames, documentos e voo mudam de país para país. A análise grátis da Embarpet olha a sua rota, o seu pet e a sua data",
      introHighlight: "e mostra o caminho certo, na ordem certa",
    },
    methodArrivalCopy: country
      ? `A Embarpet coordena cada etapa para que o seu pet chegue ${atCountry(country)} com você.`
      : "A Embarpet coordena cada etapa para que o seu pet chegue ao destino com você.",
    servicesHeading: "O que a Embarpet cuida",
    servicesHeadingHighlight: "na viagem do seu pet",
    servicesIntro: "Cada item é definido pelo seu pet, pela sua rota e pelo que o país pede no momento da viagem",
    services: [
      { icon: "plane", title: "Cabine, bagagem ou carga", copy: "A análise indica a modalidade que faz sentido para o porte do seu pet e para a rota." },
      { icon: "document", title: "Documentos e CVI", copy: "Documentos organizados conforme o país, a espécie e a modalidade, incluindo o CVI, obrigatório para sair do Brasil." },
      { icon: "stethoscope", title: "Processo veterinário", copy: "Microchip, vacinas, sorologia, atestados e exames, na ordem e no prazo que o destino pede." },
      { icon: "takeoff", title: "Voo e companhia aérea", copy: "Rota, conexões, reservas e regras da companhia para animais, antes de você comprar a sua passagem." },
      { icon: "landing", title: "Volta para o Brasil", copy: "Também cuidamos do caminho de volta: documentos de origem, chegada e liberação do pet no Brasil." },
      { icon: "box", title: "Caixa ou bolsa de transporte", copy: "Orientação sobre medidas, ventilação e regras da companhia aérea para o porte do seu pet." },
    ],
    faq: [
      ["Quanto custa a análise?", "Nada. A análise é grátis e sem compromisso: você conta a rota, o pet e a data, e a equipe da Embarpet chama você no WhatsApp em horário comercial."],
      [country ? `Quanto tempo leva para levar meu pet ${toCountry(country)}?` : "Quanto tempo leva para levar meu pet para outro país?", "Depende do que o país pede, das vacinas e exames que o seu pet já tem e da companhia aérea. Alguns destinos pedem poucas semanas de preparo, outros pedem meses. A análise mostra o prazo real do seu caso."],
      ["Meu pet pode viajar na cabine?", "Depende do peso do pet com a bolsa de transporte, das medidas aceitas pela companhia aérea e da vaga no voo. Pets maiores viajam como bagagem acompanhada ou carga, conforme a rota e o porte."],
      [country ? `A Embarpet atende ${country.article ? `${country.article} ` : ""}${country.name}?` : "A Embarpet atende o meu destino?", "A Embarpet organiza viagens de pets para muitos países, em vários continentes, saindo do Brasil e voltando para o Brasil. Cada rota é confirmada na análise, com as regras do país e das companhias aéreas no momento da viagem."],
    ],
    context: { title: "", titleHighlight: "", intro: "", introHighlight: "", cards: [] },
  };
}
