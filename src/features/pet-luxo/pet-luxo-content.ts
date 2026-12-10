import type { ContentLocale } from "../../i18n/locale";

export type PetLuxoFaq = readonly [question: string, answer: string];

export type PetLuxoSeo = { title: string; description: string };

export type PetLuxoContent = {
  hero: { eyebrow: string; titleLead: string; titleHighlight: string; copy: string; heroFacts: string[] };
  pain: { eyebrow: string; title: string; copy: string; points: string[] };
  process: { eyebrow: string; title: string; copy: string; steps: Array<{ number: string; title: string; copy: string }> };
  eligibility: { eyebrow: string; title: string; copy: string; points: string[] };
  faqs: PetLuxoFaq[];
  cases: Array<{ image: string; alt: string; label: string }>;
};

/** Textos da própria página (navegação, CTAs, provas, seções sem conteúdo editorial). */
export type PetLuxoUi = {
  pageNavigation: { why: string; how: string; eligibility: string };
  cta: string;
  heroVideoLabel: string;
  /** Rótulo do botão que pausa e retoma o vídeo do herói (aria-pressed indica pausado). */
  heroVideoPause: string;
  authority: { eyebrow: string; title: string; tripsValue: string; tripsLabel: string; ratingValue: string; ratingLabel: string; membership: string };
  casesSection: { eyebrow: string; title: string };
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

const caseImages = ["/case-leandro-hassum.webp", "/case-talles-magno.jpg", "/case-renato-paiva.jpeg"] as const;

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
      copy: "Você não precisa correr atrás de documento nem reserva. No PetLuxo, um consultor especializado coordena a viagem do seu pet e está com ele nos marcos combinados na análise, do planejamento até o encontro com a família.",
      heroFacts: ["Consultor dedicado", "Coordenação ponta a ponta", "Elegibilidade condicionada à análise"],
    },
    pain: {
      eyebrow: "Antes de decidir",
      title: "Delegar a jornada não pode significar perder a presença",
      copy: "Quando a família não pode acompanhar o pet no mesmo voo, a maior ansiedade não é documental. É não saber quem está com ele em cada etapa, ou sentir que ele virou apenas mais uma caixa dentro de uma operação.",
      points: [
        "Medo de o pet ficar sem uma pessoa de referência durante a viagem",
        "Insegurança sobre o que acontece entre a coleta e o embarque",
        "Receio de que uma operação genérica não note o que é específico do seu pet",
      ],
    },
    process: {
      eyebrow: "Como funciona o acompanhamento",
      title: "Presença combinada em cada etapa da jornada",
      copy: "O consultor não substitui a documentação e a operação já validadas, ele soma presença física nos marcos que mais geram ansiedade à distância.",
      steps: [
        { number: "01", title: "Planejamento individual", copy: "Uma leitura própria da rota, do pet e da rotina da família antes de qualquer coleta." },
        { number: "02", title: "Presença especializada", copy: "O consultor está com o pet nos marcos definidos na análise, como a coleta e o check-in." },
        { number: "03", title: "Coordenação até o encontro", copy: "Atualizações nos marcos definidos até a entrega planejada com a família." },
      ],
    },
    eligibility: {
      eyebrow: "Para quem é",
      title: "Feito para famílias que não podem ir no mesmo voo",
      copy: "O PetLuxo é indicado hoje para pets de porte pequeno e depende da leitura da rota, da companhia aérea e da análise do caso. Não é a modalidade padrão de embarque. É um serviço adicional de acompanhamento.",
      points: [
        "Pets de porte pequeno, conforme critérios avaliados na análise",
        "Rota e companhia aérea confirmadas na análise do caso",
        "Agenda de consultores disponível para as datas da viagem",
      ],
    },
    faqs: [
      ["O PetLuxo substitui a documentação e a análise de rota?", "Não. O PetLuxo soma um consultor presente nos marcos combinados na análise; a documentação, elegibilidade e modalidade de embarque continuam sendo definidas pela análise do caso."],
      ["Qual o valor do PetLuxo?", "O escopo e o investimento do PetLuxo são definidos após a análise da rota, do porte do pet e da disponibilidade operacional. Não há valor fechado sem essa avaliação."],
      ["O PetLuxo está disponível para qualquer rota?", "A disponibilidade depende da rota, da companhia aérea e da agenda de consultores. Isso é confirmado durante a análise, junto com a elegibilidade do pet."],
      ["Meu pet precisa ser pequeno para usar o PetLuxo?", "Hoje a elegibilidade prioriza pets de porte pequeno. Casos diferentes podem ser avaliados individualmente durante a análise."],
    ],
    cases: [
      { image: caseImages[0], alt: "Leandro Hassum e equipe Embarpet no aeroporto", label: "Leandro Hassum" },
      { image: caseImages[1], alt: "Tutor com pet em Nova York", label: "Talles Magno" },
      { image: caseImages[2], alt: "Família atendida pela Embarpet durante uma jornada internacional", label: "Renato Paiva" },
    ],
  },
  en: {
    hero: {
      eyebrow: "Specialist accompaniment",
      titleLead: "Someone stays with your pet",
      titleHighlight: "the way you would",
      copy: "You do not have to chase paperwork or bookings. With PetLuxo, a specialist consultant coordinates your pet's trip and is with them at the milestones agreed in the assessment, from planning to the reunion with your family.",
      heroFacts: ["Dedicated consultant", "End-to-end coordination", "Eligibility subject to assessment"],
    },
    pain: {
      eyebrow: "Before you decide",
      title: "Handing over the journey should not mean losing presence",
      copy: "When the family cannot travel on the same flight as their pet, the biggest worry is not the paperwork. It is not knowing who is with them at each stage, or feeling they have become just another crate in an operation.",
      points: [
        "Fear that your pet will have no familiar person to rely on during the trip",
        "Uncertainty about what happens between pickup and boarding",
        "Concern that a generic operation will miss what is specific to your pet",
      ],
    },
    process: {
      eyebrow: "How the accompaniment works",
      title: "Agreed presence at every stage of the journey",
      copy: "The consultant does not replace the documentation and logistics already validated. They add physical presence at the milestones that cause the most worry from a distance.",
      steps: [
        { number: "01", title: "Individual planning", copy: "A dedicated review of the route, your pet and your family's routine before any pickup." },
        { number: "02", title: "Specialist presence", copy: "The consultant is with your pet at the milestones set in the assessment, such as pickup and check-in." },
        { number: "03", title: "Coordination through to the reunion", copy: "Updates at each agreed milestone until the planned handover to your family." },
      ],
    },
    eligibility: {
      eyebrow: "Who it is for",
      title: "Made for families who cannot take the same flight",
      copy: "PetLuxo is currently suited to small pets and depends on the route, the airline and the assessment of your case. It is not the standard way to fly. It is an additional accompaniment service.",
      points: [
        "Small pets, according to criteria reviewed in the assessment",
        "Route and airline confirmed in the assessment of your case",
        "Consultant availability for your travel dates",
      ],
    },
    faqs: [
      ["Does PetLuxo replace the documentation and route assessment?", "No. PetLuxo adds a consultant who is present at the milestones agreed in the assessment; documentation, eligibility and the travel option are still defined by the assessment of your case."],
      ["How much does PetLuxo cost?", "The scope and cost of PetLuxo are defined after reviewing the route, your pet's size and operational availability. There is no fixed price without that assessment."],
      ["Is PetLuxo available on every route?", "Availability depends on the route, the airline and the consultants' schedules. This is confirmed during the assessment, together with your pet's eligibility."],
      ["Does my pet need to be small to use PetLuxo?", "Eligibility currently prioritizes small pets. Other cases can be reviewed individually during the assessment."],
    ],
    cases: [
      { image: caseImages[0], alt: "Leandro Hassum and the Embarpet team at the airport", label: "Leandro Hassum" },
      { image: caseImages[1], alt: "Pet owner with their pet in New York", label: "Talles Magno" },
      { image: caseImages[2], alt: "Family supported by Embarpet during an international journey", label: "Renato Paiva" },
    ],
  },
  es: {
    hero: {
      eyebrow: "Acompañamiento especializado",
      titleLead: "Alguien acompaña a tu mascota",
      titleHighlight: "como lo harías tú",
      copy: "No tienes que correr detrás de documentos ni reservas. Con PetLuxo, un consultor especializado coordina el viaje de tu mascota y está con ella en los momentos acordados en la evaluación, desde la planificación hasta el reencuentro con la familia.",
      heroFacts: ["Consultor dedicado", "Coordinación de principio a fin", "Elegibilidad sujeta a evaluación"],
    },
    pain: {
      eyebrow: "Antes de decidir",
      title: "Delegar el viaje no tiene por qué significar perder la presencia",
      copy: "Cuando la familia no puede acompañar a su mascota en el mismo vuelo, la mayor preocupación no es la documentación. Es no saber quién está con ella en cada etapa, o sentir que se ha convertido en una caja más dentro de una operación.",
      points: [
        "Miedo a que tu mascota se quede sin una persona de referencia durante el viaje",
        "Incertidumbre sobre lo que ocurre entre la recogida y el embarque",
        "Temor a que una operación genérica no note lo que es propio de tu mascota",
      ],
    },
    process: {
      eyebrow: "Cómo funciona el acompañamiento",
      title: "Presencia acordada en cada etapa del viaje",
      copy: "El consultor no sustituye la documentación ni la operación ya validadas: suma presencia física en los momentos que más preocupan a distancia.",
      steps: [
        { number: "01", title: "Planificación individual", copy: "Un análisis propio de la ruta, de la mascota y de la rutina de la familia antes de cualquier recogida." },
        { number: "02", title: "Presencia especializada", copy: "El consultor está con la mascota en los momentos definidos en la evaluación, como la recogida y el check-in." },
        { number: "03", title: "Coordinación hasta el reencuentro", copy: "Actualizaciones en cada etapa definida hasta la entrega planificada a la familia." },
      ],
    },
    eligibility: {
      eyebrow: "Para quién es",
      title: "Pensado para familias que no pueden ir en el mismo vuelo",
      copy: "Hoy PetLuxo está indicado para mascotas de tamaño pequeño y depende de la ruta, de la aerolínea y de la evaluación del caso. No es la modalidad estándar de embarque. Es un servicio adicional de acompañamiento.",
      points: [
        "Mascotas de tamaño pequeño, según los criterios revisados en la evaluación",
        "Ruta y aerolínea confirmadas en la evaluación del caso",
        "Agenda de consultores disponible para las fechas del viaje",
      ],
    },
    faqs: [
      ["¿PetLuxo sustituye la documentación y el análisis de ruta?", "No. PetLuxo suma un consultor presente en los momentos acordados en la evaluación; la documentación, la elegibilidad y la modalidad de embarque siguen definiéndose en la evaluación del caso."],
      ["¿Cuánto cuesta PetLuxo?", "El alcance y la inversión de PetLuxo se definen después de evaluar la ruta, el tamaño de la mascota y la disponibilidad operativa. No hay un precio cerrado sin esa evaluación."],
      ["¿PetLuxo está disponible para cualquier ruta?", "La disponibilidad depende de la ruta, de la aerolínea y de la agenda de los consultores. Se confirma durante la evaluación, junto con la elegibilidad de la mascota."],
      ["¿Mi mascota tiene que ser pequeña para usar PetLuxo?", "Hoy la elegibilidad prioriza mascotas de tamaño pequeño. Otros casos pueden evaluarse de forma individual durante la evaluación."],
    ],
    cases: [
      { image: caseImages[0], alt: "Leandro Hassum y el equipo de Embarpet en el aeropuerto", label: "Leandro Hassum" },
      { image: caseImages[1], alt: "Tutor con su mascota en Nueva York", label: "Talles Magno" },
      { image: caseImages[2], alt: "Familia atendida por Embarpet durante un viaje internacional", label: "Renato Paiva" },
    ],
  },
  ja: {
    hero: {
      eyebrow: "専任スタッフによる同行",
      titleLead: "あなたと同じように、",
      titleHighlight: "ペットに寄り添う人がいます",
      copy: "書類や予約に追われる必要はありません。PetLuxoでは、専任コンサルタントがペットの渡航を調整し、確認の際に決めた節目でペットのそばに付き添います。計画からご家族との再会までお任せください。",
      heroFacts: ["専任コンサルタント", "最初から最後まで一貫した調整", "対象可否は個別の確認で判断"],
    },
    pain: {
      eyebrow: "ご検討の前に",
      title: "任せることは、そばにいないことではありません",
      copy: "ご家族がペットと同じ便に乗れないとき、いちばんの不安は書類ではありません。各段階で誰がそばにいるのか分からないこと、そして大きなオペレーションの中で「ただの荷物」になってしまうのではという気持ちです。",
      points: [
        "渡航中、ペットが頼れる人のいない状態になるのではという不安",
        "引き取りから搭乗までの間に何が起きるのか分からない心配",
        "画一的な対応では、ペットそれぞれの特性に気づいてもらえないのではという懸念",
      ],
    },
    process: {
      eyebrow: "同行サービスの流れ",
      title: "渡航の各段階で、事前に決めた形でそばにいます",
      copy: "コンサルタントは、確認済みの書類手続きや輸送手配に代わるものではありません。離れていると特に不安を感じやすい節目に、実際に付き添う役割を担います。",
      steps: [
        { number: "01", title: "個別の計画", copy: "引き取りの前に、ルート、ペットの様子、ご家族の生活リズムを個別に確認します。" },
        { number: "02", title: "専門スタッフの同行", copy: "引き取りやチェックインなど、確認の際に決めた節目でコンサルタントがペットに付き添います。" },
        { number: "03", title: "再会までの調整", copy: "決めた節目ごとに状況をお知らせし、予定どおりご家族へお引き渡しします。" },
      ],
    },
    eligibility: {
      eyebrow: "対象となる方",
      title: "ペットと同じ便に乗れないご家族のためのサービスです",
      copy: "PetLuxoは現在、小型のペットを対象としており、ルート、航空会社、ケースの確認結果によって提供可否が決まります。標準の輸送方法ではなく、追加の同行サービスです。",
      points: [
        "確認時の基準を満たす小型のペット",
        "ケースの確認で、ルートと航空会社が確定していること",
        "渡航日程にコンサルタントの予定が合うこと",
      ],
    },
    faqs: [
      ["PetLuxoは書類手続きやルート確認の代わりになりますか？", "いいえ。PetLuxoは、確認の際に決めた節目にコンサルタントが付き添うサービスです。書類、対象可否、輸送方法は、引き続きケースの確認に基づいて決まります。"],
      ["PetLuxoの料金はいくらですか？", "PetLuxoの内容と費用は、ルート、ペットのサイズ、対応体制を確認したうえで決まります。確認前に料金を確定することはできません。"],
      ["PetLuxoはどのルートでも利用できますか？", "ルート、航空会社、コンサルタントの予定によって異なります。ペットの対象可否とあわせて、確認の際にお知らせします。"],
      ["PetLuxoを利用するには、ペットが小型である必要がありますか？", "現在は小型のペットを優先しています。それ以外のケースも、確認の際に個別に検討します。"],
    ],
    cases: [
      { image: caseImages[0], alt: "空港でのLeandro Hassum氏とEmbarpetチーム", label: "Leandro Hassum" },
      { image: caseImages[1], alt: "ニューヨークでペットと過ごす飼い主", label: "Talles Magno" },
      { image: caseImages[2], alt: "国際渡航中にEmbarpetがサポートしたご家族", label: "Renato Paiva" },
    ],
  },
};

