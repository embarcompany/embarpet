/**
 * Política de privacidade e proteção de dados pessoais.
 *
 * Texto montado sobre o modelo LGPD que o Igor mandou em 17/12/2026 (juridico/politica-privacidade-modelo.md),
 * adaptado ao que a Embarpet e o site fazem de verdade (formulários, Maya, Supabase, CRM, Vercel, Google e Meta).
 * Trechos entre [colchetes] são dados da empresa que ainda faltam: a página mostra cada um destacado.
 * Enquanto PRIVACY_POLICY_APPROVED for false: a página fica fora do Google, mostra o aviso de rascunho
 * e nenhum link do site aponta para ela. Aprovou e preencheu tudo? Troque para true.
 */
// Aprovada pelo Igor em 17/12/2026 ("Pode publicar"), versão 1.0.
export const PRIVACY_POLICY_APPROVED = true;

/** Um parágrafo, uma lista com marcadores, uma ficha de campos ou um subtítulo (h3). */
export type PolicyBlock = string | { list: readonly string[] } | { fields: readonly (readonly [string, string])[] } | { h: string };
export type PolicySection = { id: string; title: string; blocks: readonly PolicyBlock[] };

const CONTACT_EMAIL = "dados@embarpet.com.br";
const DPO_EMAIL = "dados@embarpet.com.br";
const ADDRESS = "Rua Leonor Bresser Corrêa, 33, Vila Miriam, Guarulhos (SP), CEP 07110-130";

