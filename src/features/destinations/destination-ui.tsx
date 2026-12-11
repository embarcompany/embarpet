import type { ReactNode } from "react";
import { contentLocale, useLocale, type ContentLocale } from "../../i18n/locale";

type Faq = readonly [question: string, answer: string];
type TitledCopy = { title: string; copy: string };

/** Valores enviados ao fluxo de análise; o diagnostic-flow normaliza estas chaves pt-BR. Não traduzir. */
/** Mesmas quatro opções do diagnóstico (diagnostic-flow), para o prazo escolhido aqui seguir direto para a análise. */
export const travelPeriodValues = ["Em até 30 dias", "1 a 3 meses", "3 a 6 meses", "Mais de 6 meses ou sem data"] as const;

/** Textos fixos das seções das LPs de destino (tudo que não depende do país). */
export type DestinationUi = {
  /** Separador entre trechos de título montados por partes: " " ou "" (japonês). */
  space: string;
  analysisCta: string;
  sectionCtas: { services: string; reviews: string; context: string };
  whatsappCta: string;
  nav: { authority: string; method: string; stories: string };
  brazil: string;
  brazilFlagAlt: string;
  flagAlt: (countryOf: string) => string;
  shippedCount: string;
  shippedLabel: string;
  ratingValue: string;
  ratingLabel: string;
  hero: {
    proofAria: string;
    titleTail: string;
    petDocumentsAlt: string;
    plannerTitle: string;
    origin: string;
    destination: string;
    editDestination: string;
    swapRoute: string;
    periodLegend: string;
    periodRequired: string;
    periods: Record<typeof travelPeriodValues[number], string>;
    plannerNote: string;
  };
  authority: {
    kicker: string;
    title: string;
    body: ReactNode;
    credentialsAria: string;
    ipataMember: string;
    iataMember: string;
    bentoAria: string;
    bentoAlts: readonly [string, string, string];
  };
  services: { kicker: string };
  risk: { kicker: string; title: string; imageAlt: string; points: readonly [TitledCopy, TitledCopy, TitledCopy, TitledCopy] };
  aiWarning: { aria: string; title: string; copy: string };
  method: {
    kicker: string;
    title: ReactNode;
    body: ReactNode;
    steps: readonly [TitledCopy, TitledCopy, { title: string }];
  };
  modalities: {
    eyebrow: string;
    title: string;
    copy: string;
    ctaLabel: string;
    items: readonly [ModalityCopy, ModalityCopy, ModalityCopy, ModalityCopy];
  };
  reviews: {
    title: string;
    intro: string;
    tracksAria: string;
    pauseLabel: string;
    playLabel: string;
    starsAria: string;
    source: string;
    quotes: readonly [string, string, string, string, string, string];
  };
  whatsapp: {
    imageAlt: string;
    kicker: string;
    title: ReactNode;
    body: ReactNode;
    benefits: readonly [string, string, string];
  };
  comparison: {
    kicker: string;
    title: string;
    tableAria: string;
    headNeed: string;
    headAlone: string;
    headWithUs: string;
    rows: readonly (readonly [need: string, alone: string, withUs: string])[];
  };
  mosaic: {
    kicker: string;
    title: string;
    body: ReactNode;
    gridAria: string;
    alts: readonly [string, string, string, string, string];
  };
  context: { kicker: string; closing: ReactNode };
  faq: { kicker: string; title: string; intro: ReactNode; general: readonly Faq[] };
  finalCta: { imageAlt: string; title: ReactNode; body: ReactNode; note: string };
};

type ModalityCopy = { title: string; copy: string; imageAlt: string };

