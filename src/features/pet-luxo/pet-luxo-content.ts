import type { ContentLocale } from "../../i18n/locale";

export type PetLuxoFaq = readonly [question: string, answer: string];

export type PetLuxoSeo = { title: string; description: string };

export type PetLuxoContent = {
  hero: { eyebrow: string; titleLead: string; titleHighlight: string; copy: string };
  pain: { eyebrow: string; title: string; copy: string; points: string[] };
  process: { eyebrow: string; title: string; copy: string; steps: Array<{ number: string; title: string; copy: string }> };
  /** `points` são as frases completas (cartão do topo); `items` são os mesmos critérios em título curto e linha de apoio (seção de elegibilidade). */
  eligibility: { eyebrow: string; title: string; copy: string; points: string[]; items: Array<{ title: string; copy: string }>; note: string };
  faqs: PetLuxoFaq[];
};

/** Histórias reais (com avaliação da família no Google) mostradas no fim da página, na ordem. */
export const petLuxoStorySlugs = ["ciri-los-angeles", "lindinha-orlando", "celeste-gotemburgo"] as const;

/** Textos da própria página (navegação, CTAs, provas, seções sem conteúdo editorial). */
export type PetLuxoUi = {
  pageNavigation: { why: string; how: string; eligibility: string };
  howCta: string;
  cta: string;
  heroVideoLabel: string;
  /** Rótulo do botão que pausa e retoma o vídeo do herói (aria-pressed indica pausado). */
  heroVideoPause: string;
  /** Rótulos curtos dos 3 critérios do cartão do topo (mesma ordem de eligibility.points). */
  criteriaLabels: [string, string, string];
  /** Vídeo completo de uma viagem PetLuxo real (Baeta e Alpargata) na seção de como funciona. */
  journey: { label: string; play: string; pause: string; caption: string };
  /** Linha da jornada (opção A): começo e fim do trajeto, legenda do trecho com o consultor e os marcos presenciais. */
  journeyRoute: { label: string; start: string; end: string; present: string; stops: [string, string] };
  /** Opção B da seção de como funciona: o que já vem validado e o que o consultor soma. */
  processSplit: { validatedTitle: string; validated: Array<{ title: string; copy: string }>; addsTitle: string };
  /** Textos das telas ilustrativas dos critérios (decorativas, aria-hidden). */
  frames: { profile: string; sizes: [string, string, string]; status: string; inAnalysis: string; route: string; destination: string; airline: string; agenda: string; consultant: string };
  /** Provas do topo (antes eram uma seção própria; Igor, 16/12/2026). */
  authority: { tripsValue: string; tripsLabel: string; ratingValue: string; ratingLabel: string; membership: string; aria: string };
  casesSection: { eyebrow: string; title: string; copy: string; alts: [string, string, string, string, string, string] };
  faqSection: { eyebrow: string; title: string };
  final: { eyebrow: string; titleLead: string; titleHighlight: string; copy: string };
};

/** SEO por idioma. O pt-BR espelha a entrada "pet-luxo" de scripts/prerender.mjs. */
export const petLuxoSeo: Record<ContentLocale, PetLuxoSeo> = {
  "pt-BR": {
    title: "PetLuxo | Acompanhamento Dedicado para a Viagem do seu Pet | Embarpet",
    description: "Conheça o PetLuxo: um consultor especializado coordena a viagem do seu pet do planejamento até o encontro com a família, com acompanhamento nos marcos combinados na análise.",
  },
  en: {
    title: "PetLuxo | Dedicated accompaniment for your pet's international trip | Embarpet",
    description: "Meet PetLuxo: a specialist consultant coordinates your pet’s trip from planning to the reunion with your family, with support at the milestones agreed in the assessment.",
  },
  es: {
    title: "PetLuxo | Acompañamiento dedicado para el viaje de tu mascota | Embarpet",
    description: "Conoce PetLuxo: un consultor especializado coordina el viaje de tu mascota desde la planificación hasta el reencuentro con la familia, con acompañamiento en las etapas acordadas en el análisis.",
  },
  ja: {
    title: "PetLuxo | ペットの国際渡航に専任で同行するサービス | Embarpet",
    description: "PetLuxoでは、専任コンサルタントが計画からご家族との再会まで、診断で決めた節目に付き添いながら、ペットの渡航をコーディネートします。",
  },
};


