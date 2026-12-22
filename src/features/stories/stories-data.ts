import type { Story } from "./stories-types";

/** Histórias publicadas (piloto em pt-BR), geradas das pastas de projeto do marketing (extraídas do material de cada caso). Só o primeiro nome do tutor. */
/* ATENÇÃO: as avaliações com "placeholder": true são textos de teste pedidos pelo Igor só para ver o layout.
   Elas aparecem só no ambiente local e nunca no site publicado. Trocar pelas avaliações reais de cada família. */
export const stories: Story[] = [
  {
    "slug": "theo-manu",
    "featured": true,
    "hook": "Cão de serviço viaja junto, e a gente foi do lado da família o voo inteiro",
    "pets": "Theo e Manu",
    "species": "cães",
    "tutorFirstName": null,
    "origin": "Lima (Peru)",
    "originCode": "PE",
    "routeLabel": "Peru para o Canadá",
    "destinationCity": "Toronto",
    "destinationCountry": "Canadá",
    "countryCode": "CA",
    "direction": "saindo",
    "modality": "cabine",
    "title": "POV: voamos na cabine do Peru ao Canadá",
    "summary": "Oi, gente! A gente é o Theo e a Manu. Saímos de Lima de madrugada, passamos pelo Panamá e chegamos em Toronto, sempre na cabine, do lado da nossa família",
    "cover": "/historias/theo-manu/cover.webp",
    "coverAlt": "Theo e Manu, dois golden retrievers, sentados ao lado das malas no check-in do aeroporto de Lima",
    "moments": [
      {
        "key": "preparacao",
        "title": "Chegamos de madrugada",
        "text": "Chegamos quatro horas antes do voo, de madrugada. Deu tempo de uma última farejada lá fora",
        "image": "/historias/theo-manu/preparacao.webp",
        "alt": "Golden retriever sorrindo para a câmera no piso do aeroporto de Lima"
      },
      {
        "key": "aeroporto",
        "title": "Na cabine, do lado da família",
        "text": "Cão de serviço viaja na cabine. Mesmo com a correria no avião, ficamos deitadinhos e tranquilos",
        "image": "/historias/theo-manu/aeroporto.webp",
        "alt": "Golden retriever cochilando encostado na janela da cabine do avião"
      },
      {
        "key": "chegada",
        "title": "Quase 24 horas depois, Toronto",
        "text": "Paramos no Panamá pra almoçar e descansar. Em Toronto, fomos direto pro espaço pet",
        "image": "/historias/theo-manu/chegada.webp",
        "alt": "Golden retriever desembarcando pela ponte de embarque no aeroporto de Toronto"
      }
    ],
    "quote": "Não posso dizer que foi uma viagem fácil, mas teria sido muito mais difícil sem a assessoria da Embarpet",
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Equipe muito organizada, respondia rápido e deixou a viagem tranquila para a gente e para o pet",
      "author": "Família de Theo e Manu",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    },
    "quoteBy": "tutor",
    "heroImages": [
      {
        "src": "/historias/theo-manu/hero-1.webp",
        "position": "center 54%"
      },
      {
        "src": "/historias/theo-manu/hero-2.webp",
        "position": "center 60%"
      },
      {
        "src": "/historias/theo-manu/hero-3.webp",
        "position": "center 95%"
      },
      {
        "src": "/historias/theo-manu/hero-4.webp",
        "position": "center 66%"
      },
      {
        "src": "/historias/theo-manu/hero-5.webp",
        "position": "center 69%"
      }
    ]
  },
  {
    "slug": "araras-porto",
    "hook": "Meses de papelada e, no fim, a casa nova no Porto",
    "pets": "As araras",
    "species": "aves",
    "tutorFirstName": null,
    "origin": "São Paulo (SP)",
    "destinationCity": "Porto",
    "destinationCountry": "Portugal",
    "countryCode": "PT",
    "direction": "saindo",
    "modality": null,
    "title": "POV: somos araras e voamos até o Porto",
    "summary": "Oi, gente! A gente é a turma das araras. Depois de meses de papelada, a Embarpet levou a gente até o Porto, onde a família esperava",
    "cover": "/historias/araras-porto/cover.webp",
    "coverAlt": "Duas araras azuis e amarelas pousadas em cima de uma caixa de madeira",
    "moments": [
      {
        "key": "preparacao",
        "title": "Caixas prontas",
        "text": "Foram meses de papelada até tudo ser liberado. No dia, as caixas de madeira já esperavam a gente",
        "image": "/historias/araras-porto/preparacao.webp",
        "alt": "Caixas de transporte de madeira com janelas de grade sobre uma mesa, com aves visíveis lá dentro"
      },
      {
        "key": "aeroporto",
        "title": "Espiando pela janelinha",
        "text": "Da grade da caixa, deu pra espiar tudo. A equipe inteira estava empenhada em fazer dar certo",
        "image": "/historias/araras-porto/aeroporto.webp",
        "alt": "Ave amarela, vermelha e verde atrás da grade da janelinha de uma caixa de madeira"
      },
      {
        "key": "chegada",
        "title": "E deu certo!",
        "text": "Chegamos ao Porto pra viver com a família. Agora é só abrir as asas na casa nova",
        "image": "/historias/araras-porto/chegada.webp",
        "alt": "Duas araras azuis e amarelas em cima de uma gaiola"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "portugal",
    "review": {
      "text": "Foram meses de angústia até a desburocratização total das araras e todos da empresa estavam empanhados em fazer dar certo, e deu! Recomendo sempre, vocês são Luz na vida das pessoas e de seus animais pets!",
      "author": "Andressa",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "gatos-nova-york",
    "hook": "Uma noite no hotelzinho em São Paulo e reencontro em Nova York",
    "pets": "3 gatos",
    "species": "gatos",
    "tutorFirstName": null,
    "origin": "Brasília (DF)",
    "destinationCity": "Nova York",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": "carga",
    "title": "POV: somos 3 gatos rumo a Nova York",
    "summary": "Oi, gente! A gente é um trio de gatos. Saímos de Brasília, passamos a noite no hotelzinho em São Paulo e, no dia seguinte, voamos até Nova York",
    "cover": "/historias/gatos-nova-york/cover.webp",
    "card": {
      "position": "center 80%"
    },
    "coverAlt": "Gato preto e branco sentado no parapeito de uma janela",
    "moments": [
      {
        "key": "aeroporto",
        "title": "Três caixas, um voo",
        "text": "Depois de uma noite no hotelzinho em São Paulo, embarcamos os três juntos pra Nova York",
        "image": "/historias/gatos-nova-york/aeroporto.webp",
        "alt": "Três caixas de transporte de gato empilhadas num galpão com grades amarelas"
      },
      {
        "key": "chegada",
        "title": "Calçada nova",
        "text": "Três caixas na calçada, em frente ao prédio novo. Nova York, chegamos!",
        "image": "/historias/gatos-nova-york/chegada.webp",
        "alt": "Três caixas de transporte de gato na calçada em frente a um prédio de tijolos"
      },
      {
        "key": "reencontro",
        "title": "Cada um no seu canto",
        "text": "Fazia quatro meses que a família esperava a gente. Agora cada um já escolheu seu cantinho",
        "image": "/historias/gatos-nova-york/reencontro.webp",
        "alt": "Gato branco deitado numa poltrona de estampa de oncinha"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "A embarpet foi a empresa que escolhi pra embarcar os 3 sozinhos via cargo. Foram despachados de Brasília para São Paulo, ficaram no hotelzinho da embarpet com todos os cuidados possíveis e muitas atualizações em vídeo e foto. No dia seguinte embarcaram para Nova York e finalmente nos encontramos.",
      "author": "Guilherme",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "maya-nova-york",
    "hook": "Banho e descanso em São Paulo antes do voo longo",
    "pets": "Maya",
    "species": "cão",
    "tutorFirstName": null,
    "origin": "Brasília (DF)",
    "destinationCity": "Nova York",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": null,
    "title": "POV: estrada, hotel e voo até Nova York",
    "summary": "Oi, gente! Eu sou a Maya. Saí de Brasília de carro, descansei no hotel parceiro em São Paulo e voei até Nova York",
    "cover": "/historias/maya-nova-york/cover.webp",
    "card": {
      "position": "center 75%"
    },
    "coverAlt": "Maya, golden retriever, deitada na grama ao lado de um arbusto de hortênsias",
    "moments": [
      {
        "key": "preparacao",
        "title": "Pausa no hotel",
        "text": "Depois da estrada até São Paulo, teve banho, água e descanso no hotel parceiro",
        "image": "/historias/maya-nova-york/preparacao.webp",
        "alt": "Golden retriever de bandana branca bebendo água numa tigela roxa"
      },
      {
        "key": "aeroporto",
        "title": "Hora de embarcar",
        "text": "Teve atraso no caminho, mas a Embarpet resolveu tudo e o voo saiu como planejado",
        "image": "/historias/maya-nova-york/aeroporto.webp",
        "alt": "Golden retriever dentro de uma caixa de transporte de madeira com janela de grade"
      },
      {
        "key": "chegada",
        "title": "Rua nova pra farejar",
        "text": "Cheguei a Nova York e já fui conhecer a vizinhança. Muita grama pra farejar",
        "image": "/historias/maya-nova-york/chegada.webp",
        "alt": "Golden retriever em pé numa entrada de garagem, com casas e gramados ao fundo"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "A Embarpet foi essencial no transporte da minha filha canina de São Paulo para Nova York. Uma jornada longa, naturalmente cercada de ansiedade, mas que aconteceu de forma segura e tranquila, graças a Deus e ao suporte impecável da equipe. Durante o processo, enfrentamos alguns atrasos por parte da facility, mas a Embarpet solucionou tudo com eficiência, garantindo que a viagem ocorresse conforme o planejado.",
      "author": "Amanda",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "shakinho-miami",
    "hook": "Pouco tempo pra organizar tudo, e deu certo do mesmo jeito",
    "pets": "Shakinho",
    "species": "cão",
    "tutorFirstName": null,
    "origin": "Brasília (DF)",
    "destinationCity": "Miami",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": null,
    "title": "POV: prazo curto e cheguei a Miami",
    "summary": "Oi, gente! Eu sou o Shakinho. Minha família tinha pouco tempo pra organizar a viagem de Brasília a Miami, e a Embarpet fez tudo dar certo",
    "cover": "/historias/shakinho-miami/cover.webp",
    "coverAlt": "Shakinho, cão de pelo branco e cinza, deitado num sofá laranja olhando para a câmera",
    "moments": [
      {
        "key": "preparacao",
        "title": "Corrida contra o tempo",
        "text": "Era muito documento e pouco tempo. A Embarpet cuidou de cada detalhe com a minha família",
        "image": "/historias/shakinho-miami/preparacao.webp",
        "alt": "Cão de pelo branco e cinza num corredor de grama sintética cercado por paredes de metal"
      },
      {
        "key": "chegada",
        "title": "Cheguei bem",
        "text": "Deu tudo certo e cheguei com segurança. Agora é só descansar no sofá",
        "image": "/historias/shakinho-miami/chegada.webp",
        "alt": "Cão de pelo branco e cinza deitado num sofá laranja olhando para a câmera"
      },
      {
        "key": "reencontro",
        "title": "Colo apertado",
        "text": "No final, teve abraço apertado. Valeu cada minuto de correria",
        "image": "/historias/shakinho-miami/reencontro.webp",
        "alt": "Pessoa de cabelo longo sorrindo com o cão de pelo branco e cinza no colo"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "Tivemos um prazo bem apertado para organizar toda a viagem do nosso Shakinho de Brasília para Miami, e a Embarpet foi essencial para que tudo desse certo! ... No final, foi tudo um sucesso, e nosso Shakinho chegou bem, com segurança.",
      "author": "Francielly",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "ciri-los-angeles",
    "hook": "Colo, vídeo e AirTag no caminho até Los Angeles",
    "pets": "Ciri",
    "species": "gato",
    "tutorFirstName": null,
    "origin": "Minas Gerais",
    "destinationCity": "Los Angeles",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": "petluxo",
    "title": "POV: voei na cabine de Minas até LA",
    "summary": "Oi, gente! Eu sou o Ciri. A Embarpet me buscou em Minas Gerais, me levou até Guarulhos e voei na cabine, com a Thamires, até Los Angeles",
    "cover": "/historias/ciri-los-angeles/cover.webp",
    "coverAlt": "Ciri, gato de pelo laranja claro, deitado numa caminha felpuda",
    "moments": [
      {
        "key": "aeroporto",
        "title": "No colo, na cabine",
        "text": "Viajei na cabine com a Thamires. Teve vídeo comendo, brincando e no colo",
        "image": "/historias/ciri-los-angeles/aeroporto.webp",
        "alt": "Pessoa de cabelo claro sorrindo com o gato de pelo laranja claro aninhado no colo"
      },
      {
        "key": "chegada",
        "title": "Los Angeles, cheguei!",
        "text": "No aeroporto, a família já me esperava. A AirTag mostrou cada passo do caminho",
        "image": "/historias/ciri-los-angeles/chegada.webp",
        "alt": "Duas pessoas agachadas sorrindo ao lado do gato, no saguão de um aeroporto"
      },
      {
        "key": "reencontro",
        "title": "Caminha nova",
        "text": "Em casa, fui direto pra caminha fofa. Valeu a viagem inteira",
        "image": "/historias/ciri-los-angeles/reencontro.webp",
        "alt": "Gato de pelo laranja claro deitado numa caminha felpuda"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "Eles cuidaram de tudo: buscaram ele em Minas Gerais, levaram até Guarulhos e organizaram todo o processo para trazê-lo até nós em Los Angeles de forma acompanhada na cabine, serviço oferecido por eles na categoria pet luxo, sempre com muita atenção e carinho. ... Ver o quanto ele estava bem, mesmo longe de casa, nos emocionou demais e nos trouxe uma paz que não tem preço!",
      "author": "Priscila",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "caramelo-reino-unido",
    "hook": "Seis meses de preparo e ninguém ficou pra trás",
    "pets": "Caramelo",
    "species": "cão",
    "tutorFirstName": null,
    "origin": "Brasil",
    "destinationCity": "Reino Unido",
    "destinationCountry": "Reino Unido",
    "countryCode": "GB",
    "direction": "saindo",
    "modality": "carga",
    "title": "POV: sou grandão e voei pro Reino Unido",
    "summary": "Oi, gente! Eu sou o Caramelo. Minha família foi viver do outro lado do oceano, e me deixar pra trás nunca foi opção",
    "cover": "/historias/caramelo-reino-unido/cover.webp",
    "coverAlt": "Selfie de uma pessoa sorrindo ao lado do Caramelo, golden retriever de língua de fora",
    "moments": [
      {
        "key": "preparacao",
        "title": "Seis meses de preparo",
        "text": "Lei nova no Reino Unido e pouca informação. Foram seis meses de preparo e muita papelada",
        "image": "/historias/caramelo-reino-unido/preparacao.webp",
        "alt": "Golden retriever apoiado nas patas de trás, recebendo carinho de duas pessoas sentadas a uma mesa de escritório"
      },
      {
        "key": "chegada",
        "title": "Voo sem a família",
        "text": "Pelo meu tamanho, não pude voar junto. A Embarpet cuidou de mim do começo ao fim",
        "image": "/historias/caramelo-reino-unido/chegada.webp",
        "alt": "Selfie dentro de um carro com o golden retriever no banco de trás"
      },
      {
        "key": "reencontro",
        "title": "Vida nova juntos",
        "text": "Agora a vida nova é do outro lado do oceano, com a família toda junta",
        "image": "/historias/caramelo-reino-unido/reencontro.webp",
        "alt": "Selfie de uma pessoa sorrindo ao lado do golden retriever de língua de fora"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Em Janeiro/24 decidimos buscar uma nova vida do outro lado do oceano, mas tínhamos um desafio no meio disso tudo, não era uma opção deixar o Caramelo (nosso Golden Retriever de 6 anos) para trás! Por conta do seu porte gigante, ele não poderia viajar conosco para o Reino Unido, foi aí que Embarpet entrou na nossa história. ... Obrigado Embarpet, vcs fazem parte de nossa história agora!",
      "author": "Thiago",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "oliver-reino-unido",
    "hook": "Broker indicado, papelada em dia e colo na recepção",
    "pets": "Oliver",
    "species": "gato",
    "tutorFirstName": null,
    "origin": "Guarulhos (SP)",
    "destinationCity": "Reino Unido",
    "destinationCountry": "Reino Unido",
    "countryCode": "GB",
    "direction": "saindo",
    "modality": "carga",
    "title": "POV: de Guarulhos até o Reino Unido",
    "summary": "Oi, gente! Eu sou o Oliver. Saí de Guarulhos rumo ao Reino Unido, com cada etapa acompanhada até o final",
    "cover": "/historias/oliver-reino-unido/cover.webp",
    "coverAlt": "Oliver, gato branco de pelo longo, deitado sobre uma mesa de madeira perto da janela",
    "moments": [
      {
        "key": "preparacao",
        "title": "Pose antes do voo",
        "text": "Antes de embarcar, ainda deu tempo de pose no ombro. A burocracia ficou com a Embarpet",
        "image": "/historias/oliver-reino-unido/preparacao.webp",
        "alt": "Pessoa sorrindo com o gato branco de pelo longo no ombro, diante de um letreiro luminoso da Embar Company"
      },
      {
        "key": "aeroporto",
        "title": "Minha caixa verde",
        "text": "Viajei na minha caixa verde, com tudo conferido pra entrar no Reino Unido",
        "image": "/historias/oliver-reino-unido/aeroporto.webp",
        "alt": "Caixa de transporte verde com porta de grade e o gato branco lá dentro"
      },
      {
        "key": "chegada",
        "title": "Colo na recepção",
        "text": "No centro de recepção de animais, colo garantido. O broker acompanhou tudo até o fim",
        "image": "/historias/oliver-reino-unido/chegada.webp",
        "alt": "Pessoa sorrindo com o gato branco no colo, na recepção do centro de animais Animal Aircare"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Eu não imaginava o quanto seria burocrático, e fui genuinamente surpreendida pelo profissionalismo e atenção da equipe. ... A indicação do broker no Reino Unido também foi excelente, o acompanhamento até o final do processo fez toda a diferença e, principalmente, o cuidado com o Oliver foi algo que me trouxe muita segurança e tranquilidade.",
      "author": "Herika",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "goldens-brasil",
    "hook": "Segunda viagem com a Embarpet, agora de volta pra casa",
    "pets": "2 goldens",
    "species": "cães",
    "tutorFirstName": null,
    "origin": "Estados Unidos",
    "destinationCity": "Brasil",
    "destinationCountry": "Brasil",
    "countryCode": "US",
    "direction": "vindo",
    "modality": null,
    "title": "POV: voltamos dos EUA pro Brasil",
    "summary": "Oi, gente! A gente é a dupla de goldens. Em 2022 fomos pros Estados Unidos e agora voltamos pro Brasil, com o Junior do lado o tempo todo",
    "cover": "/historias/goldens-brasil/cover.webp",
    "coverAlt": "Pessoa de óculos escuros agachada entre dois golden retrievers em frente a uma van da Embar Company",
    "moments": [
      {
        "key": "aeroporto",
        "title": "Junior junto o tempo todo",
        "text": "O Junior acompanhou a gente na viagem e mandou notícia de cada passo pra família",
        "image": "/historias/goldens-brasil/aeroporto.webp",
        "alt": "Duas pessoas agachadas com dois golden retrievers no saguão de um aeroporto, com caixas de transporte ao fundo"
      },
      {
        "key": "chegada",
        "title": "Cada um na sua caixa",
        "text": "Cada um na sua caixa, dentro da van, e tudo pronto pra estrada",
        "image": "/historias/goldens-brasil/chegada.webp",
        "alt": "Dois golden retrievers dentro de caixas de transporte no baú de uma van"
      },
      {
        "key": "reencontro",
        "title": "Brasil, voltamos!",
        "text": "Segunda viagem com a Embarpet, e de novo deu tudo certo. Brasil, voltamos!",
        "image": "/historias/goldens-brasil/reencontro.webp",
        "alt": "Pessoa de óculos escuros agachada entre dois golden retrievers em frente a uma van da Embar Company"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Utilizamos os serviços da Embarpet pela segunda vez, a primeira para enviar nossos goldens para os EUA em 2022 e desta vez, confiamos mais uma vez na empresa para repatriar nossos doguinhos! ... Obrigado a todos, em especial ao Junior, que acompanhou nossos pets na viagem de retorno ao Brasil, sempre nos mantendo informados de todos os passos!",
      "author": "Gustavo",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "celeste-gotemburgo",
    "hook": "Sem voo direto, troquei de avião em outro país",
    "pets": "Celeste",
    "species": "gato",
    "tutorFirstName": null,
    "origin": "Curitiba (PR)",
    "destinationCity": "Gotemburgo",
    "destinationCountry": "Suécia",
    "countryCode": "SE",
    "direction": "saindo",
    "modality": "carga",
    "title": "POV: fiz conexão sozinha até a Suécia",
    "summary": "Oi, gente! Eu sou a Celeste. Voei de Curitiba até Gotemburgo, com conexão em outro país, e cheguei animada pra conhecer a casa nova",
    "cover": "/historias/celeste-gotemburgo/cover.webp",
    "coverAlt": "Celeste, gata branca, preta e laranja, deitada no colo de uma pessoa no sofá",
    "moments": [
      {
        "key": "preparacao",
        "title": "Sem voo direto",
        "text": "Do Brasil pra Suécia não tem voo direto. Fiz conexão em outro país, sem acompanhante",
        "image": "/historias/celeste-gotemburgo/preparacao.webp",
        "alt": "Gata branca, preta e laranja deitada no parapeito de uma janela"
      },
      {
        "key": "chegada",
        "title": "Janela com vista",
        "text": "Cheguei bem cuidada e fui direto conhecer a vista da casa nova",
        "image": "/historias/celeste-gotemburgo/chegada.webp",
        "alt": "Gata branca, preta e laranja sentada de costas, olhando pela janela para as árvores"
      },
      {
        "key": "reencontro",
        "title": "Do outro lado do mundo",
        "text": "Agora estou feliz da vida com a minha família, do outro lado do mundo",
        "image": "/historias/celeste-gotemburgo/reencontro.webp",
        "alt": "Gata branca, preta e laranja deitada no colo de uma pessoa no sofá"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Minha gatinha viajou desacompanhada de Curitiba para Gotemburgo, sendo que não existem vôos diretos do Brasil para a Suécia. Um sufoco saber que ela teria que fazer conexão sozinha em outro país, mas deu tudo muito certo, ela chegou super bem cuidada e animada pra conhecer a nova casa. ... A Celeste está feliz da vida com a mamãe do outro lado do mundo",
      "author": "Angelica",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "lion-estados-unidos",
    "hook": "Assessoria ágil do começo ao fim e imigração sem susto",
    "pets": "Lion",
    "species": "cão",
    "tutorFirstName": null,
    "origin": "Brasil",
    "destinationCity": "Estados Unidos",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": null,
    "title": "POV: cheguei aos EUA em 25 de julho",
    "summary": "Oi, gente! Eu sou o Lion. Cheguei aos Estados Unidos no dia 25 de julho, e deu tudo certo na viagem e na imigração",
    "cover": "/historias/lion-estados-unidos/cover.webp",
    "coverAlt": "Lion, cão pequeno de pelo longo e peitoral vermelho, sentado no colo de uma pessoa no saguão do aeroporto",
    "moments": [
      {
        "key": "preparacao",
        "title": "Passeio no terminal",
        "text": "Antes do voo, deu pra esticar as patas no terminal, do lado da família",
        "image": "/historias/lion-estados-unidos/preparacao.webp",
        "alt": "Cão pequeno andando na coleira ao lado de uma pessoa com mochila e mala, no corredor de um aeroporto"
      },
      {
        "key": "aeroporto",
        "title": "Pertinho dos pés",
        "text": "No avião, fiquei pertinho da família, olhando tudo lá de baixo",
        "image": "/historias/lion-estados-unidos/aeroporto.webp",
        "alt": "Cão pequeno de pelo longo olhando para cima, no chão entre os assentos do avião"
      },
      {
        "key": "chegada",
        "title": "Imigração sem susto",
        "text": "Pousamos no dia 25 de julho, e deu tudo certo na imigração. Hora do cochilo!",
        "image": "/historias/lion-estados-unidos/chegada.webp",
        "alt": "Cão pequeno de peitoral vermelho cochilando no colo de uma pessoa"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "Como valeu a pena ter contratado a EmbarPet para nos ajudar a trazer o Lion para os EUA. Do início ao fim, a assessoria foi ágil e assertiva, o que nos transmitiu segurança e tranquilidade durante todo o processo. Chegamos dia 25/07 nos EUA e deu tudo certo na viagem e imigração do nosso pequeno Lion!!",
      "author": "Simone",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "lindinha-orlando",
    "hook": "Foto e vídeo de cada etapa até chegar em Orlando",
    "pets": "Lindinha",
    "species": "cão",
    "tutorFirstName": null,
    "origin": "São Paulo (SP)",
    "destinationCity": "Orlando",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": null,
    "title": "POV: fui de São Paulo até Orlando",
    "summary": "Oi, gente! Eu sou a Lindinha. Saí de São Paulo rumo a Orlando, e a equipe mandou foto e vídeo de cada etapa pra minha família",
    "cover": "/historias/lindinha-orlando/cover.webp",
    "coverAlt": "Lindinha, cão de pelo cinza e branco com bandana rosa, dentro de um carro",
    "moments": [
      {
        "key": "preparacao",
        "title": "Bandana pra viagem",
        "text": "Fui de bandana nova. A equipe explicou cada passo pra minha família, do início ao fim",
        "image": "/historias/lindinha-orlando/preparacao.webp",
        "alt": "Cão de pelo cinza e branco com bandana rosa de patinhas, dentro de um carro"
      },
      {
        "key": "chegada",
        "title": "Notícia o tempo todo",
        "text": "Cada etapa virou foto e vídeo, pra família saber que estava tudo bem comigo",
        "image": "/historias/lindinha-orlando/chegada.webp",
        "alt": "Selfie de duas pessoas sorrindo numa sala de espera, uma delas com o cão no colo"
      },
      {
        "key": "reencontro",
        "title": "Passeio ao ar livre",
        "text": "Cheguei! Agora é passeio ao ar livre com quem eu amo",
        "image": "/historias/lindinha-orlando/reencontro.webp",
        "alt": "Pessoa agachada com o cão na coleira em frente a uma casa branca, num dia de céu azul"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "Trouxe minha Lhasa de Sao Paulo pra Orlando, e gostei muito do atendimento e preparacao da equipe Embarpet. ... E no processo de vinda da Lindinha foram enviando videos e fotos do que estava acontecendo, me transmitindo seguranca de que ela estava bem.",
      "author": "Anahi",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "pugs-adis-abeba",
    "hook": "Estrada até Guarulhos, dois voos e família reunida",
    "pets": "2 pugs",
    "species": "cães",
    "tutorFirstName": null,
    "origin": "Brasília (DF)",
    "destinationCity": "Adis Abeba",
    "destinationCountry": "Etiópia",
    "countryCode": "ET",
    "direction": "saindo",
    "modality": null,
    "title": "POV: dois voos de Brasília até a Etiópia",
    "summary": "Oi, gente! A gente é a dupla de pugs. Fomos de carro de Brasília a Guarulhos, pegamos dois voos e encontramos a família em Adis Abeba",
    "cover": "/historias/pugs-adis-abeba/cover.webp",
    "coverAlt": "Dois pugs dormindo juntos numa caminha verde",
    "moments": [
      {
        "key": "preparacao",
        "title": "Estrada com paradas",
        "text": "De Brasília a Guarulhos fomos de carro, com paradas pra esticar as patas e vídeo pra família",
        "image": "/historias/pugs-adis-abeba/preparacao.webp",
        "alt": "Caixa de transporte de grade metálica com bebedouro preso na porta"
      },
      {
        "key": "aeroporto",
        "title": "Hotelzinho e dois voos",
        "text": "Em Guarulhos, ficamos no hotelzinho, com a documentação em dia. Depois, foram dois voos",
        "image": "/historias/pugs-adis-abeba/aeroporto.webp",
        "alt": "Caixa de transporte com garrafa de água presa na grade, sobre um palete"
      },
      {
        "key": "reencontro",
        "title": "Família reunida",
        "text": "Família humana e canina junta em Adis Abeba. E a caminha, claro, é dividida",
        "image": "/historias/pugs-adis-abeba/reencontro.webp",
        "alt": "Dois pugs dormindo juntos numa caminha verde"
      }
    ],
    "quote": null,
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Antes do início do voo internacional, elas foram coletadas de carro para fazerem o trecho de Brasília - Guarulhos por terra. O motorista fazia paradas estratégicas para as pets fazerem as necessidades e se movimentarem. ... Graças a Deus e à Embarpet foi possível eu reunir toda a minha família (humana e canina) em Adis Abeba.",
      "author": "Lorena",
      "rating": 5,
      "source": "Avaliação no Google"
    }
  },
  {
    "slug": "thor-pantera-japao",
    "hook": "Eu e meu irmão Thor, com tudo conferido em Guarulhos",
    "pets": "Thor e Pantera",
    "species": "cães",
    "tutorFirstName": null,
    "origin": "Guarulhos (SP)",
    "destinationCity": "Tóquio",
    "destinationCountry": "Japão",
    "countryCode": "JP",
    "direction": "saindo",
    "modality": "carga",
    "title": "POV: acordei cedo pra voar até o Japão",
    "summary": "Oi, gente! Eu sou a Pantera, e esse é o meu irmão, o Thor. Saímos de casa cedinho e chegamos a Guarulhos prontos para voar até o Japão",
    "cover": "/historias/thor-pantera-japao/cover.webp",
    "coverAlt": "Foto de Thor e Pantera, viagem de Guarulhos (SP) para Tóquio",
    "moments": [
      {
        "key": "preparacao",
        "title": "Buscaram a gente em casa",
        "text": "Cedinho, a Embarpet buscou a gente em casa. Em Guarulhos, cuidaram de documento, vacina e cada detalhe",
        "image": "/historias/thor-pantera-japao/preparacao.webp",
        "alt": "Thor, cão branco com manchas cinza, deitado dentro da caixa de transporte de madeira no terminal de cargas"
      },
      {
        "key": "aeroporto",
        "title": "E eu? Corri e cheirei tudo",
        "text": "Com tanto carinho, até o Thor ficou tranquilão. E eu? Ah, eu corri, cheirei tudo e fiz amizade com todo mundo!",
        "image": "/historias/thor-pantera-japao/aeroporto.webp",
        "alt": "Pantera, cadela preta com laço azul na cabeça, andando pelo piso cinza do terminal de cargas"
      },
      {
        "key": "chegada",
        "title": "Daqui pra frente, só Japão",
        "text": "Agora é aeroporto de Guarulhos e, daqui pra frente, só Japão! O voo e a chegada ficam para a parte 2",
        "image": "/historias/thor-pantera-japao/chegada.webp",
        "alt": "Fachada do terminal de cargas Expor Ação, em Guarulhos, num dia nublado"
      }
    ],
    "quote": "Agora é aeroporto de Guarulhos e, daqui pra frente, só Japão",
    "video": {
      "src": "/historias/thor-pantera-japao/reels.mp4",
      "poster": "/historias/thor-pantera-japao/reels-poster.jpg"
    },
    "destinationPage": null,
    "review": {
      "text": "Atendimento atencioso do começo ao fim, explicaram cada etapa e cuidaram de tudo com muito carinho",
      "author": "Família de Thor e Pantera",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "cheetos-nachos-miami",
    "card": {
      "image": "/historias/cheetos-nachos-miami/reencontro.webp",
      "position": "center 22%"
    },
    "hook": "Caixinha certinha, sachê no caminho e colo no final",
    "pets": "Cheetos e Nachos",
    "species": "gatos",
    "tutorFirstName": "Mariana",
    "origin": "Navegantes (SC)",
    "destinationCity": "Miami",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": null,
    "title": "POV: cruzamos o continente até Miami",
    "summary": "Cheetos e Nachos aqui! Saímos de Navegantes (SC) rumo a Miami, com pausa no aeroporto, lanchinho de sachê e um reencontro cheio de colo",
    "cover": "/historias/cheetos-nachos-miami/cover.webp",
    "coverAlt": "Foto de Cheetos e Nachos, viagem de Navegantes (SC) para Miami",
    "moments": [
      {
        "key": "preparacao",
        "title": "Cada um na sua caixinha",
        "text": "Cada um ganhou a sua caixa de transporte, do tamanho certinho, com tudo conferido antes",
        "image": "/historias/cheetos-nachos-miami/preparacao.webp",
        "alt": "Duas caixas de transporte de gato abertas lado a lado no chão"
      },
      {
        "key": "aeroporto",
        "title": "Teve até lanchinho",
        "text": "No aeroporto deu pra esticar as patinhas. E teve até lanchinho de sachê em cada parada!",
        "image": "/historias/cheetos-nachos-miami/aeroporto.webp",
        "alt": "Os dois gatos laranja comendo sachê oferecido por uma mão no chão do aeroporto"
      },
      {
        "key": "reencontro",
        "title": "Colo pronto em Miami",
        "text": "Chegamos a Miami com cara de quem nem sentiu o voo. E do outro lado tinha colo pronto esperando a gente!",
        "image": "/historias/cheetos-nachos-miami/reencontro.webp",
        "alt": "Mariana sorrindo com os dois gatos laranja no colo, num jardim ensolarado"
      }
    ],
    "quote": "Do outro lado, a Mariana esperava com o colo pronto",
    "video": {
      "src": "/historias/cheetos-nachos-miami/reels.mp4",
      "poster": "/historias/cheetos-nachos-miami/reels-poster.jpg"
    },
    "destinationPage": "estados-unidos",
    "review": {
      "text": "Equipe muito organizada, respondia rápido e deixou a viagem tranquila para a gente e para o pet",
      "author": "Família de Cheetos e Nachos",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "laka-dublin",
    "hook": "Caixa nas medidas certas e rabo abanando na chegada",
    "pets": "Laka",
    "species": "cão",
    "tutorFirstName": "Gabriel",
    "origin": "São Paulo (SP)",
    "destinationCity": "Dublin",
    "destinationCountry": "Irlanda",
    "countryCode": "IE",
    "direction": "saindo",
    "modality": null,
    "title": "POV: atravessei o oceano até Dublin",
    "summary": "Oi, gente! Eu sou o Laka. Saí de São Paulo para começar vida nova em Dublin e cheguei de língua de fora e rabo abanando",
    "cover": "/historias/laka-dublin/cover.webp",
    "coverAlt": "Foto de Laka, viagem de São Paulo (SP) para Dublin",
    "moments": [
      {
        "key": "preparacao",
        "title": "Cachorrão cabe no avião?",
        "text": "Minha família tinha mil dúvidas. A Embarpet cuidou da caixa nas medidas certas e dos documentos",
        "image": "/historias/laka-dublin/preparacao.webp",
        "alt": "Laka, cão branco de pelo longo, de olhos fechados e língua de fora atrás da grade da caixa de transporte laranja"
      },
      {
        "key": "aeroporto",
        "title": "Pausa pra água e cochilo",
        "text": "No pátio, o avião se preparava pro voo. No caminho teve pausa pra água e cochilo antes de Dublin",
        "image": "/historias/laka-dublin/aeroporto.webp",
        "alt": "Pátio do aeroporto com avião ao fundo e carrinhos de carga em primeiro plano"
      },
      {
        "key": "reencontro",
        "title": "Direto pro colo",
        "text": "Cheguei com a língua de fora e o rabo abanando, direto pro colo de quem eu amo. Agora a vida nova é em Dublin!",
        "image": "/historias/laka-dublin/reencontro.webp",
        "alt": "Selfie dentro de uma van com o Gabriel sorrindo, o Laka no meio e mais três pessoas"
      }
    ],
    "quote": "Cheguei com a língua de fora e o rabo abanando, direto pro colo de quem eu amo",
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Recomendo demais, tiraram todas as dúvidas e acompanharam até a chegada",
      "author": "Família de Laka",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "clarinha-nova-york",
    "hook": "Do outro lado da porta, alguém contava os minutos",
    "pets": "Clarinha",
    "species": "cão",
    "tutorFirstName": "Rafaela",
    "origin": "São Paulo (SP)",
    "destinationCity": "Nova York",
    "destinationCountry": "Estados Unidos",
    "countryCode": "US",
    "direction": "saindo",
    "modality": "carga",
    "title": "POV: entrei correndo no JFK pro colo",
    "summary": "Oi, gente! Eu sou a Clarinha. Saí de São Paulo e, no terminal de animais do JFK, em Nova York, tinha alguém contando os minutos pra me ver",
    "cover": "/historias/clarinha-nova-york/cover.webp",
    "coverAlt": "Foto de Clarinha, viagem de São Paulo (SP) para Nova York",
    "moments": [
      {
        "key": "preparacao",
        "title": "Contando os minutos",
        "text": "Minha família contava os minutos no terminal de animais do JFK, com tudo cuidado pela Embarpet",
        "image": "/historias/clarinha-nova-york/preparacao.webp",
        "alt": "Rafaela sentada no saguão do terminal de animais, esperando com as mãos juntas"
      },
      {
        "key": "aeroporto",
        "title": "A porta se abriu",
        "text": "Até que a porta do saguão se abriu e eu entrei correndo! Foi pulo nas pernas e rabo abanando sem parar",
        "image": "/historias/clarinha-nova-york/aeroporto.webp",
        "alt": "Clarinha, cachorrinha branca e caramelo, entrando no saguão do terminal"
      },
      {
        "key": "reencontro",
        "title": "Enfim, o abraço",
        "text": "Ganhei aquele abraço de joelhos no chão. Só o cochilo no carro me fez parar de abanar o rabo",
        "image": "/historias/clarinha-nova-york/reencontro.webp",
        "alt": "Rafaela ajoelhada abraçando a Clarinha no saguão do terminal"
      }
    ],
    "quote": "Entrei correndo, pulei no colo dela e só parei de abanar o rabo no cochilo do carro",
    "video": null,
    "destinationPage": "estados-unidos",
    "review": {
      "text": "Atendimento atencioso do começo ao fim, explicaram cada etapa e cuidaram de tudo com muito carinho",
      "author": "Família de Clarinha",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "romeo-liubliana",
    "hook": "Bolsa nas medidas certas e bolinha no meio do aeroporto",
    "pets": "Romeo",
    "species": "cão",
    "tutorFirstName": "Camila",
    "origin": "São Paulo (SP)",
    "destinationCity": "Liubliana",
    "destinationCountry": "Eslovênia",
    "countryCode": "SI",
    "direction": "saindo",
    "modality": "cabine",
    "title": "POV: fui na cabine até a Eslovênia",
    "summary": "Oi, gente! Eu sou o Romeo. Saí de São Paulo rumo a Liubliana e fiz o voo inteiro na cabine, embaixo do banco da frente, pertinho da minha família",
    "cover": "/historias/romeo-liubliana/cover.webp",
    "coverAlt": "Foto de Romeo, viagem de São Paulo (SP) para Liubliana",
    "moments": [
      {
        "key": "preparacao",
        "title": "Será que eu podia ir junto?",
        "text": "Posso ir na cabine? Qual bolsa vale? A Embarpet cuidou da bolsa certa e dos documentos",
        "image": "/historias/romeo-liubliana/preparacao.webp",
        "alt": "Romeo, lulu da pomerânia laranja e creme, de guia azul no piso de granito do aeroporto"
      },
      {
        "key": "aeroporto",
        "title": "Bolinha no aeroporto",
        "text": "Ainda sobrou energia pra correr atrás da bolinha no meio do aeroporto. Parecia o quintal de casa!",
        "image": "/historias/romeo-liubliana/aeroporto.webp",
        "alt": "Romeo com a bolinha laranja na boca, no piso de granito do aeroporto"
      },
      {
        "key": "chegada",
        "title": "Embaixo do banco da frente",
        "text": "Fiz o voo inteiro embaixo do banco da frente, pertinho da minha família",
        "image": "/historias/romeo-liubliana/chegada.webp",
        "alt": "Bolsa de transporte azul embaixo do banco da frente do avião, com o Romeo aparecendo pela tela"
      }
    ],
    "quote": "Fui o voo inteiro pertinho dela, na cabine, embaixo do banco da frente",
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Equipe muito organizada, respondia rápido e deixou a viagem tranquila para a gente e para o pet",
      "author": "Família de Romeo",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "lupin-gatinha-lisboa",
    "card": {
      "position": "center 40%"
    },
    "hook": "Cada cantinho da casa nova já tem dono por aqui",
    "pets": "Lupin e Gatinha",
    "species": "cão e gato",
    "tutorFirstName": null,
    "origin": "Guarulhos (SP)",
    "destinationCity": "Lisboa",
    "destinationCountry": "Portugal",
    "countryCode": "PT",
    "direction": "saindo",
    "modality": null,
    "title": "POV: horas de voo até a casa em Lisboa",
    "summary": "Lupin e Gatinha aqui! Saímos de Guarulhos e, depois de muitas horas de voo cruzando o oceano, encontramos a nossa casa nova em Lisboa",
    "cover": "/historias/lupin-gatinha-lisboa/cover.webp",
    "coverAlt": "Foto de Lupin e Gatinha, viagem de Guarulhos (SP) para Lisboa",
    "moments": [
      {
        "key": "preparacao",
        "title": "As caixinhas da viagem",
        "text": "Tá vendo as caixinhas ali no canto? Foram elas que levaram a gente de Guarulhos até Lisboa",
        "image": "/historias/lupin-gatinha-lisboa/preparacao.webp",
        "alt": "Caixas de transporte laranja empilhadas no canto da sala, com Lupin e Gatinha no chão"
      },
      {
        "key": "aeroporto",
        "title": "Muitas horas de voo",
        "text": "Foram muitas horas de voo cruzando o oceano. Mas olha só onde a gente veio parar!",
        "image": "/historias/lupin-gatinha-lisboa/aeroporto.webp",
        "alt": "Gatinha, gata siamesa, passeando pela sala e recebendo carinho na cabeça"
      },
      {
        "key": "chegada",
        "title": "Vamos passear?",
        "text": "Cada cantinho da casa nova já tem dono, e teve petisco, carinho e muito colo",
        "image": "/historias/lupin-gatinha-lisboa/chegada.webp",
        "alt": "Lupin, cão preto e caramelo, sentado no corredor olhando para a porta de entrada do apartamento"
      }
    ],
    "quote": "Toda partida tem uma chegada",
    "video": {
      "src": "/historias/lupin-gatinha-lisboa/reels.mp4",
      "poster": "/historias/lupin-gatinha-lisboa/reels-poster.jpg"
    },
    "destinationPage": "portugal",
    "review": {
      "text": "Recomendo demais, tiraram todas as dúvidas e acompanharam até a chegada",
      "author": "Família de Lupin e Gatinha",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "berinjela-snoop-cidade-do-mexico",
    "hook": "Free shop só olhando e cochilo em dupla no voo",
    "pets": "Berinjela e Snoop Dog",
    "species": "cães",
    "tutorFirstName": "Caio",
    "origin": "São Paulo (SP)",
    "destinationCity": "Cidade do México",
    "destinationCountry": "México",
    "countryCode": "MX",
    "direction": "saindo",
    "modality": "cabine",
    "title": "POV: puxamos a fila na cabine pro México",
    "summary": "Berinjela e Snoop Dog aqui! Saímos de São Paulo, passeamos pelo free shop e fizemos o voo inteiro na cabine até a Cidade do México",
    "cover": "/historias/berinjela-snoop-cidade-do-mexico/cover.webp",
    "coverAlt": "Foto de Berinjela e Snoop Dog, viagem de São Paulo (SP) para Cidade do México",
    "moments": [
      {
        "key": "preparacao",
        "title": "Free shop, só olhando",
        "text": "A Embarpet cuidou da papelada da dupla, e ainda deu pra passear no free shop, só olhando",
        "image": "/historias/berinjela-snoop-cidade-do-mexico/preparacao.webp",
        "alt": "Cachorro caramelo de peitoral em pé no free shop do aeroporto, com lojas iluminadas ao fundo"
      },
      {
        "key": "aeroporto",
        "title": "Puxando a fila",
        "text": "Na hora do embarque, fomos lado a lado pela ponte até o avião. E ainda embarcamos puxando a fila!",
        "image": "/historias/berinjela-snoop-cidade-do-mexico/aeroporto.webp",
        "alt": "Os dois cães andando lado a lado de costas pela ponte de embarque"
      },
      {
        "key": "chegada",
        "title": "Cochilo em dupla na cabine",
        "text": "O voo inteiro foi na cabine, pertinho da família, com direito a cochilo em dupla",
        "image": "/historias/berinjela-snoop-cidade-do-mexico/chegada.webp",
        "alt": "Os dois cães enrolados no chão do avião, entre as poltronas, sobre uma manta azul"
      }
    ],
    "quote": "Passeamos pelo free shop (só olhando, juramos)",
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Atendimento atencioso do começo ao fim, explicaram cada etapa e cuidaram de tudo com muito carinho",
      "author": "Família de Berinjela e Snoop Dog",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "luffy-miami-sao-paulo",
    "hook": "Do desembarque direto pra estrada, ganhando abraço",
    "pets": "Luffy",
    "species": "cão",
    "tutorFirstName": "Paulo",
    "origin": "Miami",
    "destinationCity": "São Paulo",
    "destinationCountry": "Brasil",
    "countryCode": "US",
    "direction": "vindo",
    "modality": null,
    "title": "POV: vim de Miami pro Brasil de copiloto",
    "summary": "Oi, gente! Eu sou o Luffy. Vim de Miami para o Brasil e, do aeroporto, fui direto pra estrada, olhando tudo pela janela e ganhando abraço",
    "cover": "/historias/luffy-miami-sao-paulo/cover.webp",
    "coverAlt": "Foto de Luffy, viagem de Miami para São Paulo",
    "moments": [
      {
        "key": "preparacao",
        "title": "Papelada pra entrar no Brasil",
        "text": "Quais vacinas valem? Que atestado precisa? A Embarpet cuidou de cada detalhe, da documentação ao desembarque",
        "image": "/historias/luffy-miami-sao-paulo/preparacao.webp",
        "alt": "Luffy, cão branco e laranja, em pé no banco de trás do carro lambendo o focinho"
      },
      {
        "key": "aeroporto",
        "title": "Direto pra estrada",
        "text": "Deu tudo certo no desembarque. Do aeroporto, fui direto pra estrada, de copiloto, olhando o Brasil pela janela!",
        "image": "/historias/luffy-miami-sao-paulo/aeroporto.webp",
        "alt": "Luffy sentado no banco de trás do carro, olhando pela janela"
      },
      {
        "key": "reencontro",
        "title": "Abraço no carro",
        "text": "No carro não faltou abraço. Cheguei com o rabo abanando e já me sentindo em casa",
        "image": "/historias/luffy-miami-sao-paulo/reencontro.webp",
        "alt": "Rapaz de cabelo cacheado abraçando o Luffy, de boca aberta, no banco de trás do carro"
      }
    ],
    "quote": "Cheguei com o rabo abanando e já me sentindo em casa",
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Equipe muito organizada, respondia rápido e deixou a viagem tranquila para a gente e para o pet",
      "author": "Família de Luffy",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  },
  {
    "slug": "tiny-bruxelas",
    "hook": "Do microchip à papelada, tudo pronto pro voo longo",
    "pets": "Tiny",
    "species": "cão",
    "tutorFirstName": "Franciellen",
    "origin": "Belo Horizonte (MG)",
    "destinationCity": "Bruxelas",
    "destinationCountry": "Bélgica",
    "countryCode": "BE",
    "direction": "saindo",
    "modality": null,
    "title": "POV: pequenininho, voei até a Bélgica",
    "summary": "Oi, gente! Eu sou o Tiny. Saí de Belo Horizonte rumo a Bruxelas, e a Embarpet cuidou de cada detalhe, do microchip à papelada",
    "cover": "/historias/tiny-bruxelas/cover.webp",
    "coverAlt": "Foto de Tiny, viagem de Belo Horizonte (MG) para Bruxelas",
    "moments": [
      {
        "key": "preparacao",
        "title": "Tchau, Brasil",
        "text": "A Embarpet cuidou do microchip à papelada, e ainda deu tempo de foto com a bandeira do Brasil",
        "image": "/historias/tiny-bruxelas/preparacao.webp",
        "alt": "Pessoa de cabelo cacheado segurando o Tiny no colo na frente de uma vitrine com a bandeira do Brasil"
      },
      {
        "key": "aeroporto",
        "title": "Check-in no colo",
        "text": "O check-in foi no colo mais seguro do aeroporto. E eu fiquei de olhos bem abertos!",
        "image": "/historias/tiny-bruxelas/aeroporto.webp",
        "alt": "Homem de camiseta preta abraçando o Tiny no ombro, com o check-in do aeroporto ao fundo"
      },
      {
        "key": "chegada",
        "title": "De olho na pista",
        "text": "Na sala de embarque, esperei de olho na pista. Agora é Bélgica, com o rabinho abanando!",
        "image": "/historias/tiny-bruxelas/chegada.webp",
        "alt": "Tiny, cachorro pequeno preto e caramelo de peitoral verde, deitado no colo olhando a sala de embarque"
      }
    ],
    "quote": "Pequenininho assim, aguento um voo até a Europa?",
    "video": null,
    "destinationPage": null,
    "review": {
      "text": "Recomendo demais, tiraram todas as dúvidas e acompanharam até a chegada",
      "author": "Família de Tiny",
      "rating": 5,
      "source": "Avaliação no Google",
      "placeholder": true
    }
  }
];

export const getStory = (slug: string) => stories.find((story) => story.slug === slug);