const ptBR: DestinationUi = {
  space: " ",
  analysisCta: "Quero minha análise grátis",
  sectionCtas: { services: "Montar o plano da minha rota", reviews: "Quero esse cuidado para o meu pet", context: "Ver o que vale para a minha data" },
  whatsappCta: "Conversar com a Maya",
  nav: { authority: "Por que a Embarpet", method: "Como ajudamos", stories: "Histórias" },
  brazil: "Brasil",
  brazilFlagAlt: "Bandeira do Brasil",
  flagAlt: (countryOf) => `Bandeira ${countryOf}`,
  shippedCount: "+2.000",
  shippedLabel: "pets embarcados",
  ratingValue: "4,9",
  ratingLabel: "Nota no Google",
  hero: {
    proofAria: "Mais de dois mil embarques realizados e avaliação 4,9 no Google",
    titleTail: "com um plano para a sua rota",
    petDocumentsAlt: "Cachorro com documentos internacionais de viagem e visto aprovado",
    plannerTitle: "Comece sua análise em menos de 2 minutos",
    origin: "Origem",
    destination: "Destino",
    editDestination: "Editar destino",
    swapRoute: "Inverter origem e destino",
    periodLegend: "Quando vocês pretendem viajar?",
    periodRequired: "Escolha quando vocês pretendem viajar para continuar.",
    periods: { "Em até 30 dias": "Em até 30 dias", "1 a 3 meses": "1 a 3 meses", "3 a 6 meses": "3 a 6 meses", "Mais de 6 meses ou sem data": "6+ meses ou sem data" },
    plannerNote: "Sem compromisso. Você recebe uma orientação inicial para a sua rota.",
  },
  authority: {
    kicker: "Seu pet em mãos seguras",
    title: "Seu pet vai viajar com uma equipe especialista em transporte internacional",
    body: <>Com <strong>mais de 2.000 embarques</strong> e como <strong>membro da IPATA e da IATA</strong>, conectamos planejamento, documentação e operação em cada etapa da rota</>,
    credentialsAria: "Membro IPATA e IATA",
    ipataMember: "Membro IPATA",
    iataMember: "Membro IATA",
    bentoAria: "Momentos de pets e famílias atendidos pela Embarpet",
    bentoAlts: ["Tutor com a equipe Embarpet no aeroporto", "Tutor e pet em Nova York", "Família reencontrando seu pet"],
  },
  services: { kicker: "Nossos serviços" },
  risk: {
    kicker: "UM ERRO PODE PARAR O EMBARQUE",
    title: "Sem suporte especializado, seu pet pode não embarcar",
    imageAlt: "Pet ao lado da caixa de transporte e bagagem para viagem",
    points: [
      { title: "Seu pet pode não embarcar", copy: "Um documento incompatível, uma exigência sanitária fora do prazo ou uma regra da operação ignorada podem interromper a viagem no aeroporto." },
      { title: "Prazo perdido não se recupera no dia do voo", copy: "Vacina, exame, certificado e validação têm datas próprias. Descobrir isso quando a viagem está perto pode mudar todo o plano da sua família." },
      { title: "A passagem não garante o transporte do seu pet", copy: "Companhia, conexão, porte, caixa de transporte e destino precisam funcionar juntos antes de o seu pet chegar ao aeroporto." },
      { title: "Uma conexão pode comprometer todo o plano", copy: "Seu pet não pode ser incluído no roteiro no último momento. Cada trecho precisa estar compatível com a operação da viagem." },
    ],
  },
  aiWarning: {
    aria: "Limite de informações isoladas para planejar uma viagem com pet",
    title: "Uma informação isolada do ChatGPT pode fazer seu pet não embarcar",
    copy: "Exigências mudam por rota, companhia aérea e data. Nossa equipe confere tudo junto, com as regras em vigor, antes de qualquer decisão.",
  },
  method: {
    kicker: "Como a Embarpet ajuda",
    title: <>Você cuida do seu pet,<br />nós cuidamos da operação</>,
    body: <>Em vez de deixar você sozinho diante de informações soltas, transformamos a viagem do seu pet em <strong>próximos passos que fazem sentido para a rota</strong></>,
    steps: [
      { title: "Você fala sobre seu pet", copy: "Destino, período e informações básicas já mostram por onde começar." },
      { title: "Nós avaliamos a viagem", copy: "Rota, exigências e operação são lidas juntas antes de qualquer decisão." },
      { title: "Seu pet embarca com a nossa equipe ao lado" },
    ],
  },
  modalities: {
    eyebrow: "Modalidades de embarque",
    title: "Entenda como seu pet pode viajar de avião",
    copy: "Cabine, bagagem acompanhada, compartimento de cargas e suporte emocional funcionam de maneiras diferentes. Conheça cada modalidade antes de avaliarmos qual pode fazer sentido para o seu pet, a sua rota e a sua família.",
    ctaLabel: "Avaliar modalidade",
    items: [
      { title: "Viagem na cabine", copy: "Seu pet viaja com você dentro da cabine, acomodado em uma bolsa ou caixa aprovada pela companhia aérea. É a alternativa que mantém vocês mais próximos durante o voo quando porte, peso e rota atendem aos critérios.", imageAlt: "Cachorro observando a paisagem pela janela durante uma viagem na cabine" },
      { title: "Bagagem acompanhada", copy: "Seu pet embarca no mesmo voo que você, em uma caixa de transporte adequada, e segue no compartimento apropriado da aeronave. Organizamos os requisitos para que pet e família cumpram o itinerário de forma coordenada.", imageAlt: "Consultora Embarpet acompanhando pets em aeroporto" },
      { title: "Compartimento de cargas", copy: "Uma operação aérea dedicada ao transporte de animais vivos, com reserva, documentação e logística próprias. É uma alternativa flexível para diferentes portes e rotas e pode tornar a jornada mais prática e econômica.", imageAlt: "Pet em caixa de transporte na esteira operacional do aeroporto" },
      { title: "Suporte emocional", copy: "Uma possibilidade para casos com necessidade comprovada de apoio emocional, sujeita às regras da companhia e às autorizações aplicáveis. Avaliamos a documentação e orientamos cada etapa para um embarque responsável.", imageAlt: "Família com pet em voo durante uma viagem" },
    ],
  },
  reviews: {
    title: "Nota 4,9 no Google",
    intro: "Histórias reais de famílias que confiaram à Embarpet a viagem internacional dos seus pets, contadas por elas mesmas no Google",
    tracksAria: "Avaliações de clientes no Google",
    pauseLabel: "Pausar avaliações",
    playLabel: "Continuar avaliações",
    starsAria: "5 de 5 estrelas",
    source: "Avaliação no Google",
    quotes: [
      "Foi tudo perfeito! Toda a equipe foi super paciente e atenciosa com a minha cachorrinha Sophia.",
      "Pude realizar minha viagem internacional com a certeza de que meu cão viajaria em segurança.",
      "Me auxiliaram até mesmo na escolha da melhor caixa de transporte para a viagem.",
      "Todos os funcionários são extremamente cuidadosos e carinhosos com o meu gatinho.",
      "O carinho e o cuidado que meu pet recebeu em todo o processo foram fantásticos.",
      "Deram todo o suporte ao Thor e cuidaram de tudo para a viagem internacional.",
    ],
  },
  whatsapp: {
    imageAlt: "Conversa pelo WhatsApp com a equipe Embarpet acompanhada por um pet",
    kicker: "Suporte pelo WhatsApp",
    title: <>Da sua primeira dúvida<br />ao embarque,<br />tudo pelo WhatsApp</>,
    body: <>Uma equipe especialista orienta cada decisão da viagem do seu pet pelo WhatsApp, da primeira dúvida até o dia do embarque</>,
    benefits: ["Resposta em até 2 horas, em horário comercial", "Direto do seu WhatsApp", "Orientação até o embarque do seu pet"],
  },
  comparison: {
    kicker: "Como escolher",
    title: "Antes de contratar qualquer empresa, pergunte isto",
    tableAria: "Perguntas para fazer antes de contratar uma empresa de transporte de pets",
    headNeed: "Pergunte à empresa",
    headAlone: "Sinal de alerta",
    headWithUs: "Na Embarpet",
    rows: [
      ["É membro da IATA e da IPATA?", "Não sabe responder ou não é membro", "Membro da IATA e da IPATA"],
      ["Quantos pets já levou para fora do Brasil?", "Número vago, sem histórico", "Mais de 2.000 embarques"],
      ["Quem coordena o embarque no dia do voo?", "Ninguém da empresa cuida desse dia", "Equipe própria coordena com a companhia aérea"],
      ["Em quanto tempo responde?", "Dias sem retorno", "Até 2 horas, em horário comercial"],
      ["Analisa a rota antes de cobrar?", "Pede pagamento antes de olhar o caso", "Análise da rota grátis"],
    ],
  },
  mosaic: {
    kicker: "Embarques reais",
    title: "Seu pet também pode chegar com você",
    body: <>Cada foto é de um pet que embarcou com a Embarpet para encontrar a família do outro lado da viagem, com tudo planejado antes</>,
    gridAria: "Momentos reais de embarques internacionais realizados pela Embarpet",
    alts: ["Família e pet no aeroporto antes da viagem", "Cão viajando na cabine do avião", "Pet olhando a janela durante o voo", "Cão pequeno acomodado na cabine do avião", "Família reunida com seu pet após a viagem"],
  },
  context: {
    kicker: "Seu destino, com contexto",
    closing: <>Seu destino não precisa estar nesta lista. <strong>A viagem do seu pet é analisada da origem até onde a sua família vai chegar.</strong></>,
  },
  faq: {
    kicker: "Dúvidas comuns",
    title: "A viagem do seu pet não precisa estar toda resolvida",
    intro: <>Você pode começar mesmo sem data fechada ou sem todos os documentos em mãos, e a equipe ajuda a organizar o que falta</>,
    general: [
      ["Como transportar meu animal de estimação em avião?", "O transporte aéreo de animais começa pela análise de origem, destino, prazo, espécie, porte e regras da companhia aérea. Com isso, avaliamos possibilidades como viagem na cabine, bagagem acompanhada ou compartimento de cargas, além do planejamento da documentação."],
      ["O deck inferior do avião é confortável para pets?", "Quando a modalidade é bagagem acompanhada ou compartimento de cargas, o pet viaja em compartimento apropriado da aeronave. As condições dependem da companhia aérea, rota, caixa de transporte e critérios operacionais; por isso cada embarque precisa ser avaliado individualmente."],
      ["Alguém viaja com meu animal no deck inferior?", "O pet não viaja acompanhado por uma pessoa dentro do compartimento de transporte. A operação é conduzida pela companhia aérea e pelas equipes de solo; quando aplicável, o tutor segue no mesmo voo e recebe orientação sobre cada etapa do embarque."],
      ["Animais braquicefálicos podem viajar de avião?", "Cães e gatos braquicefálicos podem ter restrições específicas por causa de características respiratórias. A possibilidade de transporte aéreo depende da raça, condição veterinária, companhia aérea, rota e modalidade disponível no momento da viagem."],
      ["O transporte aéreo de animais é seguro?", "O transporte de pets por avião segue processos, normas e cuidados próprios, mas a segurança depende de uma decisão bem planejada: rota adequada, documentação, caixa correta, condição do animal e regras atualizadas da companhia aérea e do destino."],
      ["Como preparar meu animal para o transporte aéreo?", "A preparação para viagem de pet inclui adaptação à caixa de transporte, consulta veterinária quando indicada, documentação, rotina de alimentação e orientações para o dia do voo. O plano correto varia conforme o perfil do animal e a rota internacional."],
      ["O que é CVI para viagem internacional com pet?", "O CVI, ou Certificado Veterinário Internacional, é um documento oficial usado no processo de saída do Brasil com animal de estimação. Os requisitos e a emissão seguem o fluxo da autoridade competente e as exigências do país de destino."],
      ["Como escolher a caixa de transporte ideal para meu pet?", "A caixa de transporte para avião precisa respeitar as medidas do pet, ventilação, material, modalidade de embarque e regras da companhia aérea. Uma caixa adequada permite que o animal fique em posição natural e atende às especificações da viagem."],
    ],
  },
  finalCta: {
    imageAlt: "Avião Embarpet cruzando a tela",
    title: <>Seu pet vai com você. <em>Vamos planejar essa viagem?</em></>,
    body: <>Conte o que você já sabe. A equipe Embarpet começa pela <strong>rota, pelo período e pelas informações do seu pet.</strong></>,
    note: "Você não precisa ter tudo definido para começar.",
  },
};

