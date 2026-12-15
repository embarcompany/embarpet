# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Principal (confirmado):** família que está se mudando do Brasil para outro país e precisa levar o pet. Tem prazo rígido (data de mudança, contrato, escola), medo de errar a documentação e medo de ficar longe do animal. Chega pesquisando requisitos do país, cabine ou porão, documentos e custo, e decide por confiança antes de preço.

Outros públicos atendidos, sem prioridade no site por enquanto: quem traz o pet de volta ao Brasil (importação), tutor de pet pequeno que quer a cabine, e casos complexos (aves, exóticos, pets grandes ou braquicefálicos).

## Product Purpose

O site qualifica a rota (origem, destino, prazo e perfil do pet) e abre uma conversa contextualizada com a equipe pelo WhatsApp. Não é calculadora de requisitos nem enciclopédia regulatória.

Sucesso é lead qualificado: a pessoa conclui o diagnóstico, o lead fica salvo (Supabase) e o CRM (smbot) já chama no WhatsApp com a rota em mãos.

## Positioning

A Embarpet (Grupo Embarcompany) é especialista em transporte aéreo internacional de pets e coordena a viagem do planejamento ao desembarque. O que um concorrente não pode dizer com verdade, tudo confirmado:

- **Operação própria em Guarulhos:** base física e equipe ao lado do maior aeroporto do país, cuidando do embarque em pessoa.
- **Casos que outros recusam:** exóticos, aves, rotas difíceis e prazos apertados.
- **PetLuxo:** submarca premium para quem quer delegar a jornada inteira.
- **Volume e histórico:** mais de 2.000 embarques e casos de clientes conhecidos.

## Operating Context

- Funil: página (home, destino ou modalidade) → diagnóstico guiado (modal, `/viajar` ou chat no estilo WhatsApp) → `/obrigado` → WhatsApp.
- Depois do contato: proposta com escopo, preparação sanitária e documental, reserva, embarque, acompanhamento e confirmação de chegada.
- O atendimento humano acontece no WhatsApp; a persona do chat do site se chama Maya.
- Idiomas: pt-BR (principal), en, es e ja.

## Capabilities and Constraints

- Atende cães e gatos; aves, coelhos e animais silvestres ou exóticos com análise e antecedência. Saída do Brasil e importação. Voo nacional só como conexão de viagem internacional.
- Modalidades: cabine, bagagem acompanhada, compartimento de cargas e suporte emocional.
- Regras variam por país, espécie, raça, companhia aérea, rota e data. A Embarpet avalia viabilidade; não substitui a autoridade sanitária, a companhia aérea nem a decisão de entrada do país.
- Conteúdo regulatório (CVI, suporte emocional, exigências por país) só com fonte oficial e data de revisão.
- Stack existente: React 19, Vite, SSR com prerender estático, Vercel.
- **Em aberto:** ano de fundação (LinkedIn diz 2016, uma landing diz 2018). Não publicar até confirmar.

## Brand Commitments

- Nome: Embarpet, do Grupo Embarcompany. PetLuxo é submarca e mantém identidade própria.
- Tom: calmo, humano, preciso e responsável.
- Sem promessa absoluta: nada de "garantido", "100% viável", "zero risco", "sem burocracia" ou "todos os destinos". Usar linguagem condicionada à rota e às regras vigentes.
- Sem travessão nem hífen como pontuação no meio da frase.
- Fotos reais da operação e de clientes; não gerar imagem por IA sem pedido explícito.

## Evidence on Hand

Confirmado para usar como prova:
- Membro IATA e IPATA (logos em `public/`).
- Mais de 2.000 embarques.
- Nota 4,9 no Google (avaliações reais em `src/features/destinations/sections/GoogleReviewsSection.tsx`).
- Casos de clientes conhecidos: Leandro Hassum, Talles Magno, Renato Paiva, Alan Franco e Kiliquinha (`public/case-*`).
- Fotos reais de embarques (`public/embarpet-carrossel-*.webp`, `public/embarpet-marquee-*`), equipe e operação.
- Estratégia, públicos, riscos e fontes em `docs/strategy-audit/`.
- Tempo de resposta no WhatsApp: a especialista chama no horário comercial, sem prazo em horas (pedido do Igor em 15/12/2026: tirar do site toda promessa de "até 2 horas"). A proposta sai em até 48 h, normalmente em menos de 24.

Não inventar: depoimentos, números novos, percentuais de satisfação, prazos ou preços.

## Product Principles

1. **A rota vem primeiro.** Origem, destino, prazo e pet antes de preço ou regra extensa.
2. **Vender redução de risco, não frete.** Mostrar processo, responsáveis, marcos e casos parecidos antes de qualquer número.
3. **Prova com fonte.** Só credencial, número ou caso confirmado; o que não tem fonte fica fora.
4. **Nunca prometer o que depende de terceiros.** Companhia, país e autoridade sanitária decidem; a Embarpet analisa e conduz.
5. **Todo caminho termina em conversa.** Qualquer ponto de entrada gera o mesmo lead e leva ao WhatsApp com contexto.

## Accessibility & Inclusion

Meta WCAG 2.1 AA. Boa parte do público chega pelo celular, muitas vezes ansioso e com pressa: texto legível, alvos de toque de pelo menos 24px, contraste real e respeito a `prefers-reduced-motion`.