export const petLuxoUi: Record<ContentLocale, PetLuxoUi> = {
  "pt-BR": {
    pageNavigation: { why: "Por que delegar com um consultor", how: "Como funciona", eligibility: "Elegibilidade" },
    cta: "Avaliar meu caso",
    heroVideoLabel: "Consultora Embarpet acompanhando pets no aeroporto",
    heroVideoPause: "Pausar vídeo",
    authority: { eyebrow: "Experiência comprovada", title: "Decisões mais seguras começam com quem vive a operação", tripsValue: "+2.000", tripsLabel: "embarques realizados", ratingValue: "4,9", ratingLabel: "avaliação no Google", membership: "Membro IPATA e IATA" },
    casesSection: { eyebrow: "Clientes Embarpet", title: "Famílias que já confiaram a viagem do pet à Embarpet" },
    faqSection: { eyebrow: "Dúvidas sobre o PetLuxo", title: "Respostas antes de decidir" },
    final: { eyebrow: "Próximo passo", titleLead: "Conte a sua rota. A elegibilidade do PetLuxo", titleHighlight: "começa pela análise", copy: "Em poucos passos, reunimos as informações que ajudam a avaliar se o PetLuxo faz sentido para o seu pet e a sua viagem." },
  },
  en: {
    pageNavigation: { why: "Why use a consultant", how: "How it works", eligibility: "Eligibility" },
    cta: "Assess my case",
    heroVideoLabel: "Embarpet consultant accompanying pets at the airport",
    heroVideoPause: "Pause video",
    authority: { eyebrow: "Proven experience", title: "Safer decisions start with the people who run the operation", tripsValue: "+2,000", tripsLabel: "pet trips completed", ratingValue: "4.9", ratingLabel: "Google rating", membership: "IPATA and IATA member" },
    casesSection: { eyebrow: "Embarpet clients", title: "Families who have trusted Embarpet with their pet's trip" },
    faqSection: { eyebrow: "Questions about PetLuxo", title: "Answers before you decide" },
    final: { eyebrow: "Next step", titleLead: "Tell us your route. PetLuxo eligibility", titleHighlight: "starts with the assessment", copy: "In a few steps, we gather the information that helps us assess whether PetLuxo is right for your pet and your trip." },
  },
  es: {
    pageNavigation: { why: "Por qué delegar en un consultor", how: "Cómo funciona", eligibility: "Elegibilidad" },
    cta: "Evaluar mi caso",
    heroVideoLabel: "Consultora de Embarpet acompañando mascotas en el aeropuerto",
    heroVideoPause: "Pausar video",
    authority: { eyebrow: "Experiencia comprobada", title: "Las decisiones más seguras empiezan con quien vive la operación", tripsValue: "+2.000", tripsLabel: "embarques realizados", ratingValue: "4,9", ratingLabel: "valoración en Google", membership: "Miembro de IPATA e IATA" },
    casesSection: { eyebrow: "Clientes de Embarpet", title: "Familias que ya confiaron el viaje de su mascota a Embarpet" },
    faqSection: { eyebrow: "Dudas sobre PetLuxo", title: "Respuestas antes de decidir" },
    final: { eyebrow: "Próximo paso", titleLead: "Cuéntanos tu ruta. La elegibilidad de PetLuxo", titleHighlight: "empieza por la evaluación", copy: "En pocos pasos, reunimos la información que ayuda a evaluar si PetLuxo tiene sentido para tu mascota y tu viaje." },
  },
  ja: {
    pageNavigation: { why: "コンサルタントに任せる理由", how: "流れ", eligibility: "対象条件" },
    cta: "ケースを相談する",
    heroVideoLabel: "空港でペットに付き添うEmbarpetのコンサルタント",
    heroVideoPause: "動画を一時停止",
    authority: { eyebrow: "確かな実績", title: "安心できる判断は、現場を知る人から始まります", tripsValue: "+2,000", tripsLabel: "件の渡航実績", ratingValue: "4.9", ratingLabel: "Google評価", membership: "IPATA・IATA会員" },
    casesSection: { eyebrow: "Embarpetのお客様", title: "ペットの渡航をEmbarpetに任せたご家族" },
    faqSection: { eyebrow: "PetLuxoについてのご質問", title: "ご検討の前にお答えします" },
    final: { eyebrow: "次のステップ", titleLead: "ルートを教えてください。PetLuxoの対象可否は", titleHighlight: "ケースの確認から始まります", copy: "いくつかの質問にお答えいただくだけで、PetLuxoがペットと渡航計画に合うかを判断するための情報をお預かりします。" },
  },
};
