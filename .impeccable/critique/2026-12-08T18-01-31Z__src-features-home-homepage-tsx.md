---
target: home
p3_count: 11
url: "http://localhost:5173/"
pr: 2
title: "Transporte Internacional de Pets | Embarpet"
total_score: 24
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 6
p2_count: 13
heuristics: [{"n":1,"score":2},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":3},{"n":9,"score":3},{"n":10,"score":3}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
target_fingerprint: "sha256:2f7928343d53207ccf2bf07b9196ad3641beaeb9c6227ccc8bf4b486887b04f8"
target_path: "C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
timestamp: 2026-12-08T18-01-31Z
slug: src-features-home-homepage-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 2 | Envio espera até 3 s sem estado visual; /obrigado pendente diz "concluído" e "não conseguimos" (F3, F4) |
| 2 | Match System / Real World | 3 | "DDI", "Exótico" ao lado de "Hamster" (F24, F26) |
| 3 | User Control and Freedom | 3 | Rota repetida na etapa 1 (F23) |
| 4 | Consistency and Standards | 2 | "Falar no WhatsApp" abre bot; dois diagnósticos com espécies diferentes; "Avaliar modalidade"; Continuar turquesa (F1, F2, F13, F22) |
| 5 | Error Prevention | 2 | DDI só com 8 países; opcional pintado de erro; nota de raça empurra o campo (F5, F8, F9) |
| 6 | Recognition Rather Than Recall | 3 | /obrigado não recapitula (F16) |
| 7 | Flexibility and Efficiency | n/a | Landing de uso único |
| 8 | Aesthetic and Minimalist Design | 3 | "+2.000" 4x; bandeira no H1; grade repete o hero (F20, F21, F27) |
| 9 | Error Recovery | 3 | Pets e detalhes com mensagem genérica (F7) |
| 10 | Help and Documentation | 3 | Sem ajuda no modal nem política de privacidade (F6, F19) |
| **Total** | | **24/36** | **Good (67%)** |

## Design Specificity Verdict

LLM: específica nas pontas (hero de rota, fotos reais, diagnóstico com notas condicionais), genérica no meio (Método, Autoridade, Mídia, Serviço com cards numerados e títulos abstratos). O "Plano de Voo" some entre a dobra 2 e o CTA final.

Deterministic scan: fonte 353 (design-system-color 174, -font-size 109, -radius 68; side-tab e bounce-easing falsos positivos no chat). URL 1280 e 390: só overused-font (Montserrat, fonte da marca). Overlay: unbalanced-heading no H2 dos destinos na largura do painel.

## Priority Issues

- F1 · P1 · "Falar com a equipe no WhatsApp" abre o bot da Maya, que recomeça do zero.
- F3 · P1 · Envio sem estado visual por até 3 s.
- F4 · P1 · /obrigado pendente com selo e título de sucesso.
- F5 · P1 · DDI só com 8 países, sem "outro" (Itália e Alemanha fora).
- F6 · P1 · Nenhuma política de privacidade no site.
- F2 · P1 · Modal e Maya com espécies diferentes; Maya ignora a rota do hero.

## Since Last Run (25/36)

Corrigidos: F2 obrigado (agora confirma a equipe), F3 pendente, F4 teclado no país (elogiado), F5 notas de urgência e raça (elogiadas), F1 balão depois do Método, F9 placeholder por espécie, F21 "Membro" e aria da nota. Ainda abertos: F6/F23 rota repetida, F7/F24 espécies, F10/F11 cases, F12 seções duplicadas, F13 erro longe do campo, F14 tempo/custo no modal, F15/F6 privacidade, F16/F1 WhatsApp abre bot, F17 grade sem Brasil, F18 gradientes, F19 marquee sem pausa, F20 11px, F22 vídeo do obrigado, F23 i18n do fluxo. Falso positivo desta rodada: F14 "2 horas" foi confirmado pelo dono e agora está no PRODUCT.md.

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 4/2 | HomePage.tsx:281, whatsapp-float.tsx:20 | "Falar no WhatsApp" abre o bot | Rótulo "Conversar com a Maya" ou wa.me com a rota |
| F2 | P1 | 4 | diagnostic-flow.tsx:103-108 x Maya | Espécies diferentes; Maya ignora a rota | Lista única; passar a rota |
| F3 | P1 | 1 | diagnostic-flow.tsx:408-436, FlowActions | Envio sem estado visual | "Enviando…", aria-busy, role=status |
| F4 | P1 | 1/9 | ThankYouPage.tsx:42-46 | Pendente com selo e título de sucesso | Trocar selo, H1 e ícone no pendente |
| F5 | P1 | 5 | diagnostic-flow.tsx:85-94 | DDI com 8 países, sem outro | Lista completa ou DDI livre |
| F6 | P1 | LGPD | lead-contract.ts:33, rodapé | Sem política de privacidade | Página + link no consentimento e rodapé |
| F7 | P2 | 9 | diagnostic-flow.tsx:687-692,~995-999 | Mensagem genérica nas etapas de pet | Mensagem específica + foco |
| F8 | P2 | 5 | home.css:1343 | Opcional pintado de erro | :required:placeholder-shown |
| F9 | P2 | 5 | diagnostic-flow.tsx:942-946 | Nota de raça empurra o peso | Nota em largura total abaixo |
| F10 | P2 | prova | HomePage.tsx:258,274; home-content.ts:210 | Foto e alt errados no case Alan Franco | Foto real, alt fiel |
| F11 | P2 | persuasão | case-drag-cards.tsx | Cards sem relato; "mais histórias" vai ao Instagram | Uma linha real; avaliações do Google |
| F12 | P2 | a11y | case-drag-cards.tsx:59-63,136 | Carrossel de cases avança sozinho; aria-hidden com botões | Pausa, reduced-motion, tirar aria-hidden |
| F13 | P2 | 4 | home-content.ts:160 | "Avaliar modalidade" só navega | "Conhecer a modalidade" |
| F14 | P2 | marca | locale.tsx:29 | "2 horas" fora do PRODUCT | Falso positivo: confirmado e registrado |
| F15 | P2 | 4 | ThankYouPage.tsx:51 | Vídeo do PetLuxo com legenda geral | VSL ou clipe da operação |
| F16 | P2 | peak-end | ThankYouPage.tsx:41-50 | Sem recapitulação nem marcos | Card de resumo + 3 marcos |
| F17 | P2 | a11y | thank-you.css:3 | Selo 11px ~3:1, pílula, faixa lateral | Texto puro turquesa-texto, fundo tonal |
| F18 | P2 | hierarquia | .ep-hero-route-intro | Promessa em 14px; rótulos 11px | Token lead; rótulos ≥12px |
| F19 | P2 | a11y | HomePage.tsx:237 | VSL sem legenda | track pt-BR + resumo |
| F20 | P3 | 8 | HomePage.tsx:239 | Bandeira girando no H1; Canadá fora da grade | Estática ou coerente |
| F21 | P3 | carga | country-accordion.tsx | Grade repete a pergunta do hero | "Rotas que mais fazemos" |
| F22 | P3 | sistema | FlowActions | Continuar turquesa | Petróleo até o envio |
| F23 | P3 | 3/8 | diagnostic-flow.tsx:549-560,806-836 | Rota duas vezes na etapa 1 | Recolher no resumo |
| F24 | P3 | 2 | diagnostic-flow.tsx:103-108 | Ícones trocados; Hamster principal | Ave; Coelho ou roedor |
| F25 | P3 | a11y | footer.tsx | Links com 18px | Padding até 24px |
| F26 | P3 | 2 | home-content.ts:157,245 | Selos redundantes | Selos que nomeiam o trecho |
| F27 | P3 | 8 | hero, Autoridade, final, obrigado | "+2.000" 4x | Cortar e usar citações do Google |
| F28 | P3 | marca | HomePage.tsx:267-270 | Fotos das modalidades parecem de banco | Confirmar origem |
| F29 | P3 | persuasão | HomePage.tsx:276 | Mídia sem data nem trecho | Frase e ano |
| F30 | P3 | layout | hero mobile | ~70px de vazio no topo | Reduzir padding-top |
