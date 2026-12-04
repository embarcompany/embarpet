import type { Locale } from "../../i18n/locale";

/**
 * Locales with hand-written content for the About page.
 * Mirrors `ContentLocale` / `contentLocale()` from src/i18n/locale.tsx; once that helper
 * is available on this branch, these two can be replaced by a re-export.
 */
export type ContentLocale = "pt-BR" | "en" | "es" | "ja";

const aboutLocaleFallback: Record<Locale, ContentLocale> = {
  "pt-BR": "pt-BR", "pt-PT": "pt-BR", en: "en", es: "es", ja: "ja",
  fr: "en", it: "en", de: "en", nl: "en", zh: "en", ko: "en", ar: "en", ru: "en",
};

export const aboutContentLocale = (locale: Locale): ContentLocale => aboutLocaleFallback[locale];

type TitleParts = { lead: string; em: string };
type PillarCopy = { label: string; title: string; copy: string };
type MethodologyStepCopy = { title: string; subtitle: string; copy: string };
type CaseCopy = { subtitle: string; imageAlt: string };

export type AboutCaseId = "leandro-hassum" | "talles-magno" | "renato-paiva" | "kiliquinha";

export type AboutContent = {
  navActiveLabel: string;
  headerCta: string;
  pageNavigation: { story: string; method: string; cases: string };
  /** Eight entries, matched by index to the gallery photos in AboutPage. */
  marquee: {
    ariaLabel: string;
    items: [
      { alt: string; destination: string },
      { alt: string; destination: string },
      { alt: string; destination: string },
      { alt: string; destination: string },
      { alt: string; destination: string },
      { alt: string; destination: string },
      { alt: string; destination: string },
      { alt: string; destination: string },
    ];
  };
  hero: {
    ariaLabel: string;
    titleLead: string;
    /** Rendered between titleLead and titleHighlight. */
    titleSeparator: string;
    titleHighlight: string;
    copy: string;
    primaryCta: string;
    secondaryCta: string;
  };
  origin: {
    photoAlt: string;
    eyebrow: string;
    title: TitleParts;
    leadBefore: string;
    leadStrong: string;
    leadAfter: string;
    journeyBefore: string;
    journeyQuote: string;
    today: string;
  };
  pillars: {
    eyebrow: string;
    title: TitleParts;
    intro: string;
    purpose: PillarCopy;
    mission: PillarCopy;
    vision: PillarCopy;
    valuesLabel: string;
    values: [
      { name: string; copy: string },
      { name: string; copy: string },
      { name: string; copy: string },
      { name: string; copy: string },
    ];
  };
  methodology: {
    eyebrow: string;
    title: TitleParts;
    intro: string;
    stepLabel: string;
    cta: string;
    /** Seven steps, matched by index to the step numbers and icons in AboutPage. */
    steps: [
      MethodologyStepCopy,
      MethodologyStepCopy,
      MethodologyStepCopy,
      MethodologyStepCopy,
      MethodologyStepCopy,
      MethodologyStepCopy,
      MethodologyStepCopy,
    ];
  };
  authority: {
    eyebrow: string;
    title: TitleParts;
    leadBefore: string;
    leadStrong: string;
    leadAfter: string;
    mapTitle: string;
    photoAlt: string;
  };
  cases: Record<AboutCaseId, CaseCopy>;
  final: {
    imageAlt: string;
    impactAriaLabel: string;
    impactCount: string;
    impactLine1: string;
    impactLine2: string;
    quoteBefore: string;
    quoteStrong: string;
    quoteAfter: string;
    title: TitleParts;
    copy: string;
    cta: string;
  };
  footerNote: string;
};

export const aboutSeo: Record<ContentLocale, { title: string; description: string }> = {
  "pt-BR": {
    title: "Quem Somos | Sobre a Embarpet — Especialistas em Transporte Internacional de Pets",
    description: "Conheça a Embarpet: empresa do Grupo Embarcompany especializada em mobilidade aérea internacional de animais. Conheça nossa base em Guarulhos, equipe, valores e credenciais.",
  },
  en: {
    title: "About us | Embarpet — International pet transport specialists",
    description: "Meet Embarpet, the Embarcompany Group company dedicated to international air travel for animals. Learn about our Guarulhos base, our team, our values and our credentials.",
  },
  es: {
    title: "Quiénes somos | Embarpet — Especialistas en transporte internacional de mascotas",
    description: "Conoce Embarpet, la empresa del Grupo Embarcompany especializada en el transporte aéreo internacional de animales. Conoce nuestra base en Guarulhos, nuestro equipo, valores y credenciales.",
  },
  ja: {
    title: "会社概要 | Embarpet — ペットの国際輸送の専門チーム",
    description: "Embarpetは、Embarcompanyグループの一員として動物の国際航空輸送を専門に行う会社です。グアルーリョスの拠点、チーム、大切にしている価値観と資格についてご紹介します。",
  },
};