const en: DestinationUi = {
  space: " ",
  analysisCta: "Get my free assessment",
  sectionCtas: { services: "Build my route plan", reviews: "I want this care for my pet", context: "See what applies to my date" },
  whatsappCta: "Chat with Maya",
  nav: { authority: "Why Embarpet", method: "How we help", stories: "Stories" },
  brazil: "Brazil",
  brazilFlagAlt: "Flag of Brazil",
  flagAlt: (countryOf) => `Flag of ${countryOf}`,
  shippedCount: "2,000+",
  shippedLabel: "pets flown",
  ratingValue: "4.9",
  ratingLabel: "Google rating",
  hero: {
    proofAria: "More than 2,000 pets flown and a 4.9 rating on Google",
    titleTail: "with a plan for your route",
    petDocumentsAlt: "Dog with international travel documents and an approved visa",
    plannerTitle: "Start your assessment in under 2 minutes",
    origin: "Origin",
    destination: "Destination",
    editDestination: "Edit destination",
    swapRoute: "Swap origin and destination",
    periodLegend: "When are you planning to travel?",
    periodRequired: "Choose when you plan to travel to continue.",
    periods: { "Em até 30 dias": "Within 30 days", "1 a 3 meses": "1 to 3 months", "3 a 6 meses": "3 to 6 months", "Mais de 6 meses ou sem data": "6+ months or no date" },
    plannerNote: "No commitment. You get initial guidance for your route.",
  },
  authority: {
    kicker: "Your pet in safe hands",
    title: "Your pet will travel with a team that specializes in international transport",
    body: <>With <strong>more than 2,000 pets flown</strong> and as a <strong>member of IPATA and IATA</strong>, we connect planning, documentation and operations at every stage of the route</>,
    credentialsAria: "IPATA and IATA member",
    ipataMember: "IPATA member",
    iataMember: "IATA member",
    bentoAria: "Moments with pets and families Embarpet has helped",
    bentoAlts: ["Pet owner with the Embarpet team at the airport", "Pet owner and pet in New York", "Family reuniting with their pet"],
  },
  services: { kicker: "Our services" },
  risk: {
    kicker: "ONE MISTAKE CAN STOP THE TRIP",
    title: "Without specialist support, your pet may not be able to fly",
    imageAlt: "Pet next to a travel crate and luggage",
    points: [
      { title: "Your pet may not be able to board", copy: "An incompatible document, a health requirement outside its deadline or an overlooked operational rule can stop the trip at the airport." },
      { title: "A missed deadline can’t be recovered on flight day", copy: "Vaccines, tests, certificates and endorsements each have their own dates. Finding this out when the trip is close can change your family’s whole plan." },
      { title: "A plane ticket doesn’t guarantee your pet’s transport", copy: "Airline, connection, size, travel crate and destination all need to work together before your pet gets to the airport." },
      { title: "One connection can put the whole plan at risk", copy: "Your pet can’t be added to the itinerary at the last minute. Every leg needs to be compatible with how the trip will operate." },
    ],
  },
  aiWarning: {
    aria: "The limits of isolated information when planning a trip with a pet",
    title: "A single piece of information from ChatGPT could keep your pet from boarding",
    copy: "Requirements change by route, airline and date. Our team checks everything together, against the rules in force, before any decision.",
  },
  method: {
    kicker: "How Embarpet helps",
    title: <>You take care of your pet,<br />we take care of the logistics</>,
    body: <>Instead of leaving you alone with scattered information, we turn your pet’s trip into <strong>next steps that make sense for your route</strong></>,
    steps: [
      { title: "You tell us about your pet", copy: "Destination, timing and a few basics already show where to start." },
      { title: "We assess the trip", copy: "Route, requirements and operations are reviewed together before any decision." },
      { title: "Your pet boards with our team by their side" },
    ],
  },
  modalities: {
    eyebrow: "Travel options",
    title: "Understand how your pet can travel by air",
    copy: "Cabin, accompanied baggage, cargo hold and emotional support work in different ways. Get to know each option before we assess which may suit your pet, your route and your family.",
    ctaLabel: "Assess this option",
    items: [
      { title: "Cabin travel", copy: "Your pet travels with you in the cabin, settled in a bag or carrier approved by the airline. It’s the option that keeps you closest during the flight when size, weight and route meet the criteria.", imageAlt: "Dog looking at the view through the window during a cabin trip" },
      { title: "Accompanied baggage", copy: "Your pet boards the same flight as you, in a suitable travel crate, and travels in the appropriate compartment of the aircraft. We organize the requirements so pet and family follow a coordinated itinerary.", imageAlt: "Embarpet consultant with pets at the airport" },
      { title: "Cargo hold", copy: "A dedicated air operation for transporting live animals, with its own booking, documentation and logistics. It’s a flexible option for different sizes and routes and can make the journey more practical and economical.", imageAlt: "Pet in a travel crate on the airport’s operations conveyor" },
      { title: "Emotional support", copy: "An option for cases with a documented need for emotional support, subject to airline rules and applicable authorizations. We review the documentation and guide each step toward a responsible boarding.", imageAlt: "Family with a pet on a flight" },
    ],
  },
  reviews: {
    title: "Rated 4.9 on Google",
    intro: "Real stories from families who trusted Embarpet with their pets’ international trips, told in their own words on Google",
    tracksAria: "Customer reviews on Google",
    pauseLabel: "Pause reviews",
    playLabel: "Play reviews",
    starsAria: "5 out of 5 stars",
    source: "Google review · translated from Portuguese",
    quotes: [
      "Everything was perfect! The whole team was so patient and attentive with my little dog Sophia.",
      "I was able to make my international trip knowing my dog would travel safely.",
      "They even helped me choose the best travel crate for the trip.",
      "All the staff are extremely careful and caring with my cat.",
      "The care and attention my pet received throughout the process were fantastic.",
      "They gave Thor all the support he needed and took care of everything for the international trip.",
    ],
  },
  whatsapp: {
    imageAlt: "WhatsApp conversation with the Embarpet team, with a pet alongside",
    kicker: "Support on WhatsApp",
    title: <>From your first question<br />to boarding day,<br />all on WhatsApp</>,
    body: <>A specialist team guides every decision about your pet’s trip on WhatsApp, from the first question to boarding day</>,
    benefits: ["Replies within 2 hours, during business hours", "Right from your WhatsApp", "Guidance until your pet boards"],
  },
  comparison: {
    kicker: "How to choose",
    title: "Before you hire any company, ask this",
    tableAria: "Questions to ask before hiring a pet transport company",
    headNeed: "Ask the company",
    headAlone: "Warning sign",
    headWithUs: "At Embarpet",
    rows: [
      ["Are you a member of IATA and IPATA?", "Can’t answer, or isn’t a member", "Member of IATA and IPATA"],
      ["How many pets have you flown out of Brazil?", "A vague number, no track record", "More than 2,000 pets flown"],
      ["Who coordinates boarding on flight day?", "No one from the company handles that day", "Our own team coordinates with the airline"],
      ["How quickly do you reply?", "Days without an answer", "Within 2 hours, during business hours"],
      ["Do you assess the route before charging?", "Asks for payment before looking at your case", "Free route assessment"],
    ],
  },
  mosaic: {
    kicker: "Real journeys",
    title: "Your pet can arrive with you too",
    body: <>Every photo shows a pet that flew with Embarpet to meet its family on the other side of the journey, with everything planned ahead</>,
    gridAria: "Real moments from international trips handled by Embarpet",
    alts: ["Family and pet at the airport before the trip", "Dog traveling in the aircraft cabin", "Pet looking out the window during the flight", "Small dog settled in the aircraft cabin", "Family reunited with their pet after the trip"],
  },
  context: {
    kicker: "Your destination, in context",
    closing: <>Your destination doesn’t need to be on this list. <strong>Your pet’s trip is assessed from the origin to wherever your family is going.</strong></>,
  },
  faq: {
    kicker: "Common questions",
    title: "Your pet’s trip doesn’t need to be all figured out",
    intro: <>You can start even without a fixed date or all the documents in hand, and the team helps you organize what is missing</>,
    general: [
      ["How do I transport my pet by plane?", "Air transport for animals starts with an analysis of the origin, destination, timeline, species, size and airline rules. From there, we assess options such as cabin travel, accompanied baggage or the cargo hold, along with planning the documentation."],
      ["Is the aircraft’s lower deck comfortable for pets?", "When the option is accompanied baggage or the cargo hold, the pet travels in an appropriate compartment of the aircraft. Conditions depend on the airline, route, travel crate and operational criteria, which is why each trip needs to be assessed individually."],
      ["Does anyone travel with my pet in the lower deck?", "Pets are not accompanied by a person inside the transport compartment. The operation is handled by the airline and ground crews; when applicable, the owner travels on the same flight and receives guidance on each step of boarding."],
      ["Can brachycephalic pets fly?", "Brachycephalic dogs and cats may face specific restrictions because of their respiratory characteristics. Whether they can fly depends on the breed, veterinary condition, airline, route and the travel options available at the time of the trip."],
      ["Is air transport safe for animals?", "Pet air transport follows its own processes, rules and care standards, but safety depends on a well-planned decision: the right route, documentation, the correct crate, the animal’s condition and up-to-date airline and destination rules."],
      ["How do I prepare my pet for air travel?", "Preparing a pet for travel includes getting used to the travel crate, a veterinary visit when recommended, documentation, a feeding routine and guidance for flight day. The right plan varies with the animal’s profile and the international route."],
      ["What is a CVI for international travel with a pet?", "The CVI (International Veterinary Certificate) is an official document used when a pet leaves Brazil. Its requirements and issuance follow the competent authority’s process and the destination country’s rules."],
      ["How do I choose the right travel crate for my pet?", "An airline travel crate must suit your pet’s measurements, ventilation, material, travel option and airline rules. A suitable crate lets the animal stay in a natural position and meets the trip’s specifications."],
    ],
  },
  finalCta: {
    imageAlt: "Embarpet plane crossing the screen",
    title: <>Your pet goes with you. <em>Shall we plan this trip?</em></>,
    body: <>Tell us what you already know. The Embarpet team starts with <strong>the route, the timing and your pet’s details.</strong></>,
    note: "You don’t need to have everything decided to start.",
  },
};