/**
 * Fonte única de conteúdo da página PetLuxo. Oferta premium condicionada à
 * análise. Não promete preço nem elegibilidade automática (docs/strategy-audit).
 */
export const petLuxoContent: Record<ContentLocale, PetLuxoContent> = {
  "pt-BR": {
    hero: {
      eyebrow: "Acompanhamento especializado",
      titleLead: "Alguém acompanha o seu pet",
      titleHighlight: "como você acompanharia",
      copy: "No PetLuxo, um consultor coordena a viagem do seu pet e está com ele nos marcos combinados, do planejamento ao encontro com a família",
    },
    pain: {
      eyebrow: "Antes de decidir",
      title: "Delegar a jornada não pode significar perder a presença",
      copy: "Quando a família não pode ir no mesmo voo, a maior ansiedade é não saber quem está com o pet em cada etapa da viagem",
      points: [
        "Medo de o pet ficar sem uma pessoa de referência durante a viagem",
        "Insegurança sobre o que acontece entre a coleta e o embarque",
        "Receio de que uma operação genérica não note o que é específico do seu pet",
      ],
    },
    process: {
      eyebrow: "Como funciona o acompanhamento",
      title: "Presença combinada em cada etapa da jornada",
      copy: "O consultor não substitui a documentação e a operação já validadas, ele soma presença física nos marcos que mais geram ansiedade à distância",
      steps: [
        { number: "01", title: "Planejamento individual", copy: "Uma leitura própria da rota, do pet e da rotina da família antes de qualquer coleta." },
        { number: "02", title: "Presença especializada", copy: "O consultor está com o pet nos marcos definidos na análise, como a coleta e o check-in." },
        { number: "03", title: "Coordenação até o encontro", copy: "Atualizações nos marcos definidos até a entrega planejada com a família." },
      ],
    },
    eligibility: {
      eyebrow: "Para quem é",
      title: "Feito para famílias que não podem ir no mesmo voo",
      copy: "Hoje o PetLuxo atende pets de porte pequeno e depende da rota, da companhia aérea e da análise do caso, como serviço adicional",
      points: [
        "Pets de porte pequeno, conforme critérios avaliados na análise",
        "Rota e companhia aérea confirmadas na análise do caso",
        "Agenda de consultores disponível para as datas da viagem",
      ],
      items: [
        { title: "Pet de porte pequeno", copy: "Conforme os critérios avaliados na análise" },
        { title: "Rota e companhia aérea", copy: "Confirmadas na análise do caso" },
        { title: "Agenda de consultores", copy: "Disponível para as datas da viagem" },
      ],
      note: "É um serviço adicional, com escopo e valor definidos na análise",
    },
    faqs: [
      ["O PetLuxo substitui a documentação e a análise de rota?", "Não. O PetLuxo soma um consultor presente nos marcos combinados na análise; a documentação, elegibilidade e modalidade de embarque continuam sendo definidas pela análise do caso."],
      ["Qual o valor do PetLuxo?", "O escopo e o investimento do PetLuxo são definidos após a análise da rota, do porte do pet e da disponibilidade operacional. Não há valor fechado sem essa avaliação."],
      ["O PetLuxo está disponível para qualquer rota?", "A disponibilidade depende da rota, da companhia aérea e da agenda de consultores. Isso é confirmado durante a análise, junto com a elegibilidade do pet."],
      ["Meu pet precisa ser pequeno para usar o PetLuxo?", "Hoje a elegibilidade prioriza pets de porte pequeno. Casos diferentes podem ser avaliados individualmente durante a análise."],
    ],
  },
  en: {
    hero: {
      eyebrow: "Specialist accompaniment",
      titleLead: "Someone stays with your pet",
      titleHighlight: "the way you would",
      copy: "With PetLuxo, a consultant coordinates your pet's trip and is with them at the agreed milestones, from planning to the reunion with your family",
    },
    pain: {
      eyebrow: "Before you decide",
      title: "Handing over the journey should not mean losing presence",
      copy: "When the family cannot take the same flight, the biggest worry is not knowing who is with the pet at each stage of the trip",
      points: [
        "Fear that your pet will have no familiar person to rely on during the trip",
        "Uncertainty about what happens between pickup and boarding",
        "Concern that a generic operation will miss what is specific to your pet",
      ],
    },
    process: {
      eyebrow: "How the accompaniment works",
      title: "Agreed presence at every stage of the journey",
      copy: "The consultant does not replace the documentation and logistics already validated. They add physical presence at the milestones that cause the most worry from a distance",
      steps: [
        { number: "01", title: "Individual planning", copy: "A dedicated review of the route, your pet and your family's routine before any pickup." },
        { number: "02", title: "Specialist presence", copy: "The consultant is with your pet at the milestones set in the assessment, such as pickup and check-in." },
        { number: "03", title: "Coordination through to the reunion", copy: "Updates at each agreed milestone until the planned handover to your family." },
      ],
    },
    eligibility: {
      eyebrow: "Who it is for",
      title: "Made for families who cannot take the same flight",
      copy: "PetLuxo currently serves small pets and depends on the route, the airline and the assessment of your case, as an additional service",
      points: [
        "Small pets, according to criteria reviewed in the assessment",
        "Route and airline confirmed in the assessment of your case",
        "Consultant availability for your travel dates",
      ],
      items: [
        { title: "Small pets", copy: "According to the criteria reviewed in the assessment" },
        { title: "Route and airline", copy: "Confirmed in the assessment of your case" },
        { title: "Consultant availability", copy: "Available for your travel dates" },
      ],
      note: "It is an additional service, with scope and cost defined in the assessment",
    },
    faqs: [
      ["Does PetLuxo replace the documentation and route assessment?", "No. PetLuxo adds a consultant who is present at the milestones agreed in the assessment; documentation, eligibility and the travel option are still defined by the assessment of your case."],
      ["How much does PetLuxo cost?", "The scope and cost of PetLuxo are defined after reviewing the route, your pet's size and operational availability. There is no fixed price without that assessment."],
      ["Is PetLuxo available on every route?", "Availability depends on the route, the airline and the consultants' schedules. This is confirmed during the assessment, together with your pet's eligibility."],
      ["Does my pet need to be small to use PetLuxo?", "Eligibility currently prioritizes small pets. Other cases can be reviewed individually during the assessment."],
    ],
  },
  es: {
    hero: {
      eyebrow: "Acompañamiento especializado",
      titleLead: "Alguien acompaña a tu mascota",
      titleHighlight: "como lo harías tú",
      copy: "Con PetLuxo, un consultor coordina el viaje de tu mascota y está con ella en los momentos acordados, de la planificación al reencuentro con la familia",
    },
    pain: {
      eyebrow: "Antes de decidir",
      title: "Delegar el viaje no tiene por qué significar perder la presencia",
      copy: "Cuando la familia no puede ir en el mismo vuelo, la mayor preocupación es no saber quién está con la mascota en cada etapa del viaje",
      points: [
        "Miedo a que tu mascota se quede sin una persona de referencia durante el viaje",
        "Incertidumbre sobre lo que ocurre entre la recogida y el embarque",
        "Temor a que una operación genérica no note lo que es propio de tu mascota",
      ],
    },
    process: {
      eyebrow: "Cómo funciona el acompañamiento",
      title: "Presencia acordada en cada etapa del viaje",
      copy: "El consultor no sustituye la documentación ni la operación ya validadas: suma presencia física en los momentos que más preocupan a distancia",
      steps: [
        { number: "01", title: "Planificación individual", copy: "Un análisis propio de la ruta, de la mascota y de la rutina de la familia antes de cualquier recogida." },
        { number: "02", title: "Presencia especializada", copy: "El consultor está con la mascota en los momentos definidos en la evaluación, como la recogida y el check-in." },
        { number: "03", title: "Coordinación hasta el reencuentro", copy: "Actualizaciones en cada etapa definida hasta la entrega planificada a la familia." },
      ],
    },
    eligibility: {
      eyebrow: "Para quién es",
      title: "Pensado para familias que no pueden ir en el mismo vuelo",
      copy: "Hoy PetLuxo atiende mascotas de tamaño pequeño y depende de la ruta, de la aerolínea y de la evaluación del caso, como servicio adicional",
      points: [
        "Mascotas de tamaño pequeño, según los criterios revisados en la evaluación",
        "Ruta y aerolínea confirmadas en la evaluación del caso",
        "Agenda de consultores disponible para las fechas del viaje",
      ],
      items: [
        { title: "Mascota de tamaño pequeño", copy: "Según los criterios revisados en la evaluación" },
        { title: "Ruta y aerolínea", copy: "Confirmadas en la evaluación del caso" },
        { title: "Agenda de consultores", copy: "Disponible para las fechas del viaje" },
      ],
      note: "Es un servicio adicional, con alcance e inversión definidos en la evaluación",
    },
    faqs: [
      ["¿PetLuxo sustituye la documentación y el análisis de ruta?", "No. PetLuxo suma un consultor presente en los momentos acordados en la evaluación; la documentación, la elegibilidad y la modalidad de embarque siguen definiéndose en la evaluación del caso."],
      ["¿Cuánto cuesta PetLuxo?", "El alcance y la inversión de PetLuxo se definen después de evaluar la ruta, el tamaño de la mascota y la disponibilidad operativa. No hay un precio cerrado sin esa evaluación."],
      ["¿PetLuxo está disponible para cualquier ruta?", "La disponibilidad depende de la ruta, de la aerolínea y de la agenda de los consultores. Se confirma durante la evaluación, junto con la elegibilidad de la mascota."],
      ["¿Mi mascota tiene que ser pequeña para usar PetLuxo?", "Hoy la elegibilidad prioriza mascotas de tamaño pequeño. Otros casos pueden evaluarse de forma individual durante la evaluación."],
    ],
  },
  ja: {
    hero: {
      eyebrow: "専任スタッフによる同行",
      titleLead: "あなたと同じように、",
      titleHighlight: "ペットに寄り添う人がいます",
      copy: "PetLuxoでは、コンサルタントがペットの渡航を調整し、計画からご家族との再会まで、決めた節目でペットに付き添います",
    },
    pain: {
      eyebrow: "ご検討の前に",
      title: "任せることは、そばにいないことではありません",
      copy: "ご家族が同じ便に乗れないとき、いちばんの不安は、旅の各段階で誰がペットのそばにいるのか分からないことです",
      points: [
        "渡航中、ペットが頼れる人のいない状態になるのではという不安",
        "引き取りから搭乗までの間に何が起きるのか分からない心配",
        "画一的な対応では、ペットそれぞれの特性に気づいてもらえないのではという懸念",
      ],
    },
    process: {
      eyebrow: "同行サービスの流れ",
      title: "渡航の各段階で、事前に決めた形でそばにいます",
      copy: "コンサルタントは、確認済みの書類手続きや輸送手配に代わるものではありません。離れていると特に不安を感じやすい節目に、実際に付き添う役割を担います",
      steps: [
        { number: "01", title: "個別の計画", copy: "引き取りの前に、ルート、ペットの様子、ご家族の生活リズムを個別に確認します。" },
        { number: "02", title: "専門スタッフの同行", copy: "引き取りやチェックインなど、確認の際に決めた節目でコンサルタントがペットに付き添います。" },
        { number: "03", title: "再会までの調整", copy: "決めた節目ごとに状況をお知らせし、予定どおりご家族へお引き渡しします。" },
      ],
    },
    eligibility: {
      eyebrow: "対象となる方",
      title: "ペットと同じ便に乗れないご家族のためのサービスです",
      copy: "PetLuxoは現在、小型のペットが対象で、ルート、航空会社、ケースの確認結果によって提供可否が決まる追加サービスです",
      points: [
        "確認時の基準を満たす小型のペット",
        "ケースの確認で、ルートと航空会社が確定していること",
        "渡航日程にコンサルタントの予定が合うこと",
      ],
      items: [
        { title: "小型のペット", copy: "確認時の基準にもとづいて判断します" },
        { title: "ルートと航空会社", copy: "ケースの確認で確定します" },
        { title: "コンサルタントの予定", copy: "渡航日程に合わせて調整します" },
      ],
      note: "追加サービスです。内容と費用は確認の際に決まります",
    },
    faqs: [
      ["PetLuxoは書類手続きやルート確認の代わりになりますか？", "いいえ。PetLuxoは、確認の際に決めた節目にコンサルタントが付き添うサービスです。書類、対象可否、輸送方法は、引き続きケースの確認に基づいて決まります。"],
      ["PetLuxoの料金はいくらですか？", "PetLuxoの内容と費用は、ルート、ペットのサイズ、対応体制を確認したうえで決まります。確認前に料金を確定することはできません。"],
      ["PetLuxoはどのルートでも利用できますか？", "ルート、航空会社、コンサルタントの予定によって異なります。ペットの対象可否とあわせて、確認の際にお知らせします。"],
      ["PetLuxoを利用するには、ペットが小型である必要がありますか？", "現在は小型のペットを優先しています。それ以外のケースも、確認の際に個別に検討します。"],
    ],
  },
};

