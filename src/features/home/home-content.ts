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
    items: Array<{ question: string; answer: string }>;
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
    analysisCta: "Começar minha análise",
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
      eyebrow: "Pessoas por trás de cada etapa",
      title: "Sua viagem internacional merece clareza antes de cada decisão",
      copy: ["À frente da Embarpet, Thamires conecta ", "atendimento, documentação e operação", " para transformar uma jornada complexa em próximos passos claros. Hoje, lidera uma equipe de ", "mais de 30 especialistas", " dedicada a planejar cada embarque com o cuidado que o seu pet merece."],
      cta: "Conhecer a equipe Embarpet",
    },
    process: {
      eyebrow: "Método Embarpet",
      title: "Transformamos complexidade em caminho",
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
      title: "Quem vive a operação também ajuda a explicar o setor",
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
      eyebrow: "Experiência que vira segurança",
      title: "Não é só saber a regra. É saber o que ela muda na viagem de vocês",
      copy: "Cada rota combina requisitos, prazo, documentação, companhia aérea e perfil do pet. Essa leitura integrada transforma informação em um plano possível.",
      trips: { value: "+2.000", lineOne: "embarques", lineTwo: "realizados" },
      ipataMember: "Membro IPATA",
      iataMember: "Membro IATA",
      cta: "Conheça nossa história",
    },
    faq: {
      eyebrow: "Dúvidas frequentes",
      title: "Perguntas frequentes sobre transporte aéreo de pets",
      copy: "Respostas claras para os pontos que mais geram dúvidas antes de uma viagem internacional com animal de estimação.",
      items: [
        { question: "Como transportar meu animal de estimação em avião?", answer: "O transporte aéreo de animais começa pela análise de origem, destino, prazo, espécie, porte e regras da companhia aérea. Com isso, avaliamos possibilidades como viagem na cabine, bagagem acompanhada ou compartimento de cargas, além do planejamento da documentação." },
        { question: "O deck inferior do avião é confortável para pets?", answer: "Quando a modalidade é bagagem acompanhada ou compartimento de cargas, o pet viaja em compartimento apropriado da aeronave. As condições dependem da companhia aérea, rota, caixa de transporte e critérios operacionais; por isso cada embarque precisa ser avaliado individualmente." },
        { question: "Alguém viaja com meu animal no deck inferior?", answer: "O pet não viaja acompanhado por uma pessoa dentro do compartimento de transporte. A operação é conduzida pela companhia aérea e pelas equipes de solo; quando aplicável, o tutor segue no mesmo voo e recebe orientação sobre cada etapa do embarque." },
        { question: "Animais braquicefálicos podem viajar de avião?", answer: "Cães e gatos braquicefálicos podem ter restrições específicas por causa de características respiratórias. A possibilidade de transporte aéreo depende da raça, condição veterinária, companhia aérea, rota e modalidade disponível no momento da viagem." },
        { question: "O transporte aéreo de animais é seguro?", answer: "O transporte de pets por avião segue processos, normas e cuidados próprios, mas a segurança depende de uma decisão bem planejada: rota adequada, documentação, caixa correta, condição do animal e regras atualizadas da companhia aérea e do destino." },
        { question: "Como preparar meu animal para o transporte aéreo?", answer: "A preparação para viagem de pet inclui adaptação à caixa de transporte, consulta veterinária quando indicada, documentação, rotina de alimentação e orientações para o dia do voo. O plano correto varia conforme o perfil do animal e a rota internacional." },
        { question: "O que é CVI para viagem internacional com pet?", answer: "O CVI, ou Certificado Veterinário Internacional, é um documento oficial usado no processo de saída do Brasil com animal de estimação. Os requisitos e a emissão seguem o fluxo da autoridade competente e as exigências do país de destino." },
        { question: "Como escolher a caixa de transporte ideal para meu pet?", answer: "A caixa de transporte para avião precisa respeitar as medidas do pet, ventilação, material, modalidade de embarque e regras da companhia aérea. Uma caixa adequada permite que o animal fique em posição natural e atende às especificações da viagem." },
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
    analysisCta: "Start my assessment",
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
      eyebrow: "The people behind every step",
      title: "Your international move deserves clarity before every decision",
      copy: ["At the head of Embarpet, Thamires brings together ", "client care, documentation and operations", " to turn a complex journey into clear next steps. Today she leads a team of ", "more than 30 specialists", " dedicated to planning every departure with the care your pet deserves."],
      cta: "Meet the Embarpet team",
    },
    process: {
      eyebrow: "The Embarpet method",
      title: "We turn complexity into a clear path",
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
      title: "Hands-on experience that helps explain the industry",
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
      eyebrow: "Experience that builds confidence",
      title: "Knowing the rule is not enough. It is knowing what it changes for your trip",
      copy: "Every route combines requirements, timing, documentation, airline and your pet’s profile. Reading them together turns information into a workable plan.",
      trips: { value: "2,000+", lineOne: "journeys", lineTwo: "completed" },
      ipataMember: "IPATA member",
      iataMember: "IATA member",
      cta: "Read our story",
    },
    faq: {
      eyebrow: "Common questions",
      title: "Frequently asked questions about pet air travel",
      copy: "Clear answers to the points that raise the most questions before an international trip with a pet.",
      items: [
        { question: "How do I transport my pet by plane?", answer: "Pet air travel starts with a review of origin, destination, timing, species, size and airline rules. From there, we assess options such as in-cabin, checked baggage (accompanied) or air cargo, and plan the documentation." },
        { question: "Is the aircraft’s lower deck comfortable for pets?", answer: "When the option is checked baggage (accompanied) or air cargo, the pet travels in an appropriate compartment of the aircraft. Conditions depend on the airline, route, travel crate and operational criteria, so every departure needs to be assessed individually." },
        { question: "Does anyone travel with my pet in the lower deck?", answer: "No person travels with the pet inside the transport compartment. The operation is handled by the airline and ground teams; where applicable, the owner flies on the same flight and receives guidance on each step of boarding." },
        { question: "Can brachycephalic pets fly?", answer: "Brachycephalic dogs and cats may face specific restrictions because of their breathing characteristics. Whether air travel is possible depends on the breed, veterinary condition, airline, route and the options available at the time of travel." },
        { question: "Is air travel safe for pets?", answer: "Pet air travel follows its own processes, rules and care standards, but safety depends on a well-planned decision: a suitable route, documentation, the right crate, the animal’s condition and up-to-date airline and destination rules." },
        { question: "How do I prepare my pet for air travel?", answer: "Preparing a pet for travel includes getting used to the travel crate, a veterinary consultation when recommended, documentation, a feeding routine and guidance for the day of the flight. The right plan depends on your pet’s profile and the international route." },
        { question: "What is a CVI for international travel with a pet?", answer: "The CVI (Certificado Veterinário Internacional, the international veterinary certificate) is an official document used when leaving Brazil with a pet. Its requirements and issuance follow the process of the competent authority and the rules of the destination country." },
        { question: "How do I choose the right travel crate for my pet?", answer: "An air travel crate must suit your pet’s measurements, ventilation, material, travel option and airline rules. A suitable crate lets the animal stand and lie in a natural position and meets the specifications for the trip." },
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
    analysisCta: "Comenzar mi análisis",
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
      eyebrow: "Personas detrás de cada etapa",
      title: "Tu viaje internacional merece claridad antes de cada decisión",
      copy: ["Al frente de Embarpet, Thamires une ", "atención, documentación y operación", " para convertir un proceso complejo en próximos pasos claros. Hoy lidera un equipo de ", "más de 30 especialistas", " dedicado a planificar cada embarque con el cuidado que tu mascota merece."],
      cta: "Conocer al equipo Embarpet",
    },
    process: {
      eyebrow: "Método Embarpet",
      title: "Convertimos la complejidad en un camino claro",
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
      title: "Quien vive la operación también ayuda a explicar el sector",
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
      eyebrow: "Experiencia que se convierte en seguridad",
      title: "No basta con conocer la regla. Hay que saber qué cambia en su viaje",
      copy: "Cada ruta combina requisitos, plazo, documentación, aerolínea y perfil de la mascota. Esa lectura integrada convierte la información en un plan posible.",
      trips: { value: "+2.000", lineOne: "embarques", lineTwo: "realizados" },
      ipataMember: "Miembro de IPATA",
      iataMember: "Miembro de IATA",
      cta: "Conoce nuestra historia",
    },
    faq: {
      eyebrow: "Dudas frecuentes",
      title: "Preguntas frecuentes sobre el transporte aéreo de mascotas",
      copy: "Respuestas claras a los puntos que más dudas generan antes de un viaje internacional con una mascota.",
      items: [
        { question: "¿Cómo transportar a mi mascota en avión?", answer: "El transporte aéreo de animales empieza por el análisis de origen, destino, plazo, especie, tamaño y reglas de la aerolínea. Con eso evaluamos opciones como viaje en cabina, equipaje acompañado o carga aérea, además de planificar la documentación." },
        { question: "¿La bodega del avión es cómoda para las mascotas?", answer: "Cuando la modalidad es equipaje acompañado o carga aérea, la mascota viaja en un compartimento apropiado de la aeronave. Las condiciones dependen de la aerolínea, la ruta, el transportín y los criterios operativos; por eso cada embarque debe evaluarse de forma individual." },
        { question: "¿Alguien viaja con mi mascota en la bodega?", answer: "Ninguna persona acompaña a la mascota dentro del compartimento de transporte. La operación la realizan la aerolínea y los equipos de tierra; cuando corresponde, el tutor viaja en el mismo vuelo y recibe orientación sobre cada etapa del embarque." },
        { question: "¿Pueden viajar en avión los animales braquicéfalos?", answer: "Los perros y gatos braquicéfalos pueden tener restricciones específicas por sus características respiratorias. La posibilidad de transporte aéreo depende de la raza, la condición veterinaria, la aerolínea, la ruta y la modalidad disponible en el momento del viaje." },
        { question: "¿Es seguro el transporte aéreo de animales?", answer: "El transporte de mascotas en avión sigue procesos, normas y cuidados propios, pero la seguridad depende de una decisión bien planificada: ruta adecuada, documentación, transportín correcto, condición del animal y reglas actualizadas de la aerolínea y del destino." },
        { question: "¿Cómo preparar a mi mascota para el transporte aéreo?", answer: "La preparación incluye la adaptación al transportín, una consulta veterinaria cuando se recomiende, la documentación, la rutina de alimentación y orientaciones para el día del vuelo. El plan adecuado varía según el perfil del animal y la ruta internacional." },
        { question: "¿Qué es el CVI para un viaje internacional con mascota?", answer: "El CVI (Certificado Veterinário Internacional, el certificado veterinario internacional) es un documento oficial que se usa en el proceso de salida de Brasil con una mascota. Los requisitos y la emisión siguen el procedimiento de la autoridad competente y las exigencias del país de destino." },
        { question: "¿Cómo elegir el transportín ideal para mi mascota?", answer: "El transportín para avión debe respetar las medidas de la mascota, la ventilación, el material, la modalidad de embarque y las reglas de la aerolínea. Un transportín adecuado permite que el animal adopte una postura natural y cumple las especificaciones del viaje." },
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
    analysisCta: "相談を始める",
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
      eyebrow: "一つひとつのステップを支えるチーム",
      title: "海外への渡航には、判断の前に確かな見通しが必要です",
      copy: ["Embarpetを率いるThamiresは、", "ご相談対応、書類、オペレーション", "をつなぎ、複雑な渡航を分かりやすい次のステップに変えています。現在は", "30名以上の専門スタッフ", "からなるチームを率い、ペットにふさわしい配慮をもって一つひとつの渡航を計画しています。"],
      cta: "Embarpetのチームを見る",
    },
    process: {
      eyebrow: "Embarpetのメソッド",
      title: "複雑な手続きを、進むべき道筋に",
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
      title: "現場を知るチームが、業界のことも分かりやすく伝えます",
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
      eyebrow: "経験が安心につながります",
      title: "規則を知るだけでなく、それが渡航にどう影響するかまで見通します",
      copy: "ルートごとに、要件、期限、書類、航空会社、ペットのプロフィールが組み合わさります。それらをまとめて読み解くことで、情報を実現可能な計画に変えます。",
      trips: { value: "2,000+", lineOne: "件の", lineTwo: "渡航実績" },
      ipataMember: "IPATA会員",
      iataMember: "IATA会員",
      cta: "私たちの歩みを見る",
    },
    faq: {
      eyebrow: "よくあるご質問",
      title: "ペットの航空輸送に関するよくある質問",
      copy: "ペットとの海外渡航の前に、特に多く寄せられる疑問に分かりやすくお答えします。",
      items: [
        { question: "ペットを飛行機で輸送するにはどうすればよいですか？", answer: "ペットの航空輸送は、出発地、目的地、時期、動物の種類、体の大きさ、航空会社の規定を確認するところから始まります。そのうえで、機内持ち込み、受託手荷物（同伴）、貨物輸送などの選択肢を検討し、書類の準備を計画します。" },
        { question: "飛行機の貨物室はペットにとって快適ですか？", answer: "受託手荷物（同伴）や貨物輸送の場合、ペットは機体の適切な区画で渡航します。環境は航空会社、ルート、クレート、運航上の基準によって異なるため、渡航ごとに個別の確認が必要です。" },
        { question: "貨物室でペットに誰か付き添いますか？", answer: "輸送区画の中で人がペットに付き添うことはありません。オペレーションは航空会社と地上スタッフが行い、該当する場合は飼い主が同じ便に搭乗し、搭乗の各ステップについて案内を受けます。" },
        { question: "短頭種のペットは飛行機に乗れますか？", answer: "短頭種の犬や猫は、呼吸器の特徴から特別な制限を受けることがあります。航空輸送が可能かどうかは、犬種・猫種、健康状態、航空会社、ルート、渡航時に利用できる輸送方法によって決まります。" },
        { question: "ペットの航空輸送は安全ですか？", answer: "ペットの航空輸送には独自の手順、規則、配慮があります。ただし安全性は、適切なルート、書類、正しいクレート、動物の健康状態、航空会社と渡航先の最新の規則を踏まえた、十分に計画された判断にかかっています。" },
        { question: "航空輸送に向けてペットをどう準備すればよいですか？", answer: "準備には、クレートに慣れること、必要に応じた獣医師の診察、書類、食事のスケジュール、フライト当日の案内が含まれます。適切な計画は、ペットのプロフィールと海外ルートによって異なります。" },
        { question: "ペットとの海外渡航に必要なCVIとは何ですか？", answer: "CVI（Certificado Veterinário Internacional、国際獣医証明書）は、ペットを連れてブラジルを出国する手続きで使われる公的な書類です。要件と発行は、所管当局の手続きと渡航先の国の要件に従います。" },
        { question: "ペットに合ったクレートはどう選べばよいですか？", answer: "航空輸送用のクレートは、ペットの体のサイズ、通気性、素材、輸送方法、航空会社の規定に合ったものである必要があります。適切なクレートであれば、ペットが自然な姿勢をとることができ、渡航の仕様も満たします。" },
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