const es: DestinationUi = {
  space: " ",
  analysisCta: "Quiero mi análisis gratis",
  sectionCtas: { services: "Armar el plan de mi ruta", reviews: "Quiero este cuidado para mi mascota", context: "Ver qué aplica a mi fecha" },
  whatsappCta: "Conversar con Maya",
  nav: { authority: "Por qué Embarpet", method: "Cómo ayudamos", stories: "Historias" },
  brazil: "Brasil",
  brazilFlagAlt: "Bandera de Brasil",
  flagAlt: (countryOf) => `Bandera de ${countryOf}`,
  shippedCount: "+2.000",
  shippedLabel: "mascotas embarcadas",
  ratingValue: "4,9",
  ratingLabel: "Nota en Google",
  hero: {
    proofAria: "Más de dos mil embarques realizados y calificación de 4,9 en Google",
    titleTail: "con un plan para tu ruta",
    petDocumentsAlt: "Perro con documentos internacionales de viaje y visado aprobado",
    plannerTitle: "Comienza tu análisis en menos de 2 minutos",
    origin: "Origen",
    destination: "Destino",
    editDestination: "Editar destino",
    swapRoute: "Invertir origen y destino",
    periodLegend: "¿Cuándo piensan viajar?",
    periodRequired: "Elige cuándo piensan viajar para continuar.",
    periods: { "Em até 30 dias": "En hasta 30 días", "1 a 3 meses": "1 a 3 meses", "3 a 6 meses": "3 a 6 meses", "Mais de 6 meses ou sem data": "6+ meses o sin fecha" },
    plannerNote: "Sin compromiso. Recibes una orientación inicial para tu ruta.",
  },
  authority: {
    kicker: "Tu mascota en buenas manos",
    title: "Tu mascota viajará con un equipo especializado en transporte internacional",
    body: <>Con <strong>más de 2.000 embarques</strong> y como <strong>miembro de IPATA e IATA</strong>, conectamos planificación, documentación y operación en cada etapa de la ruta</>,
    credentialsAria: "Miembro de IPATA e IATA",
    ipataMember: "Miembro IPATA",
    iataMember: "Miembro IATA",
    bentoAria: "Momentos de mascotas y familias atendidas por Embarpet",
    bentoAlts: ["Tutor con el equipo de Embarpet en el aeropuerto", "Tutor y mascota en Nueva York", "Familia reencontrándose con su mascota"],
  },
  services: { kicker: "Nuestros servicios" },
  risk: {
    kicker: "UN ERROR PUEDE DETENER EL EMBARQUE",
    title: "Sin apoyo especializado, tu mascota podría no embarcar",
    imageAlt: "Mascota junto a la caja de transporte y el equipaje de viaje",
    points: [
      { title: "Tu mascota podría no embarcar", copy: "Un documento incompatible, un requisito sanitario fuera de plazo o una regla operativa ignorada pueden interrumpir el viaje en el aeropuerto." },
      { title: "Un plazo perdido no se recupera el día del vuelo", copy: "Vacunas, exámenes, certificados y validaciones tienen fechas propias. Descubrirlo cuando el viaje está cerca puede cambiar todo el plan de tu familia." },
      { title: "El pasaje no garantiza el transporte de tu mascota", copy: "Aerolínea, conexión, tamaño, caja de transporte y destino deben funcionar juntos antes de que tu mascota llegue al aeropuerto." },
      { title: "Una conexión puede comprometer todo el plan", copy: "Tu mascota no puede incluirse en el itinerario a último momento. Cada tramo debe ser compatible con la operación del viaje." },
    ],
  },
  aiWarning: {
    aria: "Límites de la información aislada para planificar un viaje con mascota",
    title: "Un dato aislado de ChatGPT puede hacer que tu mascota no embarque",
    copy: "Los requisitos cambian según la ruta, la aerolínea y la fecha. Nuestro equipo revisa todo junto, con las reglas vigentes, antes de cualquier decisión",
  },
  method: {
    kicker: "Cómo ayuda Embarpet",
    title: <>Tú cuidas de tu mascota,<br />nosotros nos ocupamos de la operación</>,
    body: <>En lugar de dejarte solo frente a información dispersa, convertimos el viaje de tu mascota en <strong>próximos pasos que tienen sentido para la ruta</strong></>,
    steps: [
      { title: "Nos cuentas sobre tu mascota", copy: "Destino, plazo e información básica ya muestran por dónde empezar." },
      { title: "Evaluamos el viaje", copy: "Ruta, requisitos y operación se analizan juntos antes de cualquier decisión" },
      { title: "Tu mascota embarca con nuestro equipo al lado" },
    ],
  },
  modalities: {
    eyebrow: "Modalidades de embarque",
    title: "Entiende cómo tu mascota puede viajar en avión",
    copy: "Cabina, equipaje acompañado, compartimento de carga y apoyo emocional funcionan de maneras distintas. Conoce cada modalidad antes de que evaluemos cuál puede tener sentido para tu mascota, tu ruta y tu familia.",
    ctaLabel: "Evaluar modalidad",
    items: [
      { title: "Viaje en cabina", copy: "Tu mascota viaja contigo dentro de la cabina, en un bolso o transportín aprobado por la aerolínea. Es la alternativa que los mantiene más cerca durante el vuelo cuando tamaño, peso y ruta cumplen los criterios.", imageAlt: "Perro mirando el paisaje por la ventanilla durante un viaje en cabina" },
      { title: "Equipaje acompañado", copy: "Tu mascota embarca en el mismo vuelo que tú, en una caja de transporte adecuada, y viaja en el compartimento apropiado de la aeronave. Organizamos los requisitos para que mascota y familia cumplan el itinerario de forma coordinada.", imageAlt: "Consultora de Embarpet acompañando mascotas en el aeropuerto" },
      { title: "Compartimento de carga", copy: "Una operación aérea dedicada al transporte de animales vivos, con reserva, documentación y logística propias. Es una alternativa flexible para distintos tamaños y rutas, y puede hacer el viaje más práctico y económico.", imageAlt: "Mascota en caja de transporte en la cinta operativa del aeropuerto" },
      { title: "Apoyo emocional", copy: "Una posibilidad para casos con necesidad comprobada de apoyo emocional, sujeta a las reglas de la aerolínea y a las autorizaciones aplicables. Evaluamos la documentación y orientamos cada etapa para un embarque responsable.", imageAlt: "Familia con mascota durante un vuelo" },
    ],
  },
  reviews: {
    title: "Nota 4,9 en Google",
    intro: "Historias reales de familias que confiaron a Embarpet el viaje internacional de sus mascotas, contadas por ellas mismas en Google",
    tracksAria: "Reseñas de clientes en Google",
    pauseLabel: "Pausar reseñas",
    playLabel: "Reanudar reseñas",
    starsAria: "5 de 5 estrellas",
    source: "Reseña en Google · traducida del portugués",
    quotes: [
      "¡Todo salió perfecto! Todo el equipo fue muy paciente y atento con mi perrita Sophia.",
      "Pude hacer mi viaje internacional con la certeza de que mi perro viajaría seguro.",
      "Me ayudaron incluso a elegir la mejor caja de transporte para el viaje.",
      "Todo el personal es extremadamente cuidadoso y cariñoso con mi gatito.",
      "El cariño y el cuidado que recibió mi mascota durante todo el proceso fueron fantásticos.",
      "Le dieron todo el apoyo a Thor y se ocuparon de todo para el viaje internacional.",
    ],
  },
  whatsapp: {
    imageAlt: "Conversación por WhatsApp con el equipo de Embarpet, con una mascota al lado",
    kicker: "Atención por WhatsApp",
    title: <>De tu primera duda<br />al embarque,<br />todo por WhatsApp</>,
    body: <>Un equipo especializado orienta cada decisión del viaje de tu mascota por WhatsApp, desde la primera duda hasta el día del embarque</>,
    benefits: ["Respuesta en hasta 2 horas, en horario comercial", "Directo desde tu WhatsApp", "Orientación hasta el embarque de tu mascota"],
  },
  comparison: {
    kicker: "Cómo elegir",
    title: "Antes de contratar cualquier empresa, pregunta esto",
    tableAria: "Preguntas para hacer antes de contratar una empresa de transporte de mascotas",
    headNeed: "Pregunta a la empresa",
    headAlone: "Señal de alerta",
    headWithUs: "En Embarpet",
    rows: [
      ["¿Es miembro de IATA e IPATA?", "No sabe responder o no es miembro", "Miembro de IATA e IPATA"],
      ["¿Cuántas mascotas ha llevado fuera de Brasil?", "Un número vago, sin historial", "Más de 2.000 embarques"],
      ["¿Quién coordina el embarque el día del vuelo?", "Nadie de la empresa se ocupa de ese día", "Equipo propio que coordina con la aerolínea"],
      ["¿En cuánto tiempo responde?", "Días sin respuesta", "Hasta 2 horas, en horario comercial"],
      ["¿Analiza la ruta antes de cobrar?", "Pide el pago antes de mirar el caso", "Análisis de la ruta gratis"],
    ],
  },
  mosaic: {
    kicker: "Embarques reales",
    title: "Tu mascota también puede llegar contigo",
    body: <>Cada foto es de una mascota que viajó con Embarpet para reencontrarse con su familia al otro lado del viaje, con todo planificado antes</>,
    gridAria: "Momentos reales de embarques internacionales realizados por Embarpet",
    alts: ["Familia y mascota en el aeropuerto antes del viaje", "Perro viajando con seguridad en la cabina del avión", "Mascota mirando por la ventanilla durante el vuelo", "Perro pequeño acomodado en la cabina del avión", "Familia reunida con su mascota después del viaje"],
  },
  context: {
    kicker: "Tu destino, con contexto",
    closing: <>Tu destino no necesita estar en esta lista. <strong>El viaje de tu mascota se analiza desde el origen hasta donde va a llegar tu familia.</strong></>,
  },
  faq: {
    kicker: "Preguntas frecuentes",
    title: "El viaje de tu mascota no necesita estar resuelto del todo",
    intro: <>Puedes empezar incluso sin fecha definida ni todos los documentos en mano, y el equipo te ayuda a organizar lo que falta</>,
    general: [
      ["¿Cómo transportar a mi mascota en avión?", "El transporte aéreo de animales empieza por el análisis de origen, destino, plazo, especie, tamaño y reglas de la aerolínea. Con eso, evaluamos posibilidades como el viaje en cabina, el equipaje acompañado o el compartimento de carga, además de planificar la documentación."],
      ["¿La bodega del avión es cómoda para las mascotas?", "Cuando la modalidad es equipaje acompañado o compartimento de carga, la mascota viaja en un compartimento apropiado de la aeronave. Las condiciones dependen de la aerolínea, la ruta, la caja de transporte y los criterios operativos; por eso cada embarque debe evaluarse de forma individual."],
      ["¿Alguien viaja con mi mascota en la bodega?", "La mascota no viaja acompañada por una persona dentro del compartimento de transporte. La operación la realizan la aerolínea y los equipos de tierra; cuando corresponde, el tutor va en el mismo vuelo y recibe orientación sobre cada etapa del embarque."],
      ["¿Los animales braquicéfalos pueden viajar en avión?", "Los perros y gatos braquicéfalos pueden tener restricciones específicas por sus características respiratorias. La posibilidad de transporte aéreo depende de la raza, la condición veterinaria, la aerolínea, la ruta y la modalidad disponible en el momento del viaje."],
      ["¿Es seguro el transporte aéreo de animales?", "El transporte de mascotas en avión sigue procesos, normas y cuidados propios, pero la seguridad depende de una decisión bien planificada: ruta adecuada, documentación, caja correcta, condición del animal y reglas actualizadas de la aerolínea y del destino."],
      ["¿Cómo preparar a mi mascota para el transporte aéreo?", "La preparación incluye la adaptación a la caja de transporte, una consulta veterinaria cuando se indique, la documentación, la rutina de alimentación y orientaciones para el día del vuelo. El plan correcto varía según el perfil del animal y la ruta internacional."],
      ["¿Qué es el CVI para viajar al exterior con una mascota?", "El CVI, o Certificado Veterinario Internacional, es un documento oficial utilizado en el proceso de salida de Brasil con una mascota. Los requisitos y la emisión siguen el procedimiento de la autoridad competente y las exigencias del país de destino."],
      ["¿Cómo elegir la caja de transporte ideal para mi mascota?", "La caja de transporte para avión debe respetar las medidas de la mascota, la ventilación, el material, la modalidad de embarque y las reglas de la aerolínea. Una caja adecuada permite que el animal se mantenga en una posición natural y cumple las especificaciones del viaje."],
    ],
  },
  finalCta: {
    imageAlt: "Avión de Embarpet cruzando la pantalla",
    title: <>Tu mascota va contigo. <em>¿Planificamos este viaje?</em></>,
    body: <>Cuéntanos lo que ya sabes. El equipo de Embarpet empieza por <strong>la ruta, el plazo y la información de tu mascota.</strong></>,
    note: "No necesitas tener todo definido para empezar.",
  },
};