export const privacyPolicy: {
  title: string;
  updatedAt: string;
  version: string;
  intro: string;
  sections: readonly PolicySection[];
} = {
  title: "Política de privacidade",
  updatedAt: "22/12/2026",
  version: "1.1",
  intro:
    "Esta política explica como a Embarpet coleta, usa, guarda, compartilha e protege os dados pessoais de quem visita o site, pede uma análise de viagem ou contrata o transporte do seu pet, e como você pode exercer os seus direitos pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018).",
  sections: [
    {
      id: "apresentacao",
      title: "1. Apresentação, objetivo e escopo",
      blocks: [
        { h: "1.1. Compromisso" },
        "Esta Política de Privacidade e Proteção de Dados Pessoais formaliza o compromisso da Embarpet com a privacidade, a integridade e a segurança das informações das pessoas com quem se relaciona. Tratamos dados pessoais com boa-fé e seguindo os princípios do art. 6º da LGPD, em especial finalidade, necessidade, transparência e segurança.",
        { h: "1.2. Objetivo" },
        "Explicar de forma clara como os seus dados são coletados, usados, armazenados, compartilhados, descartados e protegidos, e quais caminhos você tem para exercer os seus direitos de liberdade, privacidade e livre desenvolvimento da personalidade.",
        { h: "1.3. A quem se aplica" },
        "Esta política vale para todo tratamento de dados pessoais feito pela Embarpet, em meio físico ou digital, envolvendo:",
        { list: [
          "visitantes do site e de outros canais digitais da Embarpet;",
          "tutores que pedem uma análise de viagem, conversam com a nossa equipe ou contratam os nossos serviços;",
          "representantes e contatos de fornecedores e parceiros, como clínicas veterinárias, companhias aéreas e agentes de carga.",
        ] },
        { h: "1.4. Conformidade legal" },
        "Este documento segue a legislação brasileira, em especial a LGPD, o Marco Civil da Internet (Lei nº 12.965/2014) e as normas da Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      id: "controlador",
      title: "2. Quem é o controlador dos dados",
      blocks: [
        "Na forma do art. 9º, III e IV, da LGPD, a responsável pelas decisões sobre o tratamento dos seus dados é:",
        { fields: [
          ["Razão social", "Embarpet Embarque de Animais"],
          ["Nome fantasia", "Embarpet, empresa do Grupo Embarcompany"],
          ["CNPJ", "29.922.919/0001-14"],
          ["Sede", ADDRESS],
          ["Site oficial", "lp.embarpet.com.br"],
          ["E-mail", CONTACT_EMAIL],
        ] },
        "A Embarpet atua como controladora dos dados tratados nas suas atividades: decide como eles são coletados e usados, para quê, por quanto tempo ficam guardados e quando são eliminados ou compartilhados, sempre dentro dos limites da lei.",
      ],
    },
    {
      id: "definicoes",
      title: "3. Definições",
      blocks: [
        "Para facilitar a leitura, estes são os termos da LGPD usados aqui:",
        { list: [
          "Dado pessoal: informação sobre uma pessoa identificada ou identificável, como nome, e-mail, telefone, CPF ou identificadores eletrônicos.",
          "Dado pessoal sensível: dado sobre origem racial ou étnica, religião, opinião política, filiação a sindicato ou a organização religiosa, filosófica ou política, saúde, vida sexual, dado genético ou biométrico, quando ligado a uma pessoa.",
          "Titular: a pessoa a quem os dados se referem.",
          "Tratamento: qualquer operação com dados pessoais, como coleta, uso, acesso, armazenamento, transmissão, compartilhamento ou eliminação.",
          "Controlador: quem toma as decisões sobre o tratamento dos dados.",
          "Operador: quem trata os dados em nome do controlador e seguindo as instruções dele.",
          "Agentes de tratamento: o controlador e o operador.",
          "ANPD: a Autoridade Nacional de Proteção de Dados, órgão federal que fiscaliza o cumprimento da LGPD.",
          "Consentimento: manifestação livre, informada e inequívoca pela qual o titular concorda com o tratamento dos seus dados para uma finalidade determinada.",
          "Legítimo interesse: base legal que permite tratar dados para propósitos legítimos do controlador ou de terceiros, respeitando as expectativas e os direitos do titular.",
          "Anonimização: uso de meios técnicos para que um dado não possa mais ser associado a uma pessoa.",
          "Bloqueio: suspensão temporária de qualquer tratamento, mantendo o dado guardado.",
          "Eliminação: exclusão de um dado ou de um conjunto de dados.",
        ] },
      ],
    },
    {
      id: "dados-coletados",
      title: "4. Quais dados coletamos e como",
      blocks: [
        "Coletamos apenas os dados necessários para atender você e transportar o seu pet com segurança.",
        { h: "4.1. Identificação e contato" },
        "Ao pedir a análise da viagem no site ou conversar com a Maya, nossa assistente: nome, número de WhatsApp e, se você informar, e-mail.",
        "Ao contratar o serviço, para emitir os documentos de viagem do pet e o contrato: nome completo, CPF, RG ou passaporte, endereço, data de nascimento e outros dados exigidos pelo país de destino e pela companhia aérea.",
        { h: "4.2. Dados da viagem e do pet" },
        "País de origem e de destino, quando você pretende viajar e se a viagem é urgente. Sobre o pet: espécie, raça, nome, peso, idade, vacinas, exames e microchip. Os dados de saúde do pet não são dados pessoais sensíveis do tutor: eles são tratados junto com o seu cadastro apenas para preparar a documentação e a viagem.",
        { h: "4.3. Dados de navegação" },
        "Quando você usa o site: a página visitada, a origem da visita (parâmetros de campanha como utm_source e identificadores de clique dos anúncios do Google e da Meta), o tipo de navegador e de dispositivo, data e hora do acesso e uma versão cifrada do endereço IP, que não permite saber o IP original. Com o seu aceite, cookies e tecnologias parecidas também registram páginas vistas, partes da página que apareceram na tela, pontos onde você clicou e etapas da análise a que você chegou (veja o item 6). O que você digita não entra nesses registros.",
        { h: "4.4. Dados financeiros e de faturamento" },
        "Ao contratar: dados para pagamento ou restituição, histórico de serviços contratados e notas fiscais. Pagamentos com cartão são processados pelas instituições de pagamento; a Embarpet não guarda o número completo do seu cartão.",
        { h: "4.5. Dados sensíveis" },
        "A Embarpet não coleta nem trata dados pessoais sensíveis dos tutores, como origem racial ou étnica, religião, opinião política, filiação a sindicato, dados de saúde, vida sexual, genéticos ou biométricos.",
        { h: "4.6. Como os dados chegam até nós" },
        { list: [
          "Direto de você: quando preenche o formulário da análise, conversa com a Maya, fala com a equipe pelo WhatsApp, por e-mail ou telefone, ou assina o contrato.",
          "Automaticamente: quando navega no site, por registros de acesso exigidos por lei e, com o seu aceite, por cookies, pixels e ferramentas de medição.",
        ] },
      ],
    },
    {
      id: "finalidades",
      title: "5. Para que usamos os dados e com qual base legal",
      blocks: [
        "Cada uso dos seus dados tem um propósito informado e uma base legal da LGPD:",
        { h: "5.1. Preparar e cumprir o contrato (art. 7º, V)" },
        "Analisar a rota que você descreveu, entrar em contato pelo WhatsApp, montar a proposta, fazer o cadastro, preparar a documentação do pet, reservar o voo, cobrar, emitir notas e acompanhar a viagem até a entrega.",
        { h: "5.2. Cumprir obrigações legais (art. 7º, II)" },
        "Guardar dados fiscais e contábeis, manter os registros de acesso ao site pelo prazo do Marco Civil da Internet, cumprir exigências sanitárias e aduaneiras da viagem do pet e responder a pedidos formais de autoridades.",
        { h: "5.3. Legítimo interesse (art. 7º, IX, e art. 10)" },
        "Proteger o site contra robôs, envios repetidos e fraudes; manter a segurança dos sistemas; e melhorar os nossos serviços a partir de dados estatísticos, sempre respeitando o que você espera de nós.",
        { h: "5.4. Consentimento (art. 7º, I, e art. 8º)" },
        "Ativar cookies de medição e de anúncios (veja o item 6). Você pode retirar o consentimento a qualquer momento, de graça, pelo link Cookies no rodapé do site.",
        { h: "5.5. Defesa em processos (art. 7º, VI)" },
        "Guardar os dados necessários para exercer ou defender os direitos da Embarpet em processos judiciais, administrativos ou arbitrais.",
        { h: "5.6. Só o necessário" },
        "Usamos apenas os dados pertinentes e proporcionais a esses propósitos. Não vendemos os seus dados e não os usamos para fins que não foram informados a você.",
      ],
    },
    {
      id: "cookies",
      title: "6. Cookies e tecnologias de medição",
      blocks: [
        { h: "6.1. O que são" },
        "Cookies são pequenos arquivos guardados no seu navegador quando você visita um site. Eles permitem reconhecer o dispositivo, lembrar preferências e medir o uso do site. Além deles, usamos tecnologias parecidas, como pixels, etiquetas (tags) e o armazenamento local do navegador.",
        { h: "6.2. Categorias que usamos" },
        { list: [
          "Necessários: fazem o site funcionar e lembram a sua escolha sobre cookies e o idioma. Se um envio do formulário falhar, uma cópia dele fica guardada só naquela aba do navegador para uma nova tentativa, e é apagada quando a aba é fechada. As respostas do formulário da análise e a conversa com a Maya, a assistente do site, incluindo nome e contato se você já os preencheu, ficam guardadas só no seu navegador por até 7 dias, para você continuar de onde parou em outra página, no formulário ou na conversa; elas são apagadas quando a análise é enviada, quando você toca em Começar de novo ou Recomeçar, ou ao fim desse prazo. Pelo mesmo prazo, o navegador guarda também só a informação de que a análise já foi enviada e o dia em que a Maya chamou você, para ela não chamar de novo no mesmo dia. Sempre ativos.",
          "Medição: Google (Tag Manager e ferramentas de medição) mostra, de forma agregada, quais páginas e campanhas trazem contatos. A Embarpet também tem uma medição própria, guardada em nosso banco de dados, que registra as páginas vistas, até onde a página apareceu na tela, os pontos clicados, as etapas da análise a que a pessoa chegou, o canal de chegada e se o acesso foi por celular ou computador. Ela usa um número sorteado que vale só enquanto a aba do navegador está aberta, e não guarda nome, telefone, e-mail, endereço IP nem o que foi digitado.",
          "Anúncios: Google Ads e Meta (Pixel) medem os anúncios do Google, do Instagram e do Facebook e ajudam a mostrar anúncios mais relevantes.",
        ] },
        { h: "6.3. Como você escolhe" },
        "Na primeira visita, um aviso no canto da tela explica o uso de cookies. Você pode aceitar todos, ficar só com os necessários ou escolher por categoria em Opções. Se você continuar navegando com o aviso aberto (rolar mais uma tela ou clicar em um link ou botão do site), consideramos que aceitou os cookies de medição e de anúncios, como o próprio aviso informa. Os cookies de medição e de anúncios só são ativados depois do aceite.",
        "Você pode mudar a sua escolha a qualquer momento pelo link Cookies, no rodapé de todas as páginas. Também pode configurar o seu navegador para recusar ou apagar cookies; nesse caso, algumas funções do site podem não funcionar bem.",
      ],
    },
    {
      id: "compartilhamento",
      title: "7. Com quem compartilhamos",
      blocks: [
        "Compartilhamos dados apenas na medida do necessário para as finalidades desta política (art. 9º, V, da LGPD):",
        { h: "7.1. Fornecedores de tecnologia (operadores)" },
        { list: [
          "Vercel, que hospeda o site.",
          "Supabase, onde ficam guardados os dados enviados pelo formulário e os registros da nossa medição própria do site.",
          "Nosso sistema de atendimento (CRM), que organiza a conversa com você.",
          "WhatsApp (Meta), por onde a conversa acontece.",
          "Google e Meta, para medir campanhas, conforme o item 6.",
          "Instituições de pagamento e serviços de contabilidade, para cobrar e emitir notas.",
        ] },
        { h: "7.2. Parceiros da viagem do pet" },
        "Clínicas veterinárias e laboratórios, companhias aéreas, agentes de carga, despachantes e parceiros no destino recebem apenas os dados necessários para preparar a documentação, fazer o embarque e entregar o pet.",
        { h: "7.3. Autoridades" },
        "Órgãos públicos, como o Ministério da Agricultura (Vigiagro), autoridades sanitárias e aduaneiras do país de destino e consulados, quando a viagem exigir, e autoridades judiciais ou administrativas, quando houver ordem ou pedido formal.",
        { h: "7.4. Deveres de quem recebe os dados" },
        "Os fornecedores que tratam dados em nome da Embarpet devem seguir as nossas instruções, proteger as informações com medidas de segurança adequadas, não usar os dados para fins próprios e eliminá-los ou devolvê-los ao fim do serviço, salvo quando a lei exigir guarda (art. 39 da LGPD).",
      ],
    },
    {
      id: "transferencia-internacional",
      title: "8. Transferência internacional",
      blocks: [
        "Alguns dos seus dados são guardados ou processados fora do Brasil, porque parte dos nossos fornecedores (como Vercel, Supabase, Google e Meta) tem servidores no exterior, e porque a viagem do pet exige enviar dados a companhias aéreas, parceiros e autoridades do país de destino.",
        "Essas transferências seguem os requisitos da LGPD e da ANPD: são feitas para cumprir o contrato que você pediu, ou para países e empresas que oferecem proteção adequada, com cláusulas contratuais e medidas de segurança compatíveis com as exigidas pela Embarpet.",
      ],
    },
    {
      id: "retencao",
      title: "9. Por quanto tempo guardamos",
      blocks: [
        "Guardamos os dados apenas pelo tempo necessário para as finalidades desta política:",
        { list: [
          "Enquanto durar o atendimento, o contrato ou o relacionamento com você.",
          "Depois disso, pelos prazos exigidos por lei, como os dados fiscais e contábeis e os registros de acesso ao site (seis meses, pelo Marco Civil da Internet).",
          "Pelo prazo necessário para a defesa dos direitos da Embarpet em processos, enquanto durarem os prazos legais.",
          "Os dados tratados com base no seu consentimento, até você retirá-lo, salvo se outra base legal permitir guardá-los.",
          "Os registros da nossa medição própria do site: cliques e partes vistas das páginas, por até 91 dias; visitas e etapas da análise, por até 200 dias.",
          "Os dados de quem pediu uma análise e não contratou ficam guardados por 365 dias depois do último contato, ou até você pedir a exclusão, o que vier primeiro.",
        ] },
        "Os dados ficam em ambientes de nuvem de fornecedores especializados, com acesso restrito. Ao fim do prazo, eles são eliminados de forma definitiva, anonimizados (sem possibilidade de identificar você, podendo ser usados em estatísticas) ou bloqueados até terminar um prazo legal de guarda.",
      ],
    },
    {
      id: "seguranca",
      title: "10. Segurança da informação",
      blocks: [
        "Seguindo o art. 46 da LGPD, adotamos medidas técnicas e administrativas para proteger os seus dados contra acesso não autorizado, perda, alteração ou vazamento:",
        { list: [
          "o site usa conexão criptografada (HTTPS com TLS) em todas as páginas;",
          "os dados ficam em fornecedores de nuvem que criptografam as informações guardadas e fazem cópias de segurança;",
          "o acesso aos dados é restrito às pessoas da equipe que precisam deles para atender você, com login individual;",
          "o endereço IP é guardado apenas em versão cifrada, e o formulário tem proteção contra robôs.",
        ] },
        "Nenhum ambiente digital é totalmente imune a falhas ou ataques. Se acontecer um incidente de segurança que possa trazer risco ou dano relevante a você, vamos agir para conter o problema e reduzir os efeitos, avisar a ANPD no prazo da regulamentação e avisar as pessoas afetadas, explicando quais dados foram atingidos, os riscos, o que já fizemos e o que você pode fazer para se proteger.",
      ],
    },
    {
      id: "direitos",
      title: "11. Seus direitos e como exercê-los",
      blocks: [
        "Pelo art. 18 da LGPD, você pode pedir à Embarpet, a qualquer momento:",
        { list: [
          "confirmação de que tratamos os seus dados;",
          "acesso aos seus dados, com a origem e a finalidade do tratamento;",
          "correção de dados incompletos, errados ou desatualizados;",
          "anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;",
          "portabilidade dos dados para outro fornecedor, conforme a regulamentação da ANPD;",
          "eliminação dos dados tratados com base no seu consentimento, salvo quando a lei exigir guarda;",
          "informação sobre com quem compartilhamos os seus dados;",
          "informação sobre a possibilidade de não dar o consentimento e o que acontece se você recusar;",
          "revogação do consentimento, de graça e a qualquer momento.",
        ] },
        { h: "11.1. Como pedir" },
        `Você ou o seu representante legal podem fazer o pedido pelo e-mail ${DPO_EMAIL} ou por carta para ${ADDRESS}. Para proteger os seus dados, podemos pedir informações que confirmem a sua identidade.`,
        { h: "11.2. Prazos" },
        "A confirmação de que tratamos os seus dados e o acesso simplificado são dados de imediato. Uma declaração completa, com a origem dos dados, a finalidade e os critérios usados, é enviada em até 15 dias a partir do pedido, por meio eletrônico ou impresso, de graça (art. 19 da LGPD).",
        "Se não formos os responsáveis pelos dados do pedido, indicaremos quem é, sempre que possível. Se não pudermos atender um pedido de exclusão, bloqueio ou correção por causa de uma obrigação legal ou de defesa em processo, explicaremos o motivo.",
        "Você também pode procurar a ANPD (gov.br/anpd).",
      ],
    },
    {
      id: "canal-privacidade",
      title: "12. Canal de privacidade",
      blocks: [
        "Para falar com a Embarpet sobre os seus dados pessoais, use o canal de privacidade (art. 41 da LGPD):",
        { fields: [
          ["E-mail", DPO_EMAIL],
          ["Endereço", ADDRESS],
        ] },
        "Por esse canal, a Embarpet recebe as reclamações e os pedidos dos titulares e responde a eles, recebe as comunicações da ANPD e orienta a equipe e os parceiros sobre as boas práticas de proteção de dados.",
      ],
    },
    {
      id: "atualizacoes",
      title: "13. Atualizações desta política",
      blocks: [
        "Esta política pode ser atualizada para refletir mudanças na lei, nas orientações da ANPD, nos nossos processos ou nos serviços oferecidos. A versão em vigor é sempre a publicada nesta página, com a data e a versão no topo.",
        "Se uma mudança alterar as finalidades, os dados coletados, o compartilhamento ou a forma de exercer os seus direitos, avisaremos com destaque no site e, quando tivermos o seu e-mail, por mensagem direta. Se a mudança exigir um novo consentimento, pediremos antes.",
        "As mudanças valem a partir da publicação nesta página, salvo se o próprio aviso disser outra data. Recomendamos consultar esta política de tempos em tempos.",
      ],
    },
    {
      id: "foro",
      title: "14. Legislação e foro",
      blocks: [
        "Esta política segue a legislação brasileira, em especial a LGPD. Dúvidas ou reclamações devem ser enviadas primeiro ao canal de privacidade (item 12), para buscarmos uma solução amigável.",
        "Fica eleito o foro da Comarca de Guarulhos (SP) para resolver eventuais disputas. Quando a relação com você for de consumo, fica garantido o seu direito de entrar com a ação no foro do seu domicílio, como prevê o Código de Defesa do Consumidor.",
      ],
    },
  ],
};
