export type ModalitySlug = "viagem-na-cabine" | "bagagem-acompanhada" | "compartimento-de-cargas" | "suporte-emocional";

export type ModalityContent = {
  slug: ModalitySlug;
  label: string;
  eyebrow: string;
  title: string;
  titleHighlight: string;
  intro: string;
  heroImage: string;
  heroAlt: string;
  whatTitle: string;
  whatTitleHighlight: string;
  whatCards: Array<{ title: string; copy: string }>;
  whatImage: string;
  whatImageAlt: string;
  howItWorks: Array<{ number: string; title: string; copy: string }>;
  decisionTitle: string;
  decisionTitleHighlight: string;
  decisionPoints: Array<{ title: string; copy: string }>;
  faqs: Array<{ question: string; answer: string }>;
  seo: { title: string; description: string };
};
export type ModalityStorytelling = {
  reassuranceTitle: string;
  reassuranceTitleHighlight: string;
  reassuranceCopy: string;
  reassurancePoints: string[];
};

/** Textos fixos da página de modalidade (fora do conteúdo editorial de cada slug). */
export type ModalityPageCopy = {
  /** Separador entre título e destaque: espaço em idiomas latinos, vazio em japonês. */
  titleGap: string;
  nav: { authority: string; process: string; faq: string };
  analysisCta: string;
  understandCta: string;
  understandEyebrow: string;
  reassuranceEyebrow: string;
  processEyebrow: string;
  processTitle: string;
  decisionEyebrow: string;
  faqEyebrow: (label: string) => string;
  faqTitle: string;
  faqSupportTitle: string;
  faqSupportCopy: (label: string) => string;
  whatsappCta: string;
  decisionMap: {
    eyebrow: string;
    title: string;
    copy: string;
    cta: string;
    cards: [{ title: string; copy: string }, { title: string; copy: string }, { title: string; copy: string }, { title: string; copy: string }];
  };
};

export const modalityPageCopyPtBr: ModalityPageCopy = {
  titleGap: " ",
  nav: { authority: "Por que a Embarpet", process: "Como funciona", faq: "Dúvidas" },
  analysisCta: "Começar minha análise",
  understandCta: "Entender modalidade",
  understandEyebrow: "Entenda esta modalidade",
  reassuranceEyebrow: "O que muda com uma boa análise",
  processEyebrow: "Do primeiro contato ao embarque",
  processTitle: "Cada etapa existe para dar clareza à decisão",
  decisionEyebrow: "Quando ela pode fazer sentido",
  faqEyebrow: (label) => `Dúvidas sobre ${label.toLocaleLowerCase("pt-BR")}`,
  faqTitle: "Respostas antes de decidir",
  faqSupportTitle: "Ainda com dúvidas?",
  faqSupportCopy: (label) => `Fale direto com a Maya pelo WhatsApp e tire suas dúvidas sobre ${label.toLocaleLowerCase("pt-BR")} antes de decidir.`,
  whatsappCta: "Falar com a equipe",
  decisionMap: {
    eyebrow: "Mapa da decisão",
    title: "A modalidade certa nasce quando rota, caixa e prazo se encaixam",
    copy: "Bagagem acompanhada pode ser uma excelente alternativa, mas ela não é decidida só pelo desejo de ir no mesmo voo. Primeiro, a gente entende o contexto para reduzir improviso no aeroporto.",
    cta: "Ver se serve para minha rota",
    cards: [
      { title: "Tutor e pet no mesmo roteiro", copy: "A família segue no voo e a operação do pet precisa conversar com esse itinerário." },
      { title: "Caixa validada antes da reserva", copy: "Medidas, ventilação e padrão aceito pela companhia entram na decisão." },
      { title: "Companhia e rota compatíveis", copy: "Nem toda rota aceita a mesma modalidade, conexão ou prazo operacional." },
      { title: "Documentação dentro do tempo certo", copy: "O cronograma evita que exigências apareçam só perto do embarque." },
    ],
  },
};

const sharedFaqs = [
  {
    question: "Como saber qual modalidade é adequada para meu pet?",
    answer: "A decisão depende da rota, espécie, porte, caixa de transporte, prazo, companhia aérea e regras vigentes. A análise da Embarpet organiza essas variáveis antes de indicar os próximos passos.",
  },
  {
    question: "A documentação é a mesma para todos os destinos?",
    answer: "Não. Cada destino pode exigir documentos, prazos e validações próprios. Por isso a rota precisa ser lida junto com o perfil do pet e a modalidade possível.",
  },
];