const ja: DestinationUi = {
  space: "",
  analysisCta: "無料診断を受ける",
  sectionCtas: { services: "ルートの計画を相談する", reviews: "同じサポートを受けたい", context: "自分の時期に必要なことを確認" },
  whatsappCta: "Mayaとチャット",
  nav: { authority: "Embarpetが選ばれる理由", method: "サポート内容", stories: "渡航ストーリー" },
  brazil: "ブラジル",
  brazilFlagAlt: "ブラジルの国旗",
  flagAlt: (countryOf) => `${countryOf}の国旗`,
  shippedCount: "2,000+",
  shippedLabel: "頭のペットが渡航",
  ratingValue: "4.9",
  ratingLabel: "Googleの評価",
  hero: {
    proofAria: "2,000頭以上のペットの渡航実績、Googleの評価4.9",
    titleTail: "安心の渡航を",
    petDocumentsAlt: "国際渡航の書類と承認済みビザを持つ犬",
    plannerTitle: "2分以内で相談を始められます",
    origin: "出発地",
    destination: "目的地",
    editDestination: "目的地を編集",
    swapRoute: "出発地と目的地を入れ替える",
    periodLegend: "渡航予定はいつ頃ですか？",
    periodRequired: "続けるには渡航予定の時期を選んでください。",
    periods: { "Em até 30 dias": "30日以内", "1 a 3 meses": "1〜3か月以内", "3 a 6 meses": "3〜6か月以内", "Mais de 6 meses ou sem data": "6か月以上先・未定" },
    plannerNote: "ご相談だけでも大丈夫です。ルートに合わせた最初のご案内をお届けします。",
  },
  authority: {
    kicker: "大切なペットを安心して任せられるチーム",
    title: "国際輸送の専門チームが、ペットの渡航をサポートします",
    body: <><strong>2,000件以上の搭乗実績</strong>を持つ<strong>IPATAおよびIATAの会員</strong>として、ルートの各段階で計画・書類・オペレーションをつなぎます</>,
    credentialsAria: "IPATA・IATA会員",
    ipataMember: "IPATA会員",
    iataMember: "IATA会員",
    bentoAria: "Embarpetがサポートしたペットとご家族の様子",
    bentoAlts: ["空港でEmbarpetのチームと一緒にいる飼い主", "ニューヨークでの飼い主とペット", "ペットと再会する家族"],
  },
  services: { kicker: "サービス内容" },
  risk: {
    kicker: "一つのミスで搭乗できないことも",
    title: "専門家のサポートがないと、ペットが搭乗できないおそれがあります",
    imageAlt: "輸送用クレートと旅行かばんの横にいるペット",
    points: [
      { title: "ペットが搭乗できないおそれ", copy: "書類の不備、期限切れの衛生要件、見落とした運航ルールがあると、空港で渡航が止まることがあります。" },
      { title: "過ぎた期限は出発当日には取り戻せません", copy: "ワクチン、検査、証明書、認証にはそれぞれ期限があります。出発間際に気づくと、ご家族の計画全体が変わってしまうこともあります。" },
      { title: "航空券があっても、ペットの輸送は保証されません", copy: "航空会社、乗り継ぎ、体の大きさ、クレート、目的地のすべてが、空港に向かう前に整っている必要があります。" },
      { title: "乗り継ぎ一つで計画全体が崩れることも", copy: "ペットを直前に旅程へ追加することはできません。すべての区間が渡航のオペレーションに適合している必要があります。" },
    ],
  },
  aiWarning: {
    aria: "断片的な情報だけでペットの渡航を計画するリスク",
    title: "ChatGPTの断片的な情報だけで、ペットが搭乗できなくなることがあります",
    copy: "要件はルート、航空会社、時期によって変わります。私たちのチームが最新のルールに沿って、決定の前にすべてをまとめて確認します。",
  },
  method: {
    kicker: "Embarpetのサポート",
    title: <>飼い主さまはペットのお世話を、<br />オペレーションは私たちが担います</>,
    body: <>断片的な情報を前に、一人で悩む必要はありません。ペットの渡航を、<strong>ルートに合った具体的な次のステップ</strong>に整理します</>,
    steps: [
      { title: "ペットについて教えてください", copy: "目的地、時期、基本的な情報から、どこから始めるべきかが見えてきます。" },
      { title: "渡航内容を検討します", copy: "ルート、要件、オペレーションをまとめて確認してから判断します。" },
      { title: "ペットが安心して搭乗" },
    ],
  },
  modalities: {
    eyebrow: "輸送方法",
    title: "ペットが飛行機で移動する方法を知りましょう",
    copy: "客室、同伴手荷物、貨物室、情緒サポートは、それぞれ仕組みが異なります。各方法を知っていただいたうえで、ペット、ルート、ご家族に合う選択肢を一緒に検討します。",
    ctaLabel: "この方法を相談する",
    items: [
      { title: "客室での移動", copy: "航空会社が認めたバッグまたはキャリーに入り、ペットは飼い主さまと一緒に客室で移動します。体の大きさ、体重、ルートが条件を満たす場合に、フライト中もっとも近くにいられる方法です。", imageAlt: "客室での移動中、窓の外を眺める犬" },
      { title: "同伴手荷物", copy: "ペットは飼い主さまと同じ便に搭乗し、適切なクレートに入って機内の専用区画で移動します。ペットとご家族が同じ旅程で移動できるよう、必要な要件を整えます。", imageAlt: "空港でペットに付き添うEmbarpetのコンサルタント" },
      { title: "貨物室", copy: "生きた動物の輸送に特化した航空オペレーションで、予約、書類、物流がそれぞれ独立しています。さまざまな体格やルートに対応できる柔軟な方法で、渡航をより実用的かつ経済的にできる場合があります。", imageAlt: "空港の作業用コンベアに載ったクレート内のペット" },
      { title: "情緒サポート", copy: "情緒的なサポートが必要と証明されたケースで利用できる方法で、航空会社の規則と関連する許可が必要です。書類を確認し、責任ある搭乗に向けて各ステップをご案内します。", imageAlt: "フライト中のペットとご家族" },
    ],
  },
  reviews: {
    title: "Google評価4.9",
    intro: "ペットの国際渡航をEmbarpetに任せてくださったご家族が、Googleに寄せてくださった実際の声です",
    tracksAria: "Googleのお客さまレビュー",
    pauseLabel: "レビューを一時停止",
    playLabel: "レビューを再生",
    starsAria: "5つ星中5つ星",
    source: "Googleレビュー（ポルトガル語から翻訳）",
    quotes: [
      "すべてが完璧でした。チームの皆さんが愛犬ソフィアにとても辛抱強く、丁寧に接してくれました。",
      "愛犬が安全に移動できると確信して、海外渡航をすることができました。",
      "渡航に最適なクレート選びまで手伝ってもらいました。",
      "スタッフの皆さんが、うちの猫にとても丁寧で優しく接してくれます。",
      "手続き全体を通して、ペットが受けた心配りとケアは素晴らしいものでした。",
      "トールを全面的にサポートし、海外渡航の準備をすべて引き受けてくれました。",
    ],
  },
  whatsapp: {
    imageAlt: "ペットと一緒にEmbarpetのチームとWhatsAppでやり取りする様子",
    kicker: "WhatsAppでサポート",
    title: <>最初のご質問から<br />搭乗まで、<br />すべてWhatsAppで</>,
    body: <>最初のご質問から搭乗日まで、専門チームがWhatsAppでペットの渡航に関するあらゆる判断をサポートします</>,
    benefits: ["営業時間内なら2時間以内にご返信", "お使いのWhatsAppから直接", "ペットの搭乗までしっかりご案内"],
  },
  comparison: {
    kicker: "会社の選び方",
    title: "どの会社に依頼する前にも、これを聞いてください",
    tableAria: "ペット輸送会社に依頼する前に確認したい質問",
    headNeed: "会社に聞くこと",
    headAlone: "注意したい回答",
    headWithUs: "Embarpetの場合",
    rows: [
      ["IATAとIPATAの会員ですか？", "答えられない、または会員ではない", "IATAとIPATAの会員"],
      ["ブラジルから海外へ何頭のペットを送り出しましたか？", "実績があいまい", "2,000件以上の渡航実績"],
      ["フライト当日の搭乗は誰が調整しますか？", "当日は会社の誰も対応しない", "自社チームが航空会社と調整"],
      ["返信までどのくらいかかりますか？", "何日も返事がない", "営業時間内なら2時間以内"],
      ["料金の前にルートを確認してくれますか？", "ケースを見る前に支払いを求める", "ルート診断は無料"],
    ],
  },
  mosaic: {
    kicker: "実際の渡航",
    title: "あなたのペットも、一緒にたどり着けます",
    body: <>どの写真も、事前の計画のもとEmbarpetとともに渡航し、旅の先で待つご家族のもとへ向かったペットです</>,
    gridAria: "Embarpetが手がけた国際渡航の実際の様子",
    alts: ["出発前に空港にいる家族とペット", "機内の客室で移動する犬", "フライト中に窓の外を見るペット", "機内の客室で落ち着いて過ごす小型犬", "渡航後にペットと再会した家族"],
  },
  context: {
    kicker: "目的地に合わせた計画",
    closing: <>目的地がこのリストになくても大丈夫です。<strong>出発地からご家族の到着地まで、ペットの渡航全体を検討します。</strong></>,
  },
  faq: {
    kicker: "よくある質問",
    title: "ペットの渡航準備は、すべて整っていなくても大丈夫です",
    intro: <>日程が決まっていなくても、書類がそろっていなくても相談を始められます。足りないものはチームが一緒に整理します</>,
    general: [
      ["ペットを飛行機で輸送するには、どうすればよいですか？", "動物の航空輸送は、出発地、目的地、時期、動物の種類、体の大きさ、航空会社の規則を確認するところから始まります。そのうえで、客室、同伴手荷物、貨物室といった選択肢を検討し、書類の準備を計画します。"],
      ["飛行機の貨物区画は、ペットにとって快適ですか？", "同伴手荷物や貨物室で移動する場合、ペットは機内の適切な区画に乗ります。環境は航空会社、ルート、クレート、運航上の基準によって異なるため、渡航ごとに個別の確認が必要です。"],
      ["貨物区画でペットに付き添う人はいますか？", "輸送区画内でペットに人が付き添うことはありません。オペレーションは航空会社と地上スタッフが担い、該当する場合は飼い主さまが同じ便に搭乗して、搭乗の各ステップについて案内を受けます。"],
      ["短頭種の動物は飛行機に乗れますか？", "短頭種の犬や猫は、呼吸器の特性から特有の制限を受けることがあります。航空輸送が可能かどうかは、品種、健康状態、航空会社、ルート、渡航時に利用できる輸送方法によって決まります。"],
      ["動物の航空輸送は安全ですか？", "ペットの航空輸送には独自の手順、規則、配慮がありますが、安全性はしっかり計画された判断にかかっています。適切なルート、書類、正しいクレート、動物の健康状態、そして航空会社と目的地の最新の規則です。"],
      ["ペットを航空輸送に向けて、どう準備すればよいですか？", "準備には、クレートへの慣らし、必要に応じた獣医師の診察、書類、食事のリズム、フライト当日の注意点などが含まれます。適切な計画は、動物の特徴と国際ルートによって変わります。"],
      ["ペットとの海外渡航に必要なCVIとは何ですか？", "CVI（国際獣医証明書）は、ペットがブラジルから出国する際に使われる公的書類です。要件と発行は、所管当局の手続きと渡航先の国の要件に従います。"],
      ["ペットに合ったクレートは、どう選べばよいですか？", "航空輸送用のクレートは、ペットの体のサイズ、通気性、素材、輸送方法、航空会社の規則に合ったものである必要があります。適切なクレートなら、動物が自然な姿勢を保てて、渡航の仕様も満たせます。"],
    ],
  },
  finalCta: {
    imageAlt: "画面を横切るEmbarpetの飛行機",
    title: <>ペットも一緒に。<em>この渡航を計画しませんか？</em></>,
    body: <>わかっていることから教えてください。Embarpetのチームが<strong>ルート、時期、ペットの情報</strong>から検討を始めます。</>,
    note: "すべてが決まっていなくても始められます。",
  },
};

export const destinationUi: Record<ContentLocale, DestinationUi> = { "pt-BR": ptBR, en, es, ja };

export function useDestinationUi() {
  return destinationUi[contentLocale(useLocale().locale)];
}