export const petLuxoUi: Record<ContentLocale, PetLuxoUi> = {
  "pt-BR": {
    pageNavigation: { why: "Por que delegar com um consultor", how: "Como funciona", eligibility: "Elegibilidade" }, howCta: "Ver como funciona",
    cta: "Avaliar meu caso",
    heroVideoLabel: "Consultora Embarpet acompanhando pets no aeroporto",
    heroVideoPause: "Pausar vídeo",
    criteriaLabels: ["Porte", "Rota", "Data"],
    journey: { label: "Vídeo da viagem da Baeta e da Alpargata com a consultora PetLuxo, do embarque à chegada no Canadá", play: "Assistir à viagem com som", pause: "Pausar a viagem", caption: "Baeta e Alpargata, do embarque à chegada no Canadá" },
    journeyRoute: { label: "Trajeto do pet, da casa da família até o encontro", start: "Casa da família", end: "Encontro com a família", present: "Trecho com o consultor ao lado do pet", stops: ["Coleta", "Check-in"] },
    processSplit: {
      validatedTitle: "O que já vem validado",
      validated: [
        { title: "Documentação", copy: "Exigências do destino conferidas na análise do caso" },
        { title: "Modalidade de embarque", copy: "Definida na análise, conforme rota e companhia aérea" },
        { title: "Operação", copy: "Reserva, coleta e embarque com a equipe Embarpet" },
      ],
      addsTitle: "O que o consultor soma",
    },
    frames: { profile: "Perfil do pet", sizes: ["Pequeno", "Médio", "Grande"], status: "Status", inAnalysis: "Na análise", route: "Rota", destination: "Destino", airline: "Companhia aérea", agenda: "Agenda do consultor", consultant: "Consultor" },
    authority: { tripsValue: "+2.000", tripsLabel: "embarques realizados", ratingValue: "4,9", ratingLabel: "avaliação no Google", membership: "Membro IPATA e IATA", aria: "Provas da Embarpet" },
    casesSection: { eyebrow: "Clientes Embarpet", title: "Famílias que já confiaram a viagem do pet à Embarpet", copy: "Pets pequenos que viajaram com o PetLuxo, com uma pessoa da equipe junto no embarque e nos marcos combinados", alts: ["Shih-tzu no colo, no saguão do aeroporto", "Dois cães pequenos no colo, prontos para o embarque", "Gato persa no colo, no aeroporto", "Lulu-da-pomerânia no colo, no check-in do aeroporto", "Bolsa de transporte do pet pronta para o embarque em Guarulhos", "Bolsa de transporte do pet com os documentos da viagem"] },
    faqSection: { eyebrow: "Dúvidas sobre o PetLuxo", title: "Respostas antes de decidir" },
    final: { eyebrow: "Próximo passo", titleLead: "A elegibilidade do PetLuxo", titleHighlight: "começa pela análise da sua rota", copy: "Em poucos passos, reunimos as informações que ajudam a avaliar se o PetLuxo faz sentido para o seu pet e a sua viagem" },
  },
  en: {
    pageNavigation: { why: "Why use a consultant", how: "How it works", eligibility: "Eligibility" }, howCta: "See how it works",
    cta: "Assess my case",
    heroVideoLabel: "Embarpet consultant accompanying pets at the airport",
    heroVideoPause: "Pause video",
    criteriaLabels: ["Size", "Route", "Date"],
    journey: { label: "Video of Baeta and Alpargata's trip with the PetLuxo consultant, from boarding to arrival in Canada", play: "Watch the trip with sound", pause: "Pause the trip", caption: "Baeta and Alpargata, from boarding to arrival in Canada" },
    journeyRoute: { label: "Your pet's route, from the family home to the reunion", start: "Family home", end: "Reunion with the family", present: "Stretch with the consultant beside your pet", stops: ["Pickup", "Check-in"] },
    processSplit: {
      validatedTitle: "What is already validated",
      validated: [
        { title: "Documentation", copy: "Destination requirements checked in the assessment of your case" },
        { title: "Travel option", copy: "Defined in the assessment, according to route and airline" },
        { title: "Logistics", copy: "Booking, pickup and boarding with the Embarpet team" },
      ],
      addsTitle: "What the consultant adds",
    },
    frames: { profile: "Pet profile", sizes: ["Small", "Medium", "Large"], status: "Status", inAnalysis: "In review", route: "Route", destination: "Destination", airline: "Airline", agenda: "Consultant schedule", consultant: "Consultant" },
    authority: { tripsValue: "+2,000", tripsLabel: "pet trips completed", ratingValue: "4.9", ratingLabel: "Google rating", membership: "IPATA and IATA member", aria: "Embarpet credentials" },
    casesSection: { eyebrow: "Embarpet clients", title: "Families who have trusted Embarpet with their pet's trip", copy: "Small pets that traveled with PetLuxo, with a team member by their side at check-in and at the agreed milestones", alts: ["Shih tzu held in the airport hall", "Two small dogs held, ready to board", "Persian cat held at the airport", "Pomeranian held at airport check-in", "Pet carrier ready to board in Guarulhos", "Pet carrier with the travel documents"] },
    faqSection: { eyebrow: "Questions about PetLuxo", title: "Answers before you decide" },
    final: { eyebrow: "Next step", titleLead: "PetLuxo eligibility", titleHighlight: "starts with assessing your route", copy: "In a few steps, we gather the information that helps us assess whether PetLuxo is right for your pet and your trip" },
  },
  es: {
    pageNavigation: { why: "Por qué delegar en un consultor", how: "Cómo funciona", eligibility: "Elegibilidad" }, howCta: "Ver cómo funciona",
    cta: "Evaluar mi caso",
    heroVideoLabel: "Consultora de Embarpet acompañando mascotas en el aeropuerto",
    heroVideoPause: "Pausar video",
    criteriaLabels: ["Tamaño", "Ruta", "Fecha"],
    journey: { label: "Video del viaje de Baeta y Alpargata con la consultora PetLuxo, del embarque a la llegada a Canadá", play: "Ver el viaje con sonido", pause: "Pausar el viaje", caption: "Baeta y Alpargata, del embarque a la llegada a Canadá" },
    journeyRoute: { label: "Trayecto de la mascota, de la casa de la familia al reencuentro", start: "Casa de la familia", end: "Reencuentro con la familia", present: "Tramo con el consultor al lado de la mascota", stops: ["Recogida", "Check-in"] },
    processSplit: {
      validatedTitle: "Lo que ya viene validado",
      validated: [
        { title: "Documentación", copy: "Requisitos del destino revisados en la evaluación del caso" },
        { title: "Modalidad de embarque", copy: "Definida en la evaluación, según la ruta y la aerolínea" },
        { title: "Operación", copy: "Reserva, recogida y embarque con el equipo de Embarpet" },
      ],
      addsTitle: "Lo que suma el consultor",
    },
    frames: { profile: "Perfil de la mascota", sizes: ["Pequeño", "Mediano", "Grande"], status: "Estado", inAnalysis: "En análisis", route: "Ruta", destination: "Destino", airline: "Aerolínea", agenda: "Agenda del consultor", consultant: "Consultor" },
    authority: { tripsValue: "+2.000", tripsLabel: "embarques realizados", ratingValue: "4,9", ratingLabel: "valoración en Google", membership: "Miembro de IPATA e IATA", aria: "Credenciales de Embarpet" },
    casesSection: { eyebrow: "Clientes de Embarpet", title: "Familias que ya confiaron el viaje de su mascota a Embarpet", copy: "Mascotas pequeñas que viajaron con PetLuxo, con una persona del equipo a su lado en el embarque y en los hitos acordados", alts: ["Shih tzu en brazos, en el vestíbulo del aeropuerto", "Dos perros pequeños en brazos, listos para embarcar", "Gato persa en brazos, en el aeropuerto", "Pomerania en brazos, en el check-in del aeropuerto", "Bolso de transporte de la mascota listo para embarcar en Guarulhos", "Bolso de transporte de la mascota con los documentos del viaje"] },
    faqSection: { eyebrow: "Dudas sobre PetLuxo", title: "Respuestas antes de decidir" },
    final: { eyebrow: "Próximo paso", titleLead: "La elegibilidad de PetLuxo", titleHighlight: "empieza por la evaluación de tu ruta", copy: "En pocos pasos, reunimos la información que ayuda a evaluar si PetLuxo tiene sentido para tu mascota y tu viaje" },
  },
  ja: {
    pageNavigation: { why: "コンサルタントに任せる理由", how: "流れ", eligibility: "対象条件" }, howCta: "流れを見る",
    cta: "ケースを相談する",
    heroVideoLabel: "空港でペットに付き添うEmbarpetのコンサルタント",
    heroVideoPause: "動画を一時停止",
    criteriaLabels: ["サイズ", "ルート", "日程"],
    journey: { label: "PetLuxoのコンサルタントが同行したバエタとアルパルガタの渡航動画。出発からカナダ到着まで", play: "音声付きで渡航を見る", pause: "渡航動画を一時停止", caption: "バエタとアルパルガタ、出発からカナダ到着まで" },
    journeyRoute: { label: "ご自宅からご家族との再会までのペットの道のり", start: "ご自宅", end: "ご家族との再会", present: "コンサルタントがペットのそばにいる区間", stops: ["お引き取り", "チェックイン"] },
    processSplit: {
      validatedTitle: "すでに確認済みのこと",
      validated: [
        { title: "書類手続き", copy: "渡航先の条件をケースの確認で点検します" },
        { title: "輸送方法", copy: "ルートと航空会社に合わせて確認の際に決めます" },
        { title: "輸送手配", copy: "予約、お引き取り、搭乗をEmbarpetのチームが担当します" },
      ],
      addsTitle: "コンサルタントが加えること",
    },
    frames: { profile: "ペットの情報", sizes: ["小型", "中型", "大型"], status: "状況", inAnalysis: "確認中", route: "ルート", destination: "渡航先", airline: "航空会社", agenda: "コンサルタントの予定", consultant: "コンサルタント" },
    authority: { tripsValue: "+2,000", tripsLabel: "件の渡航実績", ratingValue: "4.9", ratingLabel: "Google評価", membership: "IPATA・IATA会員", aria: "Embarpetの実績" },
    casesSection: { eyebrow: "Embarpetのお客様", title: "ペットの渡航をEmbarpetに任せたご家族", copy: "PetLuxoで旅した小型のペットたち。搭乗手続きと事前に決めた節目に、スタッフが付き添いました", alts: ["空港ロビーで抱かれたシーズー", "搭乗前に抱かれた2匹の小型犬", "空港で抱かれたペルシャ猫", "空港のチェックインで抱かれたポメラニアン", "グアルーリョスで搭乗準備のできたペット用キャリー", "渡航書類とペット用キャリー"] },
    faqSection: { eyebrow: "PetLuxoについてのご質問", title: "ご検討の前にお答えします" },
    final: { eyebrow: "次のステップ", titleLead: "PetLuxoの対象可否は", titleHighlight: "ルートの確認から始まります", copy: "いくつかの質問にお答えいただくだけで、PetLuxoがペットと渡航計画に合うかを判断するための情報をお預かりします" },
  },
};