export const aboutContent: Record<ContentLocale, AboutContent> = {
  "pt-BR": {
    navActiveLabel: "Sobre",
    headerCta: "Começar minha análise",
    pageNavigation: { story: "Nossa história", method: "Como atuamos", cases: "Casos reais" },
    marquee: {
      ariaLabel: "Galeria de embarques internacionais de pets",
      items: [
        { alt: "Pet e caixa de transporte prontos para o embarque", destination: "Canadá" },
        { alt: "Pet em deslocamento para o aeroporto", destination: "Portugal" },
        { alt: "Ave em transporte especializado", destination: "Espanha" },
        { alt: "Pet em caixa de transporte durante o deslocamento", destination: "França" },
        { alt: "Pet contemplando a vista pela janela do avião", destination: "Itália" },
        { alt: "Pet viajando confortavelmente na cabine", destination: "Argentina" },
        { alt: "Cão viajando dentro da cabine do avião", destination: "Uruguai" },
        { alt: "Pet em contexto de viagem na cabine", destination: "Estados Unidos" },
      ],
    },
    hero: {
      ariaLabel: "Apresentação institucional da Embarpet",
      titleLead: "Mais do que transportar animais.",
      titleSeparator: " ",
      titleHighlight: "Conectamos famílias pelo mundo.",
      copy: "Segurança veterinária e logística aérea internacional para o seu pet viajar em paz ao seu lado.",
      primaryCta: "Iniciar análise da viagem",
      secondaryCta: "Conhecer nossa história",
    },
    origin: {
      photoAlt: "Thamires Felix, Daiane Sarmento e cão no estúdio de TV na fundação da Embarpet",
      eyebrow: "A Fundação · 2018",
      title: { lead: "Onde o amor aos animais encontrou a ", em: "coragem de transformar a aviação." },
      leadBefore: "Fundada por ",
      leadStrong: "Daiane Sarmento e Thamires Felix",
      leadAfter: ", a Embarpet nasceu com a missão de eliminar o medo e a incerteza das viagens internacionais com animais, unindo rigor veterinário e acolhimento humano em cada detalhe.",
      journeyBefore: "A jornada começou em 2018 com um ponto de partida simples e desafiador: um capital inicial de apenas R$ 4.000 e um foco obsessivo em segurança e bem-estar. Desde o primeiro dia, um princípio inegociável norteou cada etapa: ",
      journeyQuote: "“A vida de um animal não aceita margem de erro.”",
      today: "Essa determinação transformou um propósito genuíno na maior estrutura especializada em logística aérea pet do país. Hoje, com uma equipe de mais de 30 especialistas, base operacional física e liderança nacional consolidada, a Embarpet oferece a tranquilidade necessária para que toda a família viaje unida.",
    },
    pillars: {
      eyebrow: "Identidade & Princípios",
      title: { lead: "O que guia cada decisão na ", em: "Embarpet." },
      intro: "Nossos valores não são apenas palavras em uma parede. São as diretrizes inegociáveis que garantem o bem-estar do seu pet do primeiro contato ao desembarque.",
      purpose: {
        label: "Propósito Inegociável",
        title: "Manter famílias unidas em qualquer lugar do mundo.",
        copy: "Garantir que nenhuma mudança de país signifique deixar para trás quem você ama, conduzindo cada jornada com respeito, carinho e responsabilidade.",
      },
      mission: {
        label: "Nossa Missão",
        title: "Transformar burocracia em um caminho seguro e previsível.",
        copy: "Oferecer clareza, rigor técnico e acolhimento humano para que viajar com pets seja uma experiência tranquila para toda a família.",
      },
      vision: {
        label: "Nossa Visão",
        title: "Ser a maior autoridade global em acolhimento e logística pet.",
        copy: "Elevar continuamente os padrões de segurança e conforto na aviação internacional para transporte de animais vivos.",
      },
      valuesLabel: "Nossos Valores",
      values: [
        { name: "Bem-estar animal:", copy: "Prioridade zero em qualquer decisão." },
        { name: "Rigor técnico:", copy: "Conformidade absoluta com órgãos oficiais." },
        { name: "Empatia ativa:", copy: "Cuidado genuíno com o tutor e sua família." },
        { name: "Presença real:", copy: "Acompanhamento presencial no aeroporto." },
      ],
    },
    methodology: {
      eyebrow: "Metodologia Embarpet",
      title: { lead: "Do diagnóstico inicial ao ", em: "abraço no destino." },
      intro: "Conheça a jornada completa que conecta inteligência de rota, controle de prazos e acompanhamento presencial para uma viagem sem imprevistos.",
      stepLabel: "Etapa",
      cta: "Planejar a viagem do meu pet",
      steps: [
        { title: "Diagnóstico & Mapeamento da Rota", subtitle: "Análise estratégica de perfil e destino", copy: "Avaliamos a rota, a raça e as exigências oficiais para desenhar o plano ideal e antecipar qualquer necessidade com antecedência." },
        { title: "Planejamento Cronológico de Prazos", subtitle: "Sincronia e previsibilidade em cada etapa", copy: "Estruturamos todas as datas e prazos em um cronograma claro e sem imprevistos, respeitando o tempo de cada processo." },
        { title: "Orientação Clínica & Bem-Estar", subtitle: "Saúde e preparação tranquila", copy: "Orientamos veterinários de confiança para padronizar laudos e atestados, garantindo total conformidade sanitária." },
        { title: "Reserva Aérea & Rota Otimizada", subtitle: "Conexões seguras e menor tempo de viagem", copy: "Intermediação formal com companhias aéreas internacionais, priorizando itinerários confortáveis e conexões climatizadas." },
        { title: "Ambientação & Caixa de Transporte", subtitle: "Conforto e adequação biométrica", copy: "Dimensionamento correto da caixa nos padrões internacionais e orientação de adaptação positiva para o pet viajar calmo." },
        { title: "Presença & Acompanhamento na Base GRU", subtitle: "Suporte físico no maior aeroporto do país", copy: "Nossa equipe de solo acompanha os procedimentos de fiscalização e acolhimento presencial na base de Guarulhos." },
        { title: "Voo Assistido & Reencontro no Destino", subtitle: "Tranquilidade até o primeiro abraço", copy: "Acompanhamento em tempo real durante todo o trajeto, com suporte contínuo até a família se abraçar no novo país." },
      ],
    },
    authority: {
      eyebrow: "Base Operacional & Liderança",
      title: { lead: "Estrutura própria, base operacional e ", em: "liderança internacional." },
      leadBefore: "A Embarpet é a empresa especializada em transporte aéreo de animais do ",
      leadStrong: "Grupo Embarcompany",
      leadAfter: ", ecossistema líder em mobilidade internacional. Nossa sede e equipe de solo estão estrategicamente posicionadas em Guarulhos / SP, a minutos do Aeroporto Internacional (GRU), garantindo suporte presencial no MAPA e fiscalização em tempo real.",
      mapTitle: "Localização Embarpet - Base Guarulhos",
      photoAlt: "Daiane Sarmento e Thamires Felix na sede do Grupo Embarcompany",
    },
    cases: {
      "leandro-hassum": { subtitle: "Brasil → Estados Unidos", imageAlt: "Leandro Hassum e equipe Embarpet no aeroporto" },
      "talles-magno": { subtitle: "Brasil → Estados Unidos", imageAlt: "Tutor com pet em Nova York" },
      "renato-paiva": { subtitle: "Jornada internacional com a Embarpet", imageAlt: "Renato Paiva com a equipe Embarpet" },
      kiliquinha: { subtitle: "Brasil → Estados Unidos", imageAlt: "Vídeo da Kiliquinha em contexto de viagem" },
    },
    final: {
      imageAlt: "Avião Embarpet cruzando a tela",
      impactAriaLabel: "Mais de dois mil embarques realizados",
      impactCount: "+2.000",
      impactLine1: "embarques",
      impactLine2: "realizados",
      quoteBefore: "“Documentos atravessam fronteiras. Aviões atravessam oceanos. Mas aquilo que realmente levamos de um lugar para outro é muito maior: ",
      quoteStrong: "histórias, vínculos e famílias.",
      quoteAfter: "”",
      title: { lead: "O destino pode mudar. ", em: "A família vai junto." },
      copy: "Conte o destino e os dados do seu pet. Nossa equipe começa a desenhar o plano de viagem de vocês hoje mesmo.",
      cta: "Iniciar análise da viagem",
    },
    footerNote: "Especialistas em transporte aéreo internacional de animais — Grupo Embarcompany.",
  },

  en: {
    navActiveLabel: "About",
    headerCta: "Start my assessment",
    pageNavigation: { story: "Our story", method: "How we work", cases: "Real stories" },
    marquee: {
      ariaLabel: "Gallery of international pet journeys",
      items: [
        { alt: "Pet and travel crate ready for boarding", destination: "Canada" },
        { alt: "Pet on the way to the airport", destination: "Portugal" },
        { alt: "Bird travelling with specialized care", destination: "Spain" },
        { alt: "Pet in a travel crate on the way to the airport", destination: "France" },
        { alt: "Pet looking out of the airplane window", destination: "Italy" },
        { alt: "Pet travelling comfortably in the cabin", destination: "Argentina" },
        { alt: "Dog travelling inside the airplane cabin", destination: "Uruguay" },
        { alt: "Pet ready for a trip in the cabin", destination: "United States" },
      ],
    },
    hero: {
      ariaLabel: "About Embarpet",
      titleLead: "More than moving animals.",
      titleSeparator: " ",
      titleHighlight: "We bring families together around the world",
      copy: "Veterinary care and international air logistics so your pet can travel calmly, right alongside you.",
      primaryCta: "Start my assessment",
      secondaryCta: "Read our story",
    },
    origin: {
      photoAlt: "Thamires Felix, Daiane Sarmento and a dog in a TV studio when Embarpet was founded",
      eyebrow: "Founded in 2018",
      title: { lead: "Where a love for animals found the ", em: "courage to change air travel" },
      leadBefore: "Founded by ",
      leadStrong: "Daiane Sarmento and Thamires Felix",
      leadAfter: ", Embarpet was created to take the fear and uncertainty out of international travel with animals, combining veterinary rigor with genuine human care in every detail.",
      journeyBefore: "The journey began in 2018 from a simple and demanding starting point: just R$4,000 (Brazilian reais) in initial capital and a relentless focus on safety and well-being. From day one, one principle has guided every step: ",
      journeyQuote: "“An animal’s life leaves no room for error.”",
      today: "That commitment turned a heartfelt purpose into Brazil’s largest team dedicated to pet air logistics. Today, with more than 30 specialists, a physical operations base and an established national leadership, Embarpet gives families the peace of mind to travel together.",
    },
    pillars: {
      eyebrow: "Identity and principles",
      title: { lead: "What guides every decision at ", em: "Embarpet" },
      intro: "Our values are more than words on a wall. They are the firm commitments that protect your pet’s well-being from the first conversation to arrival.",
      purpose: {
        label: "Our purpose",
        title: "Keeping families together, wherever they go",
        copy: "Making sure a move abroad never means leaving behind someone you love, and guiding every journey with respect, care and responsibility.",
      },
      mission: {
        label: "Our mission",
        title: "Turning paperwork into a safe, predictable path",
        copy: "Offering clarity, technical rigor and human care so that travelling with pets feels calm for the whole family.",
      },
      vision: {
        label: "Our vision",
        title: "To be the global reference in pet care and air logistics",
        copy: "Continuously raising safety and comfort standards for live animals in international aviation.",
      },
      valuesLabel: "Our values",
      values: [
        { name: "Animal welfare:", copy: "The first priority in every decision." },
        { name: "Technical rigor:", copy: "Full compliance with official authorities." },
        { name: "Active empathy:", copy: "Genuine care for each pet parent and their family." },
        { name: "Real presence:", copy: "In-person support at the airport." },
      ],
    },
    methodology: {
      eyebrow: "The Embarpet method",
      title: { lead: "From the first assessment to the ", em: "reunion at the destination" },
      intro: "See the full journey, combining route planning, deadline control and in-person support for a trip without surprises.",
      stepLabel: "Step",
      cta: "Plan my pet’s trip",
      steps: [
        { title: "Assessment and route mapping", subtitle: "A careful look at your pet and destination", copy: "We review the route, breed and official requirements to design the right plan and anticipate every need well in advance." },
        { title: "Timeline planning", subtitle: "Clear timing at every stage", copy: "We organize every date and deadline into a clear schedule, respecting the time each process needs." },
        { title: "Veterinary guidance and well-being", subtitle: "Health and calm preparation", copy: "We guide trusted veterinarians so reports and certificates follow the same standard and meet every health requirement." },
        { title: "Flight booking and route planning", subtitle: "Safe connections and shorter travel times", copy: "We work directly with international airlines, prioritizing comfortable itineraries and climate-controlled connections." },
        { title: "Crate fitting and familiarization", subtitle: "Comfort and the right size", copy: "We size the crate to international standards and guide a positive adjustment period so your pet travels calmly." },
        { title: "On-site support at our GRU base", subtitle: "In-person help at Brazil’s busiest airport", copy: "Our ground team accompanies inspection procedures and welcomes you in person at our Guarulhos base." },
        { title: "Monitored flight and reunion", subtitle: "Peace of mind until the first hug", copy: "Real-time updates throughout the journey, with ongoing support until your family is together again in the new country." },
      ],
    },
    authority: {
      eyebrow: "Operations base and leadership",
      title: { lead: "Our own structure, a local base and ", em: "international experience" },
      leadBefore: "Embarpet is the animal air transport company of the ",
      leadStrong: "Embarcompany Group",
      leadAfter: ", a leading international mobility group. Our office and ground team are based in Guarulhos, São Paulo, minutes from the international airport (GRU), so we can provide in-person support with MAPA (Brazil’s Ministry of Agriculture) and inspections as they happen.",
      mapTitle: "Embarpet location - Guarulhos base",
      photoAlt: "Daiane Sarmento and Thamires Felix at the Embarcompany Group headquarters",
    },
    cases: {
      "leandro-hassum": { subtitle: "Brazil → United States", imageAlt: "Leandro Hassum and the Embarpet team at the airport" },
      "talles-magno": { subtitle: "Brazil → United States", imageAlt: "Pet parent with their pet in New York" },
      "renato-paiva": { subtitle: "An international journey with Embarpet", imageAlt: "Renato Paiva with the Embarpet team" },
      kiliquinha: { subtitle: "Brazil → United States", imageAlt: "Video of Kiliquinha on her trip" },
    },
    final: {
      imageAlt: "Embarpet airplane crossing the screen",
      impactAriaLabel: "More than two thousand pet journeys completed",
      impactCount: "2,000+",
      impactLine1: "journeys",
      impactLine2: "completed",
      quoteBefore: "“Documents cross borders. Planes cross oceans. But what we really carry from one place to another is much bigger: ",
      quoteStrong: "stories, bonds and families.",
      quoteAfter: "”",
      title: { lead: "The destination may change. ", em: "The family stays together" },
      copy: "Tell us the destination and a few details about your pet. Our team will start shaping your travel plan today.",
      cta: "Start my assessment",
    },
    footerNote: "Specialists in international air transport for animals — Embarcompany Group.",
  },

  es: {
    navActiveLabel: "Quiénes somos",
    headerCta: "Comenzar mi análisis",
    pageNavigation: { story: "Nuestra historia", method: "Cómo trabajamos", cases: "Casos reales" },
    marquee: {
      ariaLabel: "Galería de viajes internacionales de mascotas",
      items: [
        { alt: "Mascota y transportín listos para el embarque", destination: "Canadá" },
        { alt: "Mascota de camino al aeropuerto", destination: "Portugal" },
        { alt: "Ave en transporte especializado", destination: "España" },
        { alt: "Mascota en su transportín durante el trayecto", destination: "Francia" },
        { alt: "Mascota mirando por la ventanilla del avión", destination: "Italia" },
        { alt: "Mascota viajando cómodamente en la cabina", destination: "Argentina" },
        { alt: "Perro viajando dentro de la cabina del avión", destination: "Uruguay" },
        { alt: "Mascota preparada para viajar en cabina", destination: "Estados Unidos" },
      ],
    },
    hero: {
      ariaLabel: "Presentación institucional de Embarpet",
      titleLead: "Mucho más que transportar animales.",
      titleSeparator: " ",
      titleHighlight: "Conectamos familias en todo el mundo",
      copy: "Seguridad veterinaria y logística aérea internacional para que tu mascota viaje tranquila a tu lado.",
      primaryCta: "Comenzar mi análisis",
      secondaryCta: "Conocer nuestra historia",
    },
    origin: {
      photoAlt: "Thamires Felix, Daiane Sarmento y un perro en un estudio de TV en la fundación de Embarpet",
      eyebrow: "La fundación · 2018",
      title: { lead: "Donde el amor por los animales encontró el ", em: "valor para transformar la aviación" },
      leadBefore: "Fundada por ",
      leadStrong: "Daiane Sarmento y Thamires Felix",
      leadAfter: ", Embarpet nació con la misión de eliminar el miedo y la incertidumbre de los viajes internacionales con animales, uniendo rigor veterinario y atención humana en cada detalle.",
      journeyBefore: "El camino comenzó en 2018 con un punto de partida sencillo y exigente: un capital inicial de solo R$ 4.000 (reales brasileños) y un enfoque constante en la seguridad y el bienestar. Desde el primer día, un principio innegociable ha guiado cada etapa: ",
      journeyQuote: "“La vida de un animal no admite margen de error.”",
      today: "Ese compromiso convirtió un propósito genuino en la mayor estructura especializada en logística aérea de mascotas de Brasil. Hoy, con un equipo de más de 30 especialistas, una base operativa propia y un liderazgo nacional consolidado, Embarpet ofrece la tranquilidad necesaria para que toda la familia viaje unida.",
    },
    pillars: {
      eyebrow: "Identidad y principios",
      title: { lead: "Lo que guía cada decisión en ", em: "Embarpet" },
      intro: "Nuestros valores no son solo palabras en una pared. Son los compromisos innegociables que protegen el bienestar de tu mascota desde el primer contacto hasta la llegada.",
      purpose: {
        label: "Nuestro propósito",
        title: "Mantener a las familias unidas en cualquier lugar del mundo",
        copy: "Que ningún cambio de país signifique dejar atrás a quien amas, acompañando cada viaje con respeto, cariño y responsabilidad.",
      },
      mission: {
        label: "Nuestra misión",
        title: "Convertir los trámites en un camino seguro y previsible",
        copy: "Ofrecer claridad, rigor técnico y atención humana para que viajar con mascotas sea una experiencia tranquila para toda la familia.",
      },
      vision: {
        label: "Nuestra visión",
        title: "Ser la referencia global en cuidado y logística de mascotas",
        copy: "Elevar de forma continua los estándares de seguridad y confort en la aviación internacional para el transporte de animales vivos.",
      },
      valuesLabel: "Nuestros valores",
      values: [
        { name: "Bienestar animal:", copy: "La primera prioridad en cada decisión." },
        { name: "Rigor técnico:", copy: "Cumplimiento total con los organismos oficiales." },
        { name: "Empatía activa:", copy: "Cuidado genuino del tutor y su familia." },
        { name: "Presencia real:", copy: "Acompañamiento presencial en el aeropuerto." },
      ],
    },
    methodology: {
      eyebrow: "Metodología Embarpet",
      title: { lead: "Del análisis inicial al ", em: "abrazo en el destino" },
      intro: "Conoce el recorrido completo que une planificación de ruta, control de plazos y acompañamiento presencial para un viaje sin imprevistos.",
      stepLabel: "Etapa",
      cta: "Planificar el viaje de mi mascota",
      steps: [
        { title: "Análisis y mapeo de la ruta", subtitle: "Evaluación del perfil y del destino", copy: "Evaluamos la ruta, la raza y los requisitos oficiales para diseñar el plan adecuado y anticipar cada necesidad con tiempo." },
        { title: "Planificación de plazos", subtitle: "Orden y previsibilidad en cada etapa", copy: "Organizamos todas las fechas y plazos en un cronograma claro, respetando el tiempo que necesita cada proceso." },
        { title: "Orientación veterinaria y bienestar", subtitle: "Salud y una preparación tranquila", copy: "Orientamos a veterinarios de confianza para unificar informes y certificados y cumplir todos los requisitos sanitarios." },
        { title: "Reserva aérea y ruta optimizada", subtitle: "Conexiones seguras y menos tiempo de viaje", copy: "Gestionamos directamente con aerolíneas internacionales, priorizando itinerarios cómodos y conexiones climatizadas." },
        { title: "Transportín y adaptación", subtitle: "Comodidad y la medida adecuada", copy: "Dimensionamos el transportín según los estándares internacionales y orientamos una adaptación positiva para que tu mascota viaje tranquila." },
        { title: "Acompañamiento en nuestra base de GRU", subtitle: "Apoyo presencial en el mayor aeropuerto de Brasil", copy: "Nuestro equipo de tierra acompaña los procedimientos de inspección y te recibe en persona en nuestra base de Guarulhos." },
        { title: "Vuelo acompañado y reencuentro", subtitle: "Tranquilidad hasta el primer abrazo", copy: "Seguimiento en tiempo real durante todo el trayecto, con apoyo continuo hasta que la familia vuelva a abrazarse en el nuevo país." },
      ],
    },
    authority: {
      eyebrow: "Base operativa y liderazgo",
      title: { lead: "Estructura propia, base operativa y ", em: "experiencia internacional" },
      leadBefore: "Embarpet es la empresa especializada en transporte aéreo de animales del ",
      leadStrong: "Grupo Embarcompany",
      leadAfter: ", referente en movilidad internacional. Nuestra sede y nuestro equipo de tierra están en Guarulhos (São Paulo), a pocos minutos del Aeropuerto Internacional (GRU), lo que nos permite ofrecer apoyo presencial ante el MAPA (Ministerio de Agricultura de Brasil) y en las inspecciones en tiempo real.",
      mapTitle: "Ubicación de Embarpet - Base Guarulhos",
      photoAlt: "Daiane Sarmento y Thamires Felix en la sede del Grupo Embarcompany",
    },
    cases: {
      "leandro-hassum": { subtitle: "Brasil → Estados Unidos", imageAlt: "Leandro Hassum y el equipo de Embarpet en el aeropuerto" },
      "talles-magno": { subtitle: "Brasil → Estados Unidos", imageAlt: "Tutor con su mascota en Nueva York" },
      "renato-paiva": { subtitle: "Un viaje internacional con Embarpet", imageAlt: "Renato Paiva con el equipo de Embarpet" },
      kiliquinha: { subtitle: "Brasil → Estados Unidos", imageAlt: "Video de Kiliquinha durante su viaje" },
    },
    final: {
      imageAlt: "Avión de Embarpet cruzando la pantalla",
      impactAriaLabel: "Más de dos mil viajes realizados",
      impactCount: "+2.000",
      impactLine1: "viajes",
      impactLine2: "realizados",
      quoteBefore: "“Los documentos cruzan fronteras. Los aviones cruzan océanos. Pero lo que realmente llevamos de un lugar a otro es mucho más grande: ",
      quoteStrong: "historias, vínculos y familias.",
      quoteAfter: "”",
      title: { lead: "El destino puede cambiar. ", em: "La familia viaja unida" },
      copy: "Cuéntanos el destino y los datos de tu mascota. Nuestro equipo empezará hoy mismo a diseñar su plan de viaje.",
      cta: "Comenzar mi análisis",
    },
    footerNote: "Especialistas en transporte aéreo internacional de animales — Grupo Embarcompany.",
  },

  ja: {
    navActiveLabel: "会社概要",
    headerCta: "相談を始める",
    pageNavigation: { story: "私たちの歩み", method: "サポートの流れ", cases: "実際の事例" },
    marquee: {
      ariaLabel: "ペットの国際渡航ギャラリー",
      items: [
        { alt: "搭乗の準備が整ったペットとキャリー", destination: "カナダ" },
        { alt: "空港へ向かうペット", destination: "ポルトガル" },
        { alt: "専門的な輸送中の鳥", destination: "スペイン" },
        { alt: "移動中のキャリーに入ったペット", destination: "フランス" },
        { alt: "飛行機の窓から景色を眺めるペット", destination: "イタリア" },
        { alt: "機内で快適に過ごすペット", destination: "アルゼンチン" },
        { alt: "飛行機の客室内で過ごす犬", destination: "ウルグアイ" },
        { alt: "機内持ち込みで旅をするペット", destination: "アメリカ" },
      ],
    },
    hero: {
      ariaLabel: "Embarpetのご紹介",
      titleLead: "動物を運ぶだけでなく、",
      titleSeparator: "",
      titleHighlight: "世界中の家族をつなぎます",
      copy: "獣医学に基づく安全管理と国際航空輸送で、ペットが安心してあなたと一緒に旅立てるようサポートします。",
      primaryCta: "相談を始める",
      secondaryCta: "私たちの歩みを見る",
    },
    origin: {
      photoAlt: "Embarpet創業時、テレビスタジオで犬と一緒に写るThamires FelixとDaiane Sarmento",
      eyebrow: "創業 · 2018年",
      title: { lead: "動物への愛情が、", em: "航空輸送を変える勇気になりました" },
      leadBefore: "",
      leadStrong: "Daiane SarmentoとThamires Felix",
      leadAfter: "が創業したEmbarpetは、動物との海外渡航から不安や迷いをなくすことを使命に生まれました。獣医学的な厳密さと、人に寄り添うサポートを細部まで大切にしています。",
      journeyBefore: "2018年、わずか4,000レアル（ブラジルレアル）の資本金と、安全と動物福祉への徹底したこだわりから歩みが始まりました。創業当初から、すべての工程を導いてきた揺るがない原則があります。",
      journeyQuote: "「動物の命に、誤差は許されない」",
      today: "その思いが、ブラジル最大のペット航空輸送の専門チームへと成長しました。現在は30名以上の専門スタッフ、実際の拠点、国内での確かな実績をもとに、家族そろって安心して旅立てるようお手伝いしています。",
    },
    pillars: {
      eyebrow: "私たちの理念",
      title: { lead: "Embarpetのすべての判断を", em: "支えるもの" },
      intro: "私たちの価値観は、壁に掲げるだけの言葉ではありません。最初のご相談から到着まで、ペットの健やかさを守るための揺るがない指針です。",
      purpose: {
        label: "存在意義",
        title: "世界のどこにいても、家族が一緒にいられるように",
        copy: "海外への移住が、大切な家族を置いていくことにならないように。一つひとつの旅に、敬意と愛情、責任を持って向き合います。",
      },
      mission: {
        label: "ミッション",
        title: "複雑な手続きを、安全で見通しのよい道のりに",
        copy: "わかりやすさ、技術的な正確さ、人に寄り添うサポートで、ペットとの旅を家族みんなにとって穏やかな体験にします。",
      },
      vision: {
        label: "ビジョン",
        title: "ペットのケアと航空輸送で、世界の信頼される存在に",
        copy: "国際航空における生体輸送の安全性と快適さの基準を、これからも高め続けます。",
      },
      valuesLabel: "大切にしている価値観",
      values: [
        { name: "動物福祉：", copy: "あらゆる判断で最優先にします。" },
        { name: "技術的な正確さ：", copy: "公的機関の要件を確実に満たします。" },
        { name: "寄り添う姿勢：", copy: "飼い主さまとご家族に心を込めて向き合います。" },
        { name: "現場での対応：", copy: "空港でスタッフが直接サポートします。" },
      ],
    },
    methodology: {
      eyebrow: "Embarpetのサポートの流れ",
      title: { lead: "最初のご相談から", em: "到着先での再会まで" },
      intro: "ルート設計、スケジュール管理、現地での立ち会いを組み合わせ、予期せぬトラブルのない旅を目指す一連の流れをご紹介します。",
      stepLabel: "ステップ",
      cta: "ペットの渡航を計画する",
      steps: [
        { title: "状況の確認とルート設計", subtitle: "ペットと渡航先に合わせた検討", copy: "ルート、犬種・猫種、公的な要件を確認し、最適な計画を立てて必要な準備を前もってご案内します。" },
        { title: "スケジュールの計画", subtitle: "各ステップを見通しよく", copy: "すべての日程と期限を、それぞれの手続きに必要な期間を踏まえたわかりやすいスケジュールにまとめます。" },
        { title: "獣医学的なサポートと健康管理", subtitle: "健康と穏やかな準備のために", copy: "信頼できる獣医師と連携し、診断書や証明書の書式をそろえて衛生要件を確実に満たします。" },
        { title: "航空便の手配とルートの最適化", subtitle: "安全な乗り継ぎと短い移動時間", copy: "国際航空会社と正式にやり取りし、快適な旅程と空調の整った乗り継ぎを優先します。" },
        { title: "キャリー選びと慣らし", subtitle: "快適さと適切なサイズ", copy: "国際基準に合ったキャリーのサイズを選び、ペットが落ち着いて旅立てるよう前向きな慣らし方をご案内します。" },
        { title: "GRU拠点での立ち会い", subtitle: "ブラジル最大の空港でのサポート", copy: "地上スタッフが検査手続きに立ち会い、グアルーリョスの拠点で直接お迎えします。" },
        { title: "フライト中の見守りと再会", subtitle: "最初のハグまで安心を", copy: "移動中はリアルタイムで状況を確認し、新しい国でご家族が再会するまでサポートを続けます。" },
      ],
    },
    authority: {
      eyebrow: "拠点と実績",
      title: { lead: "自社の体制と拠点、そして", em: "国際的な経験" },
      leadBefore: "Embarpetは、国際的なモビリティ事業を展開する",
      leadStrong: "Embarcompanyグループ",
      leadAfter: "の一員として、動物の航空輸送を専門に行っています。本社と地上スタッフはサンパウロ州グアルーリョスにあり、国際空港（GRU）から数分の距離です。そのため、MAPA（ブラジル農牧供給省）での手続きや検査にもその場で対応できます。",
      mapTitle: "Embarpetの所在地 - グアルーリョス拠点",
      photoAlt: "Embarcompanyグループ本社でのDaiane SarmentoとThamires Felix",
    },
    cases: {
      "leandro-hassum": { subtitle: "ブラジル → アメリカ", imageAlt: "空港でのLeandro HassumとEmbarpetチーム" },
      "talles-magno": { subtitle: "ブラジル → アメリカ", imageAlt: "ニューヨークでペットと過ごす飼い主さま" },
      "renato-paiva": { subtitle: "Embarpetと歩んだ海外への旅", imageAlt: "Embarpetチームと一緒のRenato Paiva" },
      kiliquinha: { subtitle: "ブラジル → アメリカ", imageAlt: "旅の途中のKiliquinhaの動画" },
    },
    final: {
      imageAlt: "画面を横切るEmbarpetの飛行機",
      impactAriaLabel: "2,000件以上の渡航実績",
      impactCount: "2,000+",
      impactLine1: "件の",
      impactLine2: "渡航実績",
      quoteBefore: "「書類は国境を越え、飛行機は海を越えます。けれど、私たちが本当に運んでいるのはもっと大きなもの。",
      quoteStrong: "それは物語であり、絆であり、家族です。",
      quoteAfter: "」",
      title: { lead: "行き先が変わっても、", em: "家族はいつも一緒です" },
      copy: "渡航先とペットの情報をお知らせください。今日から、チームが旅の計画づくりを始めます。",
      cta: "相談を始める",
    },
    footerNote: "動物の国際航空輸送の専門チーム — Embarcompanyグループ",
  },
};
