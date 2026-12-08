/**
 * Política de privacidade.
 *
 * RASCUNHO escrito a partir do que o site coleta hoje (formulários, /api/public/leads,
 * Supabase, CRM smbot, GTM e Meta Pixel). Precisa de revisão jurídica antes de ir ao ar.
 * Enquanto PRIVACY_POLICY_APPROVED for false: a página fica fora do Google, mostra o aviso
 * de rascunho e nenhum link do site aponta para ela. Aprovou? Troque para true.
 * Trechos entre [colchetes] são decisões da empresa que ainda faltam.
 */
export const PRIVACY_POLICY_APPROVED = false;

export const privacyPolicy = {
  title: "Política de privacidade",
  updatedAt: "[data da aprovação]",
  intro:
    "Esta política explica quais dados a Embarpet recebe pelo site, para que usa, com quem compartilha e como você pode exercer seus direitos pela Lei Geral de Proteção de Dados (Lei 13.709/2018).",
  sections: [
    {
      title: "Quem trata os seus dados",
      body: [
        "Embarpet, empresa do Grupo Embarcompany, CNPJ 29.922.919/0001-14, com sede na R. Leonor Bresser Corrêa, 33, Vila Miriam, Guarulhos (SP), CEP 07110-130.",
        "Contato para assuntos de privacidade: [e-mail do encarregado de dados].",
      ],
    },
    {
      title: "Quais dados recebemos",
      body: [
        "Quando você faz a análise da viagem ou conversa pelo chat do site: nome, número de WhatsApp e, se você informar, e-mail.",
        "Sobre a viagem: país de origem e de destino, quando pretende viajar e se a viagem é urgente.",
        "Sobre o pet: espécie, raça, nome (opcional) e peso aproximado.",
        "Sobre a visita: a página em que você estava, a origem da visita (parâmetros de campanha como utm_source e identificadores de clique de anúncios do Google e da Meta), o navegador usado e uma versão cifrada do endereço IP, que não permite saber o IP original.",
      ],
    },
    {
      title: "Para que usamos",
      body: [
        "Para entrar em contato com você pelo WhatsApp sobre a viagem que você descreveu, analisar a rota e preparar uma proposta.",
        "Para evitar envios automáticos e repetidos (proteção contra robôs).",
        "Para entender quais campanhas trazem pessoas ao site, de forma agregada.",
        "Não vendemos seus dados e não enviamos propaganda pelo WhatsApp sem a sua conversa ter começado.",
      ],
    },
    {
      title: "Base legal",
      body: [
        "O contato sobre a viagem tem como base o seu consentimento, dado ao enviar o formulário (art. 7º, I, da LGPD), e os procedimentos preliminares a um contrato que você pediu (art. 7º, V).",
        "A medição de campanhas e a proteção contra robôs têm como base o legítimo interesse (art. 7º, IX), [confirmar com o jurídico].",
      ],
    },
    {
      title: "Com quem compartilhamos",
      body: [
        "Supabase, onde os dados do formulário ficam guardados.",
        "Nosso sistema de atendimento (CRM), que organiza a conversa com você no WhatsApp.",
        "WhatsApp (Meta), por onde a conversa acontece.",
        "Vercel, que hospeda o site.",
        "Google (Google Tag Manager e Google Ads) e Meta (Pixel), para medir campanhas.",
        "Esses serviços podem guardar dados fora do Brasil, com as garantias previstas na LGPD. [confirmar a lista com o jurídico]",
      ],
    },
    {
      title: "Por quanto tempo guardamos",
      body: [
        "Os dados do formulário ficam guardados por [prazo] depois do último contato, ou até você pedir a exclusão, o que vier primeiro, salvo obrigação legal de guardar por mais tempo.",
      ],
    },
    {
      title: "Seus direitos",
      body: [
        "Você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso, correção, anonimização, portabilidade, exclusão, informação sobre com quem compartilhamos e a revogação do consentimento (art. 18 da LGPD).",
        "Para isso, escreva para [e-mail do encarregado de dados]. Respondemos em até 15 dias.",
        "Você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      title: "Cookies",
      body: [
        "O site usa cookies e tecnologias parecidas do Google e da Meta para medir campanhas. Eles só carregam depois que você interage com a página. [descrever aqui o aviso de consentimento de cookies, quando existir]",
      ],
    },
  ],
} as const;