/**
 * Contrato editorial da família de LPs. A composição é única; somente a
 * estratégia, a prova e as ressalvas mudam por modalidade.
 */
export const modalityContent: Record<ModalitySlug, ModalityContent> = {
  "compartimento-de-cargas": {
    slug: "compartimento-de-cargas",
    label: "Compartimento de cargas",
    eyebrow: "Transporte de animais vivos por avião",
    title: "Garanta um voo seguro",
    titleHighlight: "para o seu pet",
    intro: "Rota, raça e a data escolhida definem se o compartimento de cargas é a alternativa mais segura para a viagem.",
    heroImage: "/embarpet-compartimento-cargas-hero.webp",
    heroAlt: "Cachorro dentro de uma caixa de transporte aprovada sendo posicionada na pista, com o avião ao fundo",
    whatTitle: "Não é um plano B: é uma",
    whatTitleHighlight: "operação própria",
    whatCards: [
      { title: "Como funciona", copy: "Caixa de transporte própria para carga viva, em área do porão com a mesma pressurização e climatização da cabine." },
      { title: "Quando é usada", copy: "Planejada com antecedência quando o porte, a raça ou a rota do pet não permitem cabine ou bagagem acompanhada." },
      { title: "O que entra na análise", copy: "Rota completa, inclusive conexões, companhia aérea, porte, raça, peso e documentação sanitária exigida." },
    ],
    whatImage: "/embarpet-compartimento-cargas-cutout.webp",
    whatImageAlt: "Cachorro de grande porte sentado dentro de uma caixa de transporte aprovada para o compartimento de cargas",
    howItWorks: [
      { number: "01", title: "Lemos a rota", copy: "Origem, destino, conexão, prazo e regras atualizadas orientam a primeira decisão." },
      { number: "02", title: "Validamos o perfil do pet", copy: "Espécie, porte, raça, caixa de transporte e condição da viagem entram na análise." },
      { number: "03", title: "Organizamos a operação", copy: "Reserva, documentação, cronograma e orientações são conectados para o embarque." },
      { number: "04", title: "Acompanhamos os marcos", copy: "A família recebe clareza sobre os próximos passos conforme o serviço contratado." },
    ],
    decisionTitle: "Quando essa modalidade pode",
    decisionTitleHighlight: "fazer sentido?",
    decisionPoints: [
      { title: "Pets de portes diversos", copy: "Do pequeno ao grande porte, conforme os critérios aceitos pela companhia aérea." },
      { title: "Restrição para raças braquicefálicas", copy: "Cães e gatos de focinho curto têm restrição ou avaliação adicional pelo maior risco respiratório." },
      { title: "Fora de janelas de calor extremo", copy: "Companhias evitam voar pets em temperaturas muito altas; a data entra no planejamento da rota." },
    ],
    faqs: [
      { question: "O porão do avião é seguro para o meu pet?", answer: "A área reservada a animais vivos no porão é pressurizada e mantida em temperatura controlada, seguindo padrões internacionais de transporte de animais vivos. Não é a mesma coisa que uma área de carga comum. Dados públicos do setor nos EUA mostram taxas de incidente muito baixas nos últimos anos, mas o risco real está concentrado na operação em solo (embarque, desembarque, tempo de espera na pista), por isso rota, horário e época do ano fazem parte da análise." },
      { question: "Meu pet pode viajar no compartimento de cargas se for de focinho curto (braquicefálico)?", answer: "Raças como buldogue, pug, shih tzu e persa têm maior risco respiratório sob estresse e calor, e a maioria das companhias aéreas restringe ou proíbe essas raças no porão. Cada caso é avaliado individualmente antes de indicar essa modalidade." },
      { question: "Meu pet viaja no mesmo avião que eu?", answer: "Isso depende da reserva, da rota e do serviço disponível. Em alguns casos o tutor segue no mesmo voo; em outros, a operação precisa ser planejada de outra forma." },
      { question: "Como é escolhida a caixa de transporte?", answer: "A caixa precisa respeitar o porte do pet, ventilação, posição natural, modalidade e especificações da companhia aérea. A orientação é feita dentro da análise da viagem." },
      ...sharedFaqs,
    ],
    seo: { title: "Compartimento de Cargas para Pets | Embarpet", description: "Entenda como funciona o transporte internacional de pets em compartimento de cargas e receba uma análise da rota, do pet e da documentação." },
  },
  "viagem-na-cabine": {
    slug: "viagem-na-cabine", label: "Viagem na cabine", eyebrow: "Pet próximo ao tutor", title: "Leve seu pet na cabine", titleHighlight: "com você", intro: "A cabine é possível quando peso, porte e bolsa do pet respeitam o limite definido pela companhia aérea da sua rota.", heroImage: "/embarpet-viagem-cabine-hero.webp", heroAlt: "Cachorro pequeno dentro de uma bolsa de transporte na cabine do avião, olhando para a janela", whatTitle: "Proximidade funciona quando a", whatTitleHighlight: "rota permite", whatCards: [{ title: "Como funciona", copy: "Bolsa ou caixa rígida aprovada pela companhia aérea, acomodada sob o assento à frente do tutor durante todo o voo." }, { title: "Quando é usada", copy: "Indicada quando o peso do pet somado à bolsa fica dentro do limite da companhia, geralmente entre 8kg e 10kg, e a rota aceita essa modalidade." }, { title: "O que entra na análise", copy: "Porte, peso, espécie, medidas da bolsa, rota, conexões e a política específica da companhia aérea escolhida." }], whatImage: "/embarpet-viagem-cabine-cutout.webp", whatImageAlt: "Cachorro pequeno acomodado dentro de uma bolsa de transporte aprovada para cabine", howItWorks: [{ number:"01", title:"Analisamos os critérios", copy:"Porte, peso, espécie, rota e companhia aérea." }, { number:"02", title:"Definimos a bolsa ou caixa", copy:"A escolha precisa respeitar medidas e regras aplicáveis." }, { number:"03", title:"Organizamos documentos", copy:"A documentação acompanha o destino e o período da viagem." }, { number:"04", title:"Preparamos o embarque", copy:"A família recebe as orientações para o dia do voo." }], decisionTitle:"Quando a cabine pode ser a", decisionTitleHighlight:"melhor alternativa?", decisionPoints:[{ title: "Pets dentro dos limites da companhia", copy: "O peso do pet somado à bolsa geralmente precisa ficar entre 8kg e 10kg, conforme a companhia." }, { title: "Rotas e conexões compatíveis", copy: "Nem toda rota ou conexão aceita cabine para pets; isso é conferido antes de reservar." }, { title: "Bolsa ou caixa aprovada", copy: "A bolsa precisa respeitar as medidas de espaço sob o assento definidas pela companhia." }], faqs:[{ question:"Todo pet pequeno pode viajar na cabine?", answer:"Não. Além de porte e peso, cada companhia define critérios de bolsa, espécie, rota e disponibilidade." }, { question:"Qual o limite de peso para viajar na cabine?", answer:"Não existe um número único: a maioria das companhias soma o peso do pet à bolsa e exige um total entre 8kg e 10kg, mas o limite exato varia por companhia e precisa ser confirmado antes da reserva." }, { question:"A bolsa de transporte pode ser de qualquer modelo?", answer:"Não. A bolsa ou caixa rígida precisa respeitar as medidas de espaço sob o assento definidas pela companhia aérea escolhida, o que muda conforme a rota e a aeronave." }, ...sharedFaqs], seo:{ title:"Viagem de Pet na Cabine | Embarpet", description:"Saiba quando um pet pode viajar na cabine e entenda os critérios de porte, rota, caixa de transporte e documentação internacional." },
  },
  "bagagem-acompanhada": {
    slug:"bagagem-acompanhada", label:"Bagagem acompanhada", eyebrow:"No mesmo voo da família", title:"Viaje no mesmo voo", titleHighlight:"do seu pet", intro:"Companhia, rota e o porte do pet definem a caixa aprovada para seguir no mesmo itinerário da família.", heroImage:"/embarpet-bagagem-acompanhada-hero.webp", heroAlt:"Cachorro dentro de uma caixa de transporte rígida em um saguão de check-in de aeroporto", whatTitle:"Mesmo voo, com uma", whatTitleHighlight:"operação coordenada", whatCards: [{ title: "Como funciona", copy: "Caixa de transporte aprovada, despachada na área do porão pressurizada e climatizada, no mesmo voo do tutor." }, { title: "Quando é usada", copy: "Quando a família viaja no mesmo itinerário, mas o porte, o peso ou a raça do pet não atendem aos critérios de cabine." }, { title: "O que entra na análise", copy: "Companhia aérea, rota, conexões, porte, raça, peso e o cronograma de documentação exigido para o destino." }], whatImage: "/embarpet-bagagem-acompanhada-cutout.webp", whatImageAlt: "Cachorro ao lado de uma caixa de transporte rígida aprovada para viagem", howItWorks:[{ number:"01", title:"Conferimos a rota", copy:"Avaliamos companhia, conexões e disponibilidade." },{ number:"02", title:"Validamos o pet e a caixa", copy:"Porte, espécie e especificações da caixa orientam a reserva." },{ number:"03", title:"Coordenamos a documentação", copy:"Cada exigência é organizada dentro do cronograma." },{ number:"04", title:"Alinhamos o dia do voo", copy:"A família entende horários, entrega e retirada do pet." }], decisionTitle:"Quando essa modalidade pode", decisionTitleHighlight:"fazer sentido?", decisionPoints:[{ title: "Tutor e pet no mesmo voo", copy: "A família viaja junto, mas o pet segue em compartimento próprio, fora da cabine." }, { title: "Cabine indisponível", copy: "Quando o porte ou a raça do pet não atende aos critérios de cabine, essa modalidade mantém a família no mesmo itinerário." }, { title: "Sem restrição de focinho curto", copy: "Raças braquicefálicas exigem avaliação adicional antes de confirmar essa modalidade." }], faqs:[{ question:"Meu pet ficará perto de mim no avião?", answer:"O pet não viaja na cabine nesta modalidade. Ele segue em compartimento apropriado, no mesmo itinerário quando a rota e a reserva permitem, fisicamente separado do tutor, mas no mesmo voo." }, { question:"É seguro meu pet viajar no porão enquanto eu estou na cabine?", answer:"A área de animais vivos do porão é pressurizada e climatizada, dentro de padrões internacionais de temperatura, diferente de uma área de carga comum. Dados públicos do setor mostram taxas de incidente muito baixas, concentradas principalmente na operação em solo (embarque, desembarque, espera na pista), por isso rota, horário e época do ano entram na análise." }, { question:"Cães de focinho curto podem viajar na bagagem acompanhada?", answer:"Raças braquicefálicas (buldogue, pug, shih tzu, persa) têm restrição ou exigem avaliação adicional na maioria das companhias aéreas, pela maior sensibilidade respiratória ao estresse e ao calor. Isso é conferido antes de confirmar a modalidade." }, ...sharedFaqs], seo:{ title:"Bagagem Acompanhada para Pets | Embarpet", description:"Entenda como funciona a bagagem acompanhada para transporte internacional de pets no mesmo voo do tutor." },
  },
  "suporte-emocional": {
    slug:"suporte-emocional", label:"Suporte emocional", eyebrow:"Orientação responsável", title:"Saiba se o seu pet pode viajar", titleHighlight:"com suporte emocional", intro:"A aceitação depende da documentação apresentada e das regras vigentes de cada companhia aérea e destino.", heroImage:"/embarpet-suporte-emocional-hero.webp", heroAlt:"Cachorro usando colete de suporte emocional sendo acariciado em uma sala de embarque", whatTitle:"Clareza para decidir", whatTitleHighlight:"antes de criar expectativa", whatCards: [{ title: "Como funciona", copy: "Análise do contexto apresentado pela família, cruzada com os documentos disponíveis e as regras da companhia aérea ou do destino." }, { title: "Quando é usada", copy: "Quando a família busca clareza sobre elegibilidade antes de comprar a passagem ou assumir compromissos com a viagem." }, { title: "O que entra na análise", copy: "Documentação apresentada, política vigente da companhia aérea, regras do país de destino e o histórico do caso." }], whatImage: "/embarpet-suporte-emocional-cutout.webp", whatImageAlt: "Gato usando colete de identificação de suporte emocional", howItWorks:[{ number:"01", title:"Entendemos o contexto", copy:"A necessidade e a rota são consideradas com cuidado." },{ number:"02", title:"Lemos as regras vigentes", copy:"Companhia, destino e tipo de documento importam." },{ number:"03", title:"Orientamos os documentos", copy:"Explicamos o que precisa ser confirmado antes da viagem." },{ number:"04", title:"Indicamos próximos passos", copy:"A análise pode apontar alternativas quando necessário." }], decisionTitle:"O que precisa ser", decisionTitleHighlight:"confirmado antes de seguir?", decisionPoints:[{ title: "Critérios da companhia aérea", copy: "Cada companhia define suas próprias regras de aceitação, sem padrão único entre elas." }, { title: "Documentação aplicável ao contexto", copy: "Os documentos exigidos variam conforme o tipo de necessidade e o destino da viagem." }, { title: "Alternativas quando necessário", copy: "Se a modalidade não se aplicar, orientamos o próximo passo viável para a sua viagem." }], faqs:[{ question:"Suporte emocional garante que meu pet viaje na cabine?", answer:"Não. A aceitação depende das políticas vigentes, documentação e análise da companhia aérea. A Embarpet não promete aprovação antes dessa verificação." }, { question:"Qual documentação é aceita para comprovar a necessidade de suporte emocional?", answer:"Cada companhia aérea e cada país de destino define suas próprias exigências; a documentação apresentada é avaliada dentro do contexto da rota antes de indicar se ela atende aos critérios vigentes." }, { question:"Se o suporte emocional não for aceito, o que acontece?", answer:"A Embarpet indica a modalidade alternativa mais adequada — cabine, bagagem acompanhada ou compartimento de cargas — para que a viagem continue sendo possível." }, ...sharedFaqs], seo:{ title:"Suporte Emocional e Viagem com Pets | Embarpet", description:"Entenda como a Embarpet orienta casos de suporte emocional em viagens internacionais com pets, sem promessas de aprovação." },
  },
};

