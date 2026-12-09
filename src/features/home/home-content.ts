import type { ContentLocale } from "../../i18n/locale";

/** Fotos da sequência editorial de embarques, na ordem em que aparecem. */
export const embarkationGallerySrcs = [
  "/embarpet-carrossel-checkin-familia.webp",
  "/embarpet-carrossel-miami-golden.webp",
  "/embarpet-carrossel-yorkshire-sala-embarque.webp",
  "/embarpet-carrossel-dubai-abraco.webp",
  "/embarpet-carrossel-buldogue-janela.webp",
  "/embarpet-carrossel-goldens-portao.webp",
  "/embarpet-carrossel-cabine-selfie.webp",
  "/embarpet-carrossel-grupo-saguao.webp",
  "/embarpet-carrossel-casal-cabine.webp",
] as const;
export type EmbarkationGallerySrc = typeof embarkationGallerySrcs[number];

export type HomeCaseId = "leandro-hassum" | "talles-magno" | "alan-franco" | "kiliquinha" | "renato-paiva";
export type HomeModalityId = "cabin" | "luggage" | "cargo" | "emotional";
export type HomeCountryCode = "us" | "pt" | "es" | "it" | "fr" | "de" | "nl" | "ar" | "uy" | "py";
export type HomeRegionId = "eua" | "ue" | "mercosul";

type TextCopy = { title: string; copy: string };
type MetricCopy = { value: string; lineOne: string; lineTwo: string };

export type HomeContent = {
  analysisCta: string;
  lpNavigation: { modalities: string; how: string; stories: string };
  hero: {
    asideLabel: string;
    petsAlt: string;
    videoLabel: string;
    playVideo: string;
    pauseVideo: string;
    posterButtonLabel: string;
    posterAlt: string;
    proofLabel: string;
    trips: MetricCopy;
    rating: MetricCopy;
  };
  marqueeLabel: string;
  galleryAlts: Record<EmbarkationGallerySrc, string>;
  modalities: {
    eyebrow: string;
    title: string;
    copy: string;
    ctaLabel: string;
    items: Record<HomeModalityId, TextCopy & { imageAlt: string }>;
  };
  service: {
    figureLabel: string;
    portraitAlt: string;
    name: string;
    role: string;
    eyebrow: string;
    title: string;
    /** Texto, destaque, texto, destaque, texto. */
    copy: [string, string, string, string, string];
    cta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    copy: string;
    frameworkLabel: string;
    steps: [TextCopy, TextCopy, TextCopy, TextCopy];
  };
  press: {
    eyebrow: string;
    title: string;
    copy: string;
    featureTitle: string;
    featureCopy: string;
    watchFull: string;
    watchButtonLabel: string;
    iframeTitle: string;
    thumbnailAlt: string;
    readArticle: string;
    articles: { pegn: string; catraca: string; visite: string };
  };
  cases: Record<HomeCaseId, { subtitle: string; imageAlt: string }>;
  destinations: {
    subtitle: string;
    title: string;
    description: string;
    sectionLabel: string;
    requirementsTitle: string;
    requirementsCopy: string;
    routeTitle: string;
    routeCopy: string;
    panelTitle: string;
    panelCopy: string;
    otherDestinations: string;
    regions: Record<HomeRegionId, string>;
    countries: Record<HomeCountryCode, string>;
  };
  authority: {
    mosaicLabel: string;
    mainAlt: string;
    cabinAlt: string;
    careAlt: string;
    familyAlt: string;
    reunionAlt: string;
    eyebrow: string;
    title: string;
    copy: string;
    trips: MetricCopy;
    ipataMember: string;
    iataMember: string;
    cta: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    copy: string;
    /** O último item leva o botão da análise grátis (withAnalysisCta). */
    items: Array<{ question: string; answer: string; withAnalysisCta?: boolean }>;
  };
  finalCta: {
    titleBefore: string;
    titleEm: string;
    titleAfter: string;
    copy: string;
    proof: string;
    whatsappLead: string;
    whatsappLink: string;
  };
};

