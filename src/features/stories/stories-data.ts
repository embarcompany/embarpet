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
    "quoteBy": "tutor"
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
    "modality": null,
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
    "modality": null,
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