/** Conteúdo de tensão e resolução: evita uma LP técnica demais e faz cada
 * modalidade responder à dúvida que a família realmente traz para a conversa. */
export const modalityStorytelling: Record<ModalitySlug, ModalityStorytelling> = {
  "viagem-na-cabine": {
    reassuranceTitle: "Cada critério é conferido",
    reassuranceTitleHighlight: "antes de prometer a cabine",
    reassuranceCopy: "Conferimos peso, bolsa e a política da companhia antes de confirmar a reserva, para que a cabine seja uma opção real, não uma promessa.",
    reassurancePoints: ["Preferência da família considerada desde o início", "Critérios conferidos antes de reservar", "Alternativas explicadas sem perder a clareza", "Orientação sobre bolsa, peso e disponibilidade da rota"],
  },
  "bagagem-acompanhada": {
    reassuranceTitle: "Companhia, rota e caixa são conferidas",
    reassuranceTitleHighlight: "antes de qualquer reserva",
    reassuranceCopy: "Avaliamos rota, porte e raça antes da reserva, na mesma área pressurizada e climatizada usada em padrões internacionais de transporte.",
    reassurancePoints: ["Área pressurizada e climatizada, separada da carga comum", "Horário e rota avaliados para evitar temperaturas extremas", "Restrição avaliada para raças de focinho curto (braquicefálicas)", "Reserva alinhada ao mesmo voo e itinerário da família"],
  },
  "compartimento-de-cargas": {
    reassuranceTitle: "Envie seu pet com segurança",
    reassuranceTitleHighlight: "na área climatizada do avião",
    reassuranceCopy: "Avaliamos rota, raça e a data escolhida antes da reserva, na mesma área pressurizada usada em padrões internacionais de transporte de animais vivos.",
    reassurancePoints: ["Área pressurizada e climatizada, dentro de padrões internacionais", "Datas e horários avaliados para evitar calor ou frio extremos", "Restrição avaliada para raças de focinho curto (braquicefálicas)", "Caixa de transporte aprovada conforme padrão IATA"],
  },
  "suporte-emocional": {
    reassuranceTitle: "Cada caso passa por uma análise",
    reassuranceTitleHighlight: "completa e honesta",
    reassuranceCopy: "Analisamos documentação, política da companhia aérea e regras do destino antes de qualquer expectativa de embarque.",
    reassurancePoints: ["Orientação honesta antes de qualquer compromisso", "Critérios e documentos avaliados com contexto", "Alternativas quando a modalidade não se aplica", "Leitura atualizada da política de cada companhia aérea"],
  },
};