export const homeContent: Record<ContentLocale, HomeContent> = {
  "pt-BR": {
    analysisCta: "Quero minha análise grátis",
    lpNavigation: { modalities: "Modalidades", how: "Como funciona", stories: "Histórias" },
    hero: {
      asideLabel: "Embarpet em operação",
      petsAlt: "Cachorro, gato, coelho, hamster e ave em uma composição sobre viagem internacional de pets",
      videoLabel: "Acompanhamento Embarpet em contexto de viagem",
      playVideo: "Reproduzir vídeo",
      pauseVideo: "Pausar vídeo",
      posterButtonLabel: "Reproduzir vídeo sobre a Embarpet",
      posterAlt: "Thamires Félix apresentando a operação da Embarpet",
      proofLabel: "Mais de dois mil embarques realizados e avaliação 4,9 no Google",
      trips: { value: "+2.000", lineOne: "embarques", lineTwo: "realizados" },
      rating: { value: "4,9", lineOne: "avaliação", lineTwo: "no Google" },
    },
    marqueeLabel: "Embarques realizados pela Embarpet",
    galleryAlts: {
      "/embarpet-carrossel-checkin-familia.webp": "Família com dois filhos e o pet na caixa de transporte no check-in do aeroporto",
      "/embarpet-carrossel-miami-golden.webp": "Casal com um golden retriever de suporte emocional no aeroporto de Miami",
      "/embarpet-carrossel-yorkshire-sala-embarque.webp": "Mãe, filho e um yorkshire na sala de embarque",
      "/embarpet-carrossel-dubai-abraco.webp": "Tutora abraçando o cachorro no aeroporto de Dubai",
      "/embarpet-carrossel-buldogue-janela.webp": "Tutora com o buldogue francês na janela do avião",
      "/embarpet-carrossel-goldens-portao.webp": "Dois golden retrievers no portão de embarque, com aviões ao fundo",
      "/embarpet-carrossel-cabine-selfie.webp": "Tutora com o cachorro encostado no rosto dentro do avião",
      "/embarpet-carrossel-grupo-saguao.webp": "Grupo com dois cachorros no saguão do aeroporto antes do check-in",
      "/embarpet-carrossel-casal-cabine.webp": "Casal com o cachorro no colo dentro do avião",
    },
    modalities: {
      eyebrow: "A decisão começa pela rota",
      title: "Entenda como seu pet pode viajar de avião",
      copy: "Cabine, bagagem acompanhada, compartimento de cargas e suporte emocional funcionam de maneiras diferentes. Conheça cada modalidade antes de avaliarmos qual pode fazer sentido para o seu pet, a sua rota e a sua família.",
      ctaLabel: "Avaliar modalidade",
      items: {
        cabin: { title: "Viagem na cabine", copy: "Seu pet viaja com você dentro da cabine, acomodado em uma bolsa ou caixa aprovada pela companhia aérea. É a alternativa que mantém vocês mais próximos durante o voo quando porte, peso e rota atendem aos critérios.", imageAlt: "Cachorro pequeno dentro de uma bolsa de transporte na cabine do avião, olhando para a janela" },
        luggage: { title: "Bagagem acompanhada", copy: "Seu pet embarca no mesmo voo que você, em uma caixa de transporte adequada, e segue no compartimento apropriado da aeronave. Organizamos os requisitos para que pet e família cumpram o itinerário de forma coordenada.", imageAlt: "Cachorro dentro de uma caixa de transporte rígida em um saguão de check-in de aeroporto" },
        cargo: { title: "Compartimento de cargas", copy: "Uma operação aérea dedicada ao transporte de animais vivos, com reserva, documentação e logística próprias. É uma alternativa flexível para diferentes portes e rotas e pode tornar a jornada mais prática e econômica.", imageAlt: "Cachorro dentro de uma caixa de transporte aprovada sendo posicionada na pista, com o avião ao fundo" },
        emotional: { title: "Suporte emocional", copy: "Uma possibilidade para casos com necessidade comprovada de apoio emocional, sujeita às regras da companhia e às autorizações aplicáveis. Avaliamos a documentação e orientamos cada etapa para um embarque responsável.", imageAlt: "Cachorro usando colete de suporte emocional sendo acariciado em uma sala de embarque" },
      },
    },
    service: {
      figureLabel: "Thamires Félix, cofundadora da Embarpet",
      portraitAlt: "Thamires Félix, cofundadora da Embarpet",
      name: "Thamires Félix",
      role: "Cofundadora da Embarpet",
      eyebrow: "Equipe própria em Guarulhos",
      title: "Quem cuida do seu pet tem nome e endereço",
      copy: ["À frente da Embarpet, Thamires conecta ", "atendimento, documentação e operação", " para transformar uma jornada complexa em próximos passos claros. Hoje lidera a ", "equipe da base de Guarulhos", ", dedicada a planejar cada embarque com o cuidado que o seu pet merece."],
      cta: "Conhecer a equipe Embarpet",
    },
    process: {
      eyebrow: "Método Embarpet",
      title: "Você conta a rota. A gente cuida do resto, até o embarque",
      copy: "Conectamos rota, perfil do pet, exigências e operação para que cada decisão tenha contexto antes de virar próximo passo.",
      frameworkLabel: "As quatro etapas da metodologia Embarpet",
      steps: [
        { title: "Entendemos a viagem", copy: "Origem, destino, prazo e o perfil do pet" },
        { title: "Desenhamos o plano", copy: "Possibilidades e cronograma para a família" },
        { title: "Preparamos as etapas", copy: "Documentação e orientações do seu caso" },
        { title: "Acompanhamos a operação", copy: "Marcos definidos até o próximo encontro" },
      ],
    },
    press: {
      eyebrow: "Na mídia",
      title: "Quem embarca pets todo dia é chamado para explicar o setor",
      copy: "Reportagens e conversas que traduzem, para famílias e para o mercado, o que muda em cada jornada internacional.",
      featureTitle: "Thamires fala sobre os bastidores de uma viagem internacional com pets",
      featureCopy: "Uma conversa sobre decisão, planejamento e o cuidado necessário para transformar regras em uma jornada possível.",
      watchFull: "Assistir completo",
      watchButtonLabel: "Assistir Thamires no YouTube",
      iframeTitle: "Thamires Félix em podcast",
      thumbnailAlt: "Thamires em participação no podcast",
      readArticle: "Ler matéria",
      articles: {
        pegn: "Empreendedorismo feminino e o crescimento da Embarpet",
        catraca: "Regras para viajar de avião com animais exóticos",
        visite: "Tipos de embarque para pets explicados por quem opera",
      },
    },
    cases: {
      "leandro-hassum": { subtitle: "Brasil → Estados Unidos", imageAlt: "Leandro Hassum e equipe Embarpet no aeroporto" },
      "talles-magno": { subtitle: "Brasil → Estados Unidos", imageAlt: "Tutor com pet em Nova York" },
      "alan-franco": { subtitle: "Brasil → Estados Unidos", imageAlt: "Documentação para viagem com pet" },
      kiliquinha: { subtitle: "Brasil → Estados Unidos", imageAlt: "Vídeo da Kiliquinha em contexto de viagem" },
      "renato-paiva": { subtitle: "Jornada internacional com a Embarpet", imageAlt: "Renato Paiva com a equipe Embarpet" },
    },
    destinations: {
      subtitle: "O destino define os próximos passos",
      title: "Para qual país você pretende levar seu pet?",
      description: "Cada país exige documentos, prazos e procedimentos próprios para a entrada de animais. Escolha o destino para iniciarmos a leitura da rota e entendermos o que precisa ser planejado para a viagem.",
      sectionLabel: "Destinos internacionais",
      requirementsTitle: "Exigências do destino",
      requirementsCopy: "Documentos e prazos mudam em cada país.",
      routeTitle: "Análise da rota",
      routeCopy: "Destino, perfil do pet e operação avaliados em conjunto.",
      panelTitle: "Selecione o país de destino",
      panelCopy: "Essa escolha inicia a análise da viagem.",
      otherDestinations: "Outros destinos",
      regions: { eua: "Estados Unidos", ue: "União Europeia", mercosul: "Mercosul" },
      countries: { us: "Estados Unidos", pt: "Portugal", es: "Espanha", it: "Itália", fr: "França", de: "Alemanha", nl: "Países Baixos", ar: "Argentina", uy: "Uruguai", py: "Paraguai" },
    },
    authority: {
      mosaicLabel: "Momentos reais de embarques internacionais realizados pela Embarpet",
      mainAlt: "Pet em viagem internacional diante de um destino icônico",
      cabinAlt: "Pet em cabine durante uma viagem internacional",
      careAlt: "Tutor com pet em momento de cuidado",
      familyAlt: "Família e pet aproveitando o destino",
      reunionAlt: "Tutora com pet em momento de encontro",
      eyebrow: "Histórias de famílias atendidas",
      title: "Famílias que já levaram o pet para outro país com a Embarpet",
      copy: "Cada rota combina requisitos, prazo, documentação, companhia aérea e perfil do pet. Essa leitura integrada transforma informação em um plano possível.",
      trips: { value: "+2.000", lineOne: "embarques", lineTwo: "realizados" },
      ipataMember: "Membro IPATA",
      iataMember: "Membro IATA",
      cta: "Conheça nossa história",
    },
    faq: {
      eyebrow: "Dúvidas frequentes",
      title: "Perguntas frequentes sobre levar o pet para o exterior",
      copy: "Respostas diretas da equipe da Embarpet para o que mais pesa na decisão de quem vai viajar ou se mudar com o pet.",
      items: [
        { question: "Como levar meu cachorro para Portugal ou outro país?", answer: "O primeiro passo é analisar a rota: destino, data da viagem, porte e raça do pet. A Embarpet faz essa análise grátis, indica se ele vai na cabine, como bagagem acompanhada ou no compartimento de cargas, e organiza a documentação com você até o embarque no aeroporto de Guarulhos (GRU)." },
        { question: "Meu pet pode ir na cabine do avião?", answer: "Depende do peso do pet junto com a caixa de transporte, da companhia aérea e do destino. Cada companhia tem o seu limite, e nem toda rota internacional aceita pet na cabine. A Embarpet confere essas regras na análise grátis, antes de você comprar a passagem, e mostra as outras formas de viagem se a cabine não der." },
        { question: "Quanto tempo antes devo começar a preparar a viagem do pet?", answer: "Assim que a data da mudança estiver definida. O prazo depende do destino, porque cada país tem as suas exigências de vacinas, exames e documentos. Na análise grátis da rota, a Embarpet calcula o prazo da sua viagem e diz se a data que você tem é suficiente para cumprir todas as etapas." },
        { question: "A análise da Embarpet tem custo?", answer: "Não, a análise da rota é grátis. Você informa origem, destino, data e o perfil do pet, e a equipe da Embarpet responde no WhatsApp em até 2 horas, em horário comercial. O pacote completo da viagem é feito sob orçamento, depois que você já entendeu o plano para a sua rota." },
        { question: "Quanto custa levar meu pet para o exterior?", answer: "O valor depende da rota, por isso a Embarpet não tem tabela de preço: cada viagem recebe um orçamento próprio depois da análise grátis. O que mais pesa no valor é o destino, o tamanho do pet, a forma de viagem (cabine, bagagem acompanhada ou cargas) e a companhia aérea escolhida." },
        { question: "Quem fica com meu pet no aeroporto?", answer: "No aeroporto de Guarulhos (GRU), a equipe própria da Embarpet acompanha o seu pet no embarque, em pessoa, a partir da base ao lado do aeroporto. Ninguém viaja junto no porão (deck inferior): durante o voo, quem cuida dele é a companhia aérea, e a Embarpet acompanha cada etapa até confirmar a chegada." },
        { question: "Moro fora de São Paulo, vocês atendem?", answer: "Você pode pedir a análise de qualquer cidade, porque ela é feita pelo WhatsApp. A base própria da Embarpet fica em Guarulhos (GRU), onde a equipe acompanha o embarque em pessoa. Se você mora longe, a análise mostra como o seu pet chega até lá, por exemplo com um voo nacional de conexão." },
        { question: "O que acontece depois que envio o formulário?", answer: "A equipe da Embarpet recebe a rota do seu pet e chama você no WhatsApp em até 2 horas, em horário comercial. Na conversa, ela explica o que o destino exige, o prazo e a melhor forma de viagem para o seu pet. Se você quiser seguir, recebe uma proposta com tudo o que o pacote completo inclui.", withAnalysisCta: true },
      ],
    },
    finalCta: {
      titleBefore: "A dúvida que sobrou, a gente responde ",
      titleEm: "olhando o caso do seu pet.",
      titleAfter: "",
      copy: "Conte origem, destino e o perfil do seu pet. Nossa equipe avalia documentos, prazos e a melhor forma de embarque antes de qualquer decisão.",
      proof: "+2.000 embarques realizados · Membro IATA e IPATA",
      whatsappLead: "Prefere conversar antes?",
      whatsappLink: "Falar com a equipe no WhatsApp",
    },
  },

  en: {
    analysisCta: "Get my free assessment",
    lpNavigation: { modalities: "Travel options", how: "How it works", stories: "Stories" },
    hero: {
      asideLabel: "Embarpet at work",
      petsAlt: "A dog, cat, rabbit, hamster and bird in an illustration about international pet travel",
      videoLabel: "Embarpet supporting a pet during a trip",
      playVideo: "Play video",
      pauseVideo: "Pause video",
      posterButtonLabel: "Play the video about Embarpet",
      posterAlt: "Thamires Félix introducing how Embarpet works",
      proofLabel: "More than two thousand pet journeys completed and a 4.9 rating on Google",
      trips: { value: "2,000+", lineOne: "journeys", lineTwo: "completed" },
      rating: { value: "4.9", lineOne: "rating", lineTwo: "on Google" },
    },
    marqueeLabel: "Pet journeys handled by Embarpet",
    galleryAlts: {
      "/embarpet-carrossel-checkin-familia.webp": "Family with two kids and their pet in a travel crate at airport check-in",
      "/embarpet-carrossel-miami-golden.webp": "Couple with an emotional support golden retriever at Miami airport",
      "/embarpet-carrossel-yorkshire-sala-embarque.webp": "Mother, son and a Yorkshire terrier in the departure lounge",
      "/embarpet-carrossel-dubai-abraco.webp": "Owner hugging her dog at Dubai airport",
      "/embarpet-carrossel-buldogue-janela.webp": "Owner holding her French bulldog by the airplane window",
      "/embarpet-carrossel-goldens-portao.webp": "Two golden retrievers at the boarding gate, with planes behind them",
      "/embarpet-carrossel-cabine-selfie.webp": "Owner cheek to cheek with her dog on board the plane",
      "/embarpet-carrossel-grupo-saguao.webp": "Group with two dogs in the airport hall before check-in",
      "/embarpet-carrossel-casal-cabine.webp": "Couple with their dog on their lap on board the plane",
    },
    modalities: {
      eyebrow: "The decision starts with the route",
      title: "How your pet can travel by air",
      copy: "In-cabin, checked baggage (accompanied), air cargo and emotional support each work differently. Get to know each option before we assess which one may suit your pet, your route and your family.",
      ctaLabel: "Explore this option",
      items: {
        cabin: { title: "In-cabin travel", copy: "Your pet flies with you in the cabin, in a bag or carrier approved by the airline. It keeps you closest during the flight when size, weight and route meet the criteria.", imageAlt: "Small dog in a travel bag in the aircraft cabin, looking out of the window" },
        luggage: { title: "Checked baggage (accompanied)", copy: "Your pet boards the same flight as you, in a suitable travel crate, and travels in the appropriate compartment of the aircraft. We organize the requirements so that pet and family follow the itinerary together.", imageAlt: "Dog inside a rigid travel crate in an airport check-in hall" },
        cargo: { title: "Air cargo", copy: "A dedicated air operation for transporting live animals, with its own booking, documentation and logistics. It is a flexible option for different sizes and routes and can make the journey more practical and cost-effective.", imageAlt: "Dog inside an approved travel crate being positioned on the tarmac, with the aircraft in the background" },
        emotional: { title: "Emotional support", copy: "An option for cases with a documented need for emotional support, subject to airline rules and the applicable authorizations. We review the documentation and guide each step toward a responsible departure.", imageAlt: "Dog wearing an emotional support vest being petted in a departure lounge" },
      },
    },
    service: {
      figureLabel: "Thamires Félix, co-founder of Embarpet",
      portraitAlt: "Thamires Félix, co-founder of Embarpet",
      name: "Thamires Félix",
      role: "Co-founder of Embarpet",
      eyebrow: "Our own team in Guarulhos",
      title: "The people caring for your pet have names and an address",
      copy: ["At the head of Embarpet, Thamires brings together ", "client care, documentation and operations", " to turn a complex journey into clear next steps. Today she leads the ", "team at the Guarulhos base", ", dedicated to planning every departure with the care your pet deserves."],
      cta: "Meet the Embarpet team",
    },
    process: {
      eyebrow: "The Embarpet method",
      title: "You tell us the route. We handle the rest, up to boarding",
      copy: "We connect the route, your pet’s profile, the requirements and the operation so that every decision has context before it becomes a next step.",
      frameworkLabel: "The four steps of the Embarpet method",
      steps: [
        { title: "We understand the trip", copy: "Origin, destination, timing and your pet’s profile" },
        { title: "We design the plan", copy: "Options and a timeline for your family" },
        { title: "We prepare each step", copy: "Documentation and guidance for your case" },
        { title: "We follow the operation", copy: "Clear milestones until you are reunited" },
      ],
    },
    press: {
      eyebrow: "In the media",
      title: "The team that flies pets every day is asked to explain the industry",
      copy: "Reports and conversations that explain to families, and to the industry, what changes in each international journey.",
      featureTitle: "Thamires on what happens behind the scenes of an international trip with pets",
      featureCopy: "A conversation about decisions, planning and the care it takes to turn rules into a journey that works.",
      watchFull: "Watch the full video",
      watchButtonLabel: "Watch Thamires on YouTube (in Portuguese)",
      iframeTitle: "Thamires Félix on a podcast",
      thumbnailAlt: "Thamires as a guest on a podcast",
      readArticle: "Read article (in Portuguese)",
      articles: {
        pegn: "Women entrepreneurs and the growth of Embarpet",
        catraca: "Rules for flying with exotic animals",
        visite: "Pet travel options explained by people who run them",
      },
    },
    cases: {
      "leandro-hassum": { subtitle: "Brazil → United States", imageAlt: "Leandro Hassum and the Embarpet team at the airport" },
      "talles-magno": { subtitle: "Brazil → United States", imageAlt: "Pet owner with their pet in New York" },
      "alan-franco": { subtitle: "Brazil → United States", imageAlt: "Documents for traveling with a pet" },
      kiliquinha: { subtitle: "Brazil → United States", imageAlt: "Video of Kiliquinha during her trip" },
      "renato-paiva": { subtitle: "An international journey with Embarpet", imageAlt: "Renato Paiva with the Embarpet team" },
    },
    destinations: {
      subtitle: "The destination shapes the next steps",
      title: "Which country are you taking your pet to?",
      description: "Every country has its own documents, timelines and procedures for bringing in animals. Choose the destination so we can start reviewing the route and understand what needs to be planned for the trip.",
      sectionLabel: "International destinations",
      requirementsTitle: "Destination requirements",
      requirementsCopy: "Documents and timelines vary by country.",
      routeTitle: "Route review",
      routeCopy: "Destination, pet profile and operation reviewed together.",
      panelTitle: "Select the destination country",
      panelCopy: "This choice starts your trip assessment.",
      otherDestinations: "Other destinations",
      regions: { eua: "United States", ue: "European Union", mercosul: "Mercosur" },
      countries: { us: "United States", pt: "Portugal", es: "Spain", it: "Italy", fr: "France", de: "Germany", nl: "Netherlands", ar: "Argentina", uy: "Uruguay", py: "Paraguay" },
    },
    authority: {
      mosaicLabel: "Real moments from international pet journeys handled by Embarpet",
      mainAlt: "Pet on an international trip in front of an iconic landmark",
      cabinAlt: "Pet in the cabin during an international trip",
      careAlt: "Pet owner caring for their pet",
      familyAlt: "Family and pet enjoying their destination",
      reunionAlt: "Pet owner reunited with her pet",
      eyebrow: "Stories from families we helped",
      title: "Families who already moved abroad with their pet and Embarpet",
      copy: "Every route combines requirements, timing, documentation, airline and your pet’s profile. Reading them together turns information into a workable plan.",
      trips: { value: "2,000+", lineOne: "journeys", lineTwo: "completed" },
      ipataMember: "IPATA member",
      iataMember: "IATA member",
      cta: "Read our story",
    },
    faq: {
      eyebrow: "Common questions",
      title: "Frequently asked questions about taking your pet abroad",
      copy: "Straight answers from the Embarpet team to what matters most when you are travelling or moving abroad with your pet.",
      items: [
        { question: "How do I take my dog to Portugal or another country?", answer: "The first step is a route assessment: destination, travel date, size and breed. Embarpet does this assessment for free, tells you whether your pet can fly in the cabin, as accompanied checked baggage or in air cargo, and organizes the paperwork with you until boarding at Guarulhos airport (GRU) in São Paulo." },
        { question: "Can my pet fly in the cabin?", answer: "It depends on your pet's weight together with the carrier, the airline and the destination. Each airline sets its own limit, and not every international route accepts pets in the cabin. Embarpet checks these rules in the free assessment, before you buy your ticket, and shows you the other ways to travel if the cabin is not an option." },
        { question: "How far in advance should I start preparing my pet's trip?", answer: "As soon as your moving date is set. The lead time depends on the destination, because each country has its own vaccine, test and document requirements. In the free route assessment, Embarpet works out the timeline for your trip and tells you whether the date you have is enough to complete every step." },
        { question: "Does the Embarpet assessment cost anything?", answer: "No, the route assessment is free. You share the origin, destination, date and your pet's profile, and the Embarpet team replies on WhatsApp within 2 hours during business hours. The full travel package is quoted separately, once you already understand the plan for your route." },
        { question: "How much does it cost to take my pet abroad?", answer: "The price depends on the route, so Embarpet has no public price list: each trip gets its own quote after the free assessment. What weighs most on the price is the destination, your pet's size, the travel option (cabin, accompanied baggage or air cargo) and the airline you choose." },
        { question: "Who looks after my pet at the airport?", answer: "At Guarulhos airport (GRU), Embarpet's own team is with your pet at boarding, in person, working from its base next to the airport. No one travels with your pet in the lower deck: during the flight, the airline takes care of it, and Embarpet follows each step until arrival is confirmed." },
        { question: "I don't live in São Paulo. Can you still help?", answer: "You can request the assessment from any city, because it happens on WhatsApp. Embarpet's own base is at Guarulhos airport (GRU), where the team handles boarding in person. If you live far away, the assessment shows how your pet can get there, for example on a domestic connecting flight." },
        { question: "What happens after I send the form?", answer: "The Embarpet team receives your pet's route and contacts you on WhatsApp within 2 hours during business hours. In that conversation, the team explains what the destination requires, the timeline and the best way for your pet to travel. If you want to go ahead, you receive a proposal with everything the full package includes.", withAnalysisCta: true },
      ],
    },
    finalCta: {
      titleBefore: "Still have a question? We answer it ",
      titleEm: "by looking at your pet’s case.",
      titleAfter: "",
      copy: "Tell us the origin, destination and your pet’s profile. Our team reviews documents, timelines and the best way to fly before any decision.",
      proof: "2,000+ trips completed · IATA and IPATA member",
      whatsappLead: "Prefer to talk first?",
      whatsappLink: "Chat with the team on WhatsApp",
    },
  },

  es: {
    analysisCta: "Quiero mi análisis gratis",
    lpNavigation: { modalities: "Modalidades", how: "Cómo funciona", stories: "Historias" },
    hero: {
      asideLabel: "Embarpet en operación",
      petsAlt: "Perro, gato, conejo, hámster y ave en una composición sobre viajes internacionales con mascotas",
      videoLabel: "Acompañamiento de Embarpet durante un viaje",
      playVideo: "Reproducir video",
      pauseVideo: "Pausar video",
      posterButtonLabel: "Reproducir el video sobre Embarpet",
      posterAlt: "Thamires Félix presentando la operación de Embarpet",
      proofLabel: "Más de dos mil embarques realizados y valoración de 4,9 en Google",
      trips: { value: "+2.000", lineOne: "embarques", lineTwo: "realizados" },
      rating: { value: "4,9", lineOne: "valoración", lineTwo: "en Google" },
    },
    marqueeLabel: "Embarques realizados por Embarpet",
    galleryAlts: {
      "/embarpet-carrossel-checkin-familia.webp": "Familia con dos niños y su mascota en la caja de transporte en el check-in del aeropuerto",
      "/embarpet-carrossel-miami-golden.webp": "Pareja con un golden retriever de apoyo emocional en el aeropuerto de Miami",
      "/embarpet-carrossel-yorkshire-sala-embarque.webp": "Madre, hijo y un yorkshire en la sala de embarque",
      "/embarpet-carrossel-dubai-abraco.webp": "Tutora abrazando a su perro en el aeropuerto de Dubái",
      "/embarpet-carrossel-buldogue-janela.webp": "Tutora con su bulldog francés junto a la ventanilla del avión",
      "/embarpet-carrossel-goldens-portao.webp": "Dos golden retrievers en la puerta de embarque, con aviones al fondo",
      "/embarpet-carrossel-cabine-selfie.webp": "Tutora mejilla con mejilla con su perro dentro del avión",
      "/embarpet-carrossel-grupo-saguao.webp": "Grupo con dos perros en el vestíbulo del aeropuerto antes del check-in",
      "/embarpet-carrossel-casal-cabine.webp": "Pareja con su perro en el regazo dentro del avión",
    },
    modalities: {
      eyebrow: "La decisión empieza por la ruta",
      title: "Cómo puede viajar tu mascota en avión",
      copy: "En cabina, equipaje acompañado, carga aérea y apoyo emocional funcionan de maneras distintas. Conoce cada modalidad antes de que evaluemos cuál puede tener sentido para tu mascota, tu ruta y tu familia.",
      ctaLabel: "Evaluar modalidad",
      items: {
        cabin: { title: "Viaje en cabina", copy: "Tu mascota viaja contigo dentro de la cabina, en un bolso o transportín aprobado por la aerolínea. Es la opción que los mantiene más cerca durante el vuelo cuando el tamaño, el peso y la ruta cumplen los criterios.", imageAlt: "Perro pequeño dentro de un bolso de transporte en la cabina del avión, mirando por la ventanilla" },
        luggage: { title: "Equipaje acompañado", copy: "Tu mascota embarca en el mismo vuelo que tú, en un transportín adecuado, y viaja en el compartimento apropiado de la aeronave. Organizamos los requisitos para que mascota y familia cumplan el itinerario de forma coordinada.", imageAlt: "Perro dentro de un transportín rígido en el área de check-in de un aeropuerto" },
        cargo: { title: "Carga aérea", copy: "Una operación aérea dedicada al transporte de animales vivos, con reserva, documentación y logística propias. Es una opción flexible para distintos tamaños y rutas y puede hacer el viaje más práctico y económico.", imageAlt: "Perro dentro de un transportín aprobado colocado en la pista, con el avión al fondo" },
        emotional: { title: "Apoyo emocional", copy: "Una posibilidad para casos con necesidad acreditada de apoyo emocional, sujeta a las reglas de la aerolínea y a las autorizaciones aplicables. Revisamos la documentación y orientamos cada etapa para un embarque responsable.", imageAlt: "Perro con chaleco de apoyo emocional recibiendo caricias en una sala de embarque" },
      },
    },
    service: {
      figureLabel: "Thamires Félix, cofundadora de Embarpet",
      portraitAlt: "Thamires Félix, cofundadora de Embarpet",
      name: "Thamires Félix",
      role: "Cofundadora de Embarpet",
      eyebrow: "Equipo propio en Guarulhos",
      title: "Quien cuida a tu mascota tiene nombre y dirección",
      copy: ["Al frente de Embarpet, Thamires une ", "atención, documentación y operación", " para convertir un proceso complejo en próximos pasos claros. Hoy lidera el ", "equipo de la base de Guarulhos", ", dedicado a planificar cada embarque con el cuidado que tu mascota merece."],
      cta: "Conocer al equipo Embarpet",
    },
    process: {
      eyebrow: "Método Embarpet",
      title: "Tú nos cuentas la ruta. Nosotros nos ocupamos del resto, hasta el embarque",
      copy: "Conectamos ruta, perfil de la mascota, requisitos y operación para que cada decisión tenga contexto antes de convertirse en el próximo paso.",
      frameworkLabel: "Las cuatro etapas del método Embarpet",
      steps: [
        { title: "Entendemos el viaje", copy: "Origen, destino, plazo y perfil de la mascota" },
        { title: "Diseñamos el plan", copy: "Opciones y cronograma para la familia" },
        { title: "Preparamos las etapas", copy: "Documentación y orientación para tu caso" },
        { title: "Acompañamos la operación", copy: "Hitos definidos hasta el reencuentro" },
      ],
    },
    press: {
      eyebrow: "En los medios",
      title: "Quien embarca mascotas todos los días es llamado a explicar el sector",
      copy: "Reportajes y conversaciones que explican, a las familias y al mercado, lo que cambia en cada viaje internacional.",
      featureTitle: "Thamires habla sobre lo que hay detrás de un viaje internacional con mascotas",
      featureCopy: "Una conversación sobre decisiones, planificación y el cuidado necesario para convertir las reglas en un viaje posible.",
      watchFull: "Ver completo",
      watchButtonLabel: "Ver a Thamires en YouTube (en portugués)",
      iframeTitle: "Thamires Félix en un pódcast",
      thumbnailAlt: "Thamires como invitada en un pódcast",
      readArticle: "Leer nota (en portugués)",
      articles: {
        pegn: "Emprendimiento femenino y el crecimiento de Embarpet",
        catraca: "Reglas para viajar en avión con animales exóticos",
        visite: "Tipos de embarque para mascotas explicados por quienes los operan",
      },
    },
    cases: {
      "leandro-hassum": { subtitle: "Brasil → Estados Unidos", imageAlt: "Leandro Hassum y el equipo Embarpet en el aeropuerto" },
      "talles-magno": { subtitle: "Brasil → Estados Unidos", imageAlt: "Tutor con su mascota en Nueva York" },
      "alan-franco": { subtitle: "Brasil → Estados Unidos", imageAlt: "Documentación para viajar con mascota" },
      kiliquinha: { subtitle: "Brasil → Estados Unidos", imageAlt: "Video de Kiliquinha durante su viaje" },
      "renato-paiva": { subtitle: "Un viaje internacional con Embarpet", imageAlt: "Renato Paiva con el equipo Embarpet" },
    },
    destinations: {
      subtitle: "El destino define los próximos pasos",
      title: "¿A qué país quieres llevar a tu mascota?",
      description: "Cada país exige documentos, plazos y procedimientos propios para el ingreso de animales. Elige el destino para que empecemos a revisar la ruta y entender qué hay que planificar para el viaje.",
      sectionLabel: "Destinos internacionales",
      requirementsTitle: "Requisitos del destino",
      requirementsCopy: "Los documentos y plazos cambian en cada país.",
      routeTitle: "Análisis de la ruta",
      routeCopy: "Destino, perfil de la mascota y operación evaluados en conjunto.",
      panelTitle: "Selecciona el país de destino",
      panelCopy: "Esta elección inicia el análisis del viaje.",
      otherDestinations: "Otros destinos",
      regions: { eua: "Estados Unidos", ue: "Unión Europea", mercosul: "Mercosur" },
      countries: { us: "Estados Unidos", pt: "Portugal", es: "España", it: "Italia", fr: "Francia", de: "Alemania", nl: "Países Bajos", ar: "Argentina", uy: "Uruguay", py: "Paraguay" },
    },
    authority: {
      mosaicLabel: "Momentos reales de embarques internacionales realizados por Embarpet",
      mainAlt: "Mascota en un viaje internacional frente a un destino emblemático",
      cabinAlt: "Mascota en cabina durante un viaje internacional",
      careAlt: "Tutor cuidando a su mascota",
      familyAlt: "Familia y mascota disfrutando del destino",
      reunionAlt: "Tutora reencontrándose con su mascota",
      eyebrow: "Historias de familias atendidas",
      title: "Familias que ya llevaron a su mascota a otro país con Embarpet",
      copy: "Cada ruta combina requisitos, plazo, documentación, aerolínea y perfil de la mascota. Esa lectura integrada convierte la información en un plan posible.",
      trips: { value: "+2.000", lineOne: "embarques", lineTwo: "realizados" },
      ipataMember: "Miembro de IPATA",
      iataMember: "Miembro de IATA",
      cta: "Conoce nuestra historia",
    },
    faq: {
      eyebrow: "Dudas frecuentes",
      title: "Preguntas frecuentes sobre llevar a tu mascota al exterior",
      copy: "Respuestas directas del equipo de Embarpet a lo que más pesa al decidir viajar o mudarte con tu mascota.",
      items: [
        { question: "¿Cómo llevar a mi perro a Portugal o a otro país?", answer: "El primer paso es analizar la ruta: destino, fecha del viaje, tamaño y raza de la mascota. Embarpet hace este análisis gratis, indica si puede ir en cabina, como equipaje acompañado o en carga aérea, y organiza la documentación contigo hasta el embarque en el aeropuerto de Guarulhos (GRU), en São Paulo." },
        { question: "¿Mi mascota puede viajar en la cabina del avión?", answer: "Depende del peso de la mascota junto con el transportín, de la aerolínea y del destino. Cada aerolínea tiene su propio límite, y no toda ruta internacional acepta mascotas en cabina. Embarpet revisa estas reglas en el análisis gratis, antes de que compres el pasaje, y te muestra las otras formas de viajar si la cabina no es posible." },
        { question: "¿Con cuánto tiempo de antelación debo preparar el viaje de mi mascota?", answer: "En cuanto tengas definida la fecha de la mudanza. El plazo depende del destino, porque cada país tiene sus propias exigencias de vacunas, exámenes y documentos. En el análisis gratis de la ruta, Embarpet calcula el plazo de tu viaje y te dice si la fecha que tienes alcanza para cumplir todas las etapas." },
        { question: "¿El análisis de Embarpet tiene costo?", answer: "No, el análisis de la ruta es gratis. Nos cuentas el origen, el destino, la fecha y el perfil de tu mascota, y el equipo de Embarpet responde por WhatsApp en hasta 2 horas, en horario comercial. El paquete completo del viaje se cotiza aparte, cuando ya entiendes el plan para tu ruta." },
        { question: "¿Cuánto cuesta llevar a mi mascota al exterior?", answer: "El valor depende de la ruta, por eso Embarpet no tiene una tabla de precios: cada viaje recibe su propio presupuesto después del análisis gratis. Lo que más influye en el valor es el destino, el tamaño de la mascota, la forma de viaje (cabina, equipaje acompañado o carga) y la aerolínea elegida." },
        { question: "¿Quién se queda con mi mascota en el aeropuerto?", answer: "En el aeropuerto de Guarulhos (GRU), el equipo propio de Embarpet acompaña a tu mascota en el embarque, en persona, desde su base al lado del aeropuerto. Nadie viaja con ella en la bodega: durante el vuelo la cuida la aerolínea, y Embarpet sigue cada etapa hasta confirmar la llegada." },
        { question: "No vivo en São Paulo, ¿me pueden atender?", answer: "Puedes pedir el análisis desde cualquier ciudad, porque se hace por WhatsApp. La base propia de Embarpet está en Guarulhos (GRU), donde el equipo acompaña el embarque en persona. Si vives lejos, el análisis muestra cómo llega tu mascota hasta allí, por ejemplo con un vuelo nacional de conexión." },
        { question: "¿Qué pasa después de enviar el formulario?", answer: "El equipo de Embarpet recibe la ruta de tu mascota y te escribe por WhatsApp en hasta 2 horas, en horario comercial. En la conversación te explica qué exige el destino, el plazo y la mejor forma de viaje para tu mascota. Si quieres seguir, recibes una propuesta con todo lo que incluye el paquete completo.", withAnalysisCta: true },
      ],
    },
    finalCta: {
      titleBefore: "¿Te quedó alguna duda? La respondemos ",
      titleEm: "mirando el caso de tu mascota.",
      titleAfter: "",
      copy: "Cuéntanos origen, destino y el perfil de tu mascota. Nuestro equipo evalúa documentos, plazos y la mejor forma de embarque antes de cualquier decisión.",
      proof: "+2.000 embarques realizados · Miembro de IATA e IPATA",
      whatsappLead: "¿Prefieres conversar antes?",
      whatsappLink: "Hablar con el equipo por WhatsApp",
    },
  },

  ja: {
    analysisCta: "無料診断を受ける",
    lpNavigation: { modalities: "輸送方法", how: "ご利用の流れ", stories: "お客様の事例" },
    hero: {
      asideLabel: "Embarpetの業務の様子",
      petsAlt: "ペットの海外渡航をテーマにした犬、猫、ウサギ、ハムスター、鳥のイラスト",
      videoLabel: "渡航中のペットをサポートするEmbarpet",
      playVideo: "動画を再生",
      pauseVideo: "動画を一時停止",
      posterButtonLabel: "Embarpetの紹介動画を再生",
      posterAlt: "Embarpetの業務を紹介するThamires Félix",
      proofLabel: "2,000件以上の渡航実績とGoogleでの評価4.9",
      trips: { value: "2,000+", lineOne: "件の", lineTwo: "渡航実績" },
      rating: { value: "4.9", lineOne: "Googleでの", lineTwo: "評価" },
    },
    marqueeLabel: "Embarpetがサポートした渡航",
    galleryAlts: {
      "/embarpet-carrossel-checkin-familia.webp": "空港のチェックインで、2人の子どもと輸送用クレートに入ったペットを連れた家族",
      "/embarpet-carrossel-miami-golden.webp": "マイアミ空港で、エモーショナルサポートのゴールデンレトリバーと一緒のカップル",
      "/embarpet-carrossel-yorkshire-sala-embarque.webp": "搭乗ラウンジで母親と息子、ヨークシャーテリア",
      "/embarpet-carrossel-dubai-abraco.webp": "ドバイ空港で愛犬を抱きしめる飼い主",
      "/embarpet-carrossel-buldogue-janela.webp": "機内の窓際でフレンチブルドッグを抱く飼い主",
      "/embarpet-carrossel-goldens-portao.webp": "飛行機を背に、搭乗口にいる2頭のゴールデンレトリバー",
      "/embarpet-carrossel-cabine-selfie.webp": "機内で愛犬と頬を寄せ合う飼い主",
      "/embarpet-carrossel-grupo-saguao.webp": "チェックイン前、空港ロビーで2匹の犬と一緒のグループ",
      "/embarpet-carrossel-casal-cabine.webp": "機内で愛犬をひざに乗せたカップル",
    },
    modalities: {
      eyebrow: "判断はルートから始まります",
      title: "ペットが飛行機で渡航する方法",
      copy: "機内持ち込み、受託手荷物（同伴）、貨物輸送、エモーショナルサポートは、それぞれ仕組みが異なります。ペット、ルート、ご家族に合う方法を一緒に検討する前に、まずはそれぞれの特徴をご確認ください。",
      ctaLabel: "詳しく見る",
      items: {
        cabin: { title: "機内持ち込み", copy: "航空会社が認めるバッグやキャリーに入り、ペットは飼い主と一緒に客室で過ごします。体の大きさ、体重、ルートが条件を満たす場合、フライト中もいちばん近くにいられる方法です。", imageAlt: "飛行機の客室でキャリーバッグに入り、窓の外を見ている小型犬" },
        luggage: { title: "受託手荷物（同伴）", copy: "ペットは適切なクレートに入り、飼い主と同じ便の専用区画で渡航します。ペットとご家族が同じ行程で移動できるよう、必要な要件を整理します。", imageAlt: "空港のチェックインカウンター付近で、硬質クレートに入っている犬" },
        cargo: { title: "貨物輸送", copy: "生きた動物の輸送に特化した航空オペレーションで、予約、書類、物流がそれぞれ専用に手配されます。さまざまな体格やルートに対応しやすく、渡航をより実用的で経済的にできる場合があります。", imageAlt: "飛行機を背景に、駐機場へ運ばれる承認済みクレートに入った犬" },
        emotional: { title: "エモーショナルサポート", copy: "精神的なサポートの必要性が証明されている場合に検討できる方法で、航空会社の規定と必要な許可に従います。書類を確認し、責任ある搭乗に向けて各ステップをご案内します。", imageAlt: "搭乗ラウンジでエモーショナルサポートのベストを着てなでられている犬" },
      },
    },
    service: {
      figureLabel: "Embarpet共同創業者 Thamires Félix",
      portraitAlt: "Embarpet共同創業者 Thamires Félix",
      name: "Thamires Félix",
      role: "Embarpet共同創業者",
      eyebrow: "グアルーリョスの自社チーム",
      title: "ペットを担当するのは、顔の見えるスタッフです",
      copy: ["Embarpetを率いるThamiresは、", "ご相談対応、書類、オペレーション", "をつなぎ、複雑な渡航を分かりやすい次のステップに変えています。現在は", "グアルーリョス拠点のチーム", "を率い、ペットにふさわしい配慮をもって一つひとつの渡航を計画しています。"],
      cta: "Embarpetのチームを見る",
    },
    process: {
      eyebrow: "Embarpetのメソッド",
      title: "ルートを教えてください。搭乗までの準備はお任せください",
      copy: "ルート、ペットのプロフィール、要件、オペレーションを結びつけ、一つひとつの判断に根拠を持たせてから次のステップへ進みます。",
      frameworkLabel: "Embarpetメソッドの4つのステップ",
      steps: [
        { title: "渡航内容を把握します", copy: "出発地、目的地、時期、ペットのプロフィール" },
        { title: "計画を立てます", copy: "ご家族に合った選択肢とスケジュール" },
        { title: "各ステップを準備します", copy: "ケースに応じた書類と案内" },
        { title: "オペレーションに伴走します", copy: "再会まで、節目ごとに確認" },
      ],
    },
    press: {
      eyebrow: "メディア掲載",
      title: "毎日ペットの渡航に携わるチームとして、メディアでも業界を解説しています",
      copy: "ご家族や業界に向けて、海外渡航ごとに何が変わるのかを伝える記事や対談です。",
      featureTitle: "ペットとの海外渡航の舞台裏についてThamiresが語ります",
      featureCopy: "判断、計画、そして規則を実現可能な渡航に変えるために必要な配慮についての対談です。",
      watchFull: "全編を見る",
      watchButtonLabel: "YouTubeでThamiresの動画を見る（ポルトガル語）",
      iframeTitle: "ポッドキャストに出演したThamires Félix",
      thumbnailAlt: "ポッドキャストにゲスト出演したThamires",
      readArticle: "記事を読む（ポルトガル語）",
      articles: {
        pegn: "女性起業家とEmbarpetの成長",
        catraca: "エキゾチックアニマルと飛行機で旅行するためのルール",
        visite: "現場を担うチームが解説するペットの搭乗方法",
      },
    },
    cases: {
      "leandro-hassum": { subtitle: "ブラジル → アメリカ", imageAlt: "空港でのLeandro HassumとEmbarpetのチーム" },
      "talles-magno": { subtitle: "ブラジル → アメリカ", imageAlt: "ニューヨークでペットと過ごす飼い主" },
      "alan-franco": { subtitle: "ブラジル → アメリカ", imageAlt: "ペットとの渡航に必要な書類" },
      kiliquinha: { subtitle: "ブラジル → アメリカ", imageAlt: "渡航中のKiliquinhaの動画" },
      "renato-paiva": { subtitle: "Embarpetと歩んだ海外渡航", imageAlt: "EmbarpetのチームとRenato Paiva" },
    },
    destinations: {
      subtitle: "目的地によって次のステップが決まります",
      title: "ペットをどの国へ連れて行く予定ですか？",
      description: "動物の入国に必要な書類、期限、手続きは国ごとに異なります。目的地を選んでいただければ、ルートの確認を始め、渡航に向けて何を計画すべきかを整理します。",
      sectionLabel: "海外の渡航先",
      requirementsTitle: "渡航先の要件",
      requirementsCopy: "書類や期限は国ごとに異なります。",
      routeTitle: "ルートの確認",
      routeCopy: "目的地、ペットのプロフィール、オペレーションをあわせて確認します。",
      panelTitle: "渡航先の国を選択",
      panelCopy: "選択すると渡航の確認が始まります。",
      otherDestinations: "その他の渡航先",
      regions: { eua: "アメリカ", ue: "欧州連合", mercosul: "メルコスール" },
      countries: { us: "アメリカ", pt: "ポルトガル", es: "スペイン", it: "イタリア", fr: "フランス", de: "ドイツ", nl: "オランダ", ar: "アルゼンチン", uy: "ウルグアイ", py: "パラグアイ" },
    },
    authority: {
      mosaicLabel: "Embarpetがサポートした海外渡航の実際の様子",
      mainAlt: "有名な観光地の前で海外渡航中のペット",
      cabinAlt: "海外渡航中に機内で過ごすペット",
      careAlt: "ペットのお世話をする飼い主",
      familyAlt: "渡航先で過ごすご家族とペット",
      reunionAlt: "ペットと再会した飼い主",
      eyebrow: "ご利用いただいたご家族の声",
      title: "Embarpetとともにペットを海外へ連れて行ったご家族",
      copy: "ルートごとに、要件、期限、書類、航空会社、ペットのプロフィールが組み合わさります。それらをまとめて読み解くことで、情報を実現可能な計画に変えます。",
      trips: { value: "2,000+", lineOne: "件の", lineTwo: "渡航実績" },
      ipataMember: "IPATA会員",
      iataMember: "IATA会員",
      cta: "私たちの歩みを見る",
    },
    faq: {
      eyebrow: "よくあるご質問",
      title: "ペットを海外へ連れて行くときのよくある質問",
      copy: "ペットと海外へ渡航・移住する方が判断に迷いやすい点に、Embarpetのチームが簡潔にお答えします。",
      items: [
        { question: "犬をポルトガルなど海外へ連れて行くにはどうすればよいですか？", answer: "最初のステップはルートの確認です。渡航先、渡航日、ペットの大きさと犬種を確認します。Embarpetはこの診断を無料で行い、機内持ち込み、受託手荷物（同伴）、貨物輸送のどれが合うかをご案内し、サンパウロのグアルーリョス空港（GRU）での搭乗まで書類の準備を一緒に進めます。" },
        { question: "ペットを機内に持ち込めますか？", answer: "ペットとクレートを合わせた重さ、航空会社、渡航先によって決まります。上限は航空会社ごとに異なり、すべての国際線で機内持ち込みができるわけではありません。Embarpetは航空券を購入する前に無料診断でこれらの規定を確認し、機内が難しい場合はほかの輸送方法をご案内します。" },
        { question: "ペットの渡航準備はどのくらい前から始めればよいですか？", answer: "引っ越しの日程が決まったらすぐに始めてください。必要な期間は渡航先によって異なります。ワクチン、検査、書類の要件が国ごとに違うためです。Embarpetは無料のルート診断で準備にかかる期間を算出し、予定の日程ですべての手続きが間に合うかをお伝えします。" },
        { question: "Embarpetの診断は有料ですか？", answer: "いいえ、ルート診断は無料です。出発地、渡航先、日程、ペットのプロフィールをお知らせいただくと、Embarpetのチームが営業時間内であれば2時間以内にWhatsAppでご返信します。渡航のフルパッケージは、ルートの計画をご理解いただいたあとに個別にお見積もりします。" },
        { question: "ペットを海外へ連れて行く費用はいくらですか？", answer: "費用はルートによって異なるため、Embarpetには公開の料金表がありません。無料診断のあと、渡航ごとに個別のお見積もりをお出しします。費用に大きく関わるのは、渡航先、ペットの大きさ、輸送方法（機内持ち込み、受託手荷物、貨物輸送）、選ぶ航空会社です。" },
        { question: "空港では誰がペットに付き添いますか？", answer: "グアルーリョス空港（GRU）では、空港のそばにある拠点からEmbarpet自社のスタッフが搭乗まで直接付き添います。貨物室で人が同乗することはありません。フライト中は航空会社がペットを預かり、Embarpetは到着の確認まで各ステップを見守ります。" },
        { question: "サンパウロ以外に住んでいても対応してもらえますか？", answer: "診断はWhatsAppで行うため、どの都市からでもお申し込みいただけます。Embarpet自社の拠点はグアルーリョス空港（GRU）にあり、スタッフが搭乗に直接立ち会います。遠方にお住まいの場合は、国内線の乗り継ぎなど、ペットが空港まで移動する方法も診断でご案内します。" },
        { question: "フォームを送信したあとはどうなりますか？", answer: "Embarpetのチームがペットのルートを受け取り、営業時間内であれば2時間以内にWhatsAppでご連絡します。会話の中で、渡航先の要件、必要な期間、ペットに合った輸送方法をご説明します。進めることになった場合は、フルパッケージの内容をすべて記載したご提案をお送りします。", withAnalysisCta: true },
      ],
    },
    finalCta: {
      titleBefore: "",
      titleEm: "ペットのケース",
      titleAfter: "を見ながら、残った疑問にお答えします。",
      copy: "出発地、渡航先、ペットのプロフィールをお知らせください。チームが書類、スケジュール、最適な搭乗方法を確認してからご提案します。",
      proof: "2,000件以上の渡航実績 · IATA・IPATA会員",
      whatsappLead: "先に相談したいですか？",
      whatsappLink: "WhatsAppでチームに相談する",
    },
  },
};
