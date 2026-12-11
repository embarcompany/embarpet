---
target: home
p3_count: 10
url: "http://localhost:5173/"
pr: 2
title: "Transporte Internacional de Pets | Embarpet"
total_score: 25
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 5
p2_count: 18
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":3}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
target_fingerprint: "sha256:2f7928343d53207ccf2bf07b9196ad3641beaeb9c6227ccc8bf4b486887b04f8"
target_path: "C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
timestamp: 2026-12-08T17-38-25Z
slug: src-features-home-homepage-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Modal reinicia em "Etapa 1 de 4" com a rota já respondida; timeout de 3 s dá sucesso mesmo se o envio falhar (F6, F14, F3) |
| 2 | Match System / Real World | 3 | Placeholder de hamster para cachorro; "WhatsApp com DDI" (F9, F24) |
| 3 | User Control and Freedom | 3 | Marquee e bandeiras se movem sem pausa (F19) |
| 4 | Consistency and Standards | 2 | "Falar no WhatsApp" abre o chat da Maya; grade de destinos não preenche Brasil; "Credenciada" x "Membro"; gradientes (F16, F17, F21, F18) |
| 5 | Error Prevention | 3 | Sugestão de país não escolhível pelo teclado; "Port" sugere Porto Rico antes (F4, F25) |
| 6 | Recognition Rather Than Recall | 3 | Urgência e raça braquicefálica não reconhecidas (F8, F5) |
| 7 | Flexibility and Efficiency | n/a | Landing de conversão única |
| 8 | Aesthetic and Minimalist Design | 2 | "+2.000" 3x; Autoridade e Pessoas duplicadas; balão da Maya; bandeira girando no H1 (F11, F12, F1, F26) |
| 9 | Error Recovery | 3 | Erro longe do campo, sem aria-invalid (F13) |
| 10 | Help and Documentation | 3 | Falta ajuda no ponto da decisão (porte, raça, prazo) (F8) |
| **Total** | | **25/36** | **Good (69%)** |

## Design Specificity Verdict

LLM: específico na borda da conversão (hero com rota, botão com avião, fotos reais, diagnóstico com resumo e rascunho), genérico no miolo (selo + H2 + parágrafo + grade do Método ao FAQ; duas listas 01/02/03; gradiente por seção).

Deterministic scan: fonte 353 achados (design-system-color 174, -font-size 109, -radius 68; side-tab e bounce-easing falsos positivos no chat). URL 1280 e 390: só overused-font (Montserrat, fonte da marca). Contrastes e alvos de toque da rodada anterior não aparecem mais. Overlay: unbalanced-heading no H2 dos destinos a 689px (largura do painel).

## Priority Issues

- F1 · P1 · Duas portas de diagnóstico na primeira dobra (modal + Maya com balão automático).
- F2 · P1 · /obrigado quebra a promessa "a equipe chama": "falta só um passo, clique".
- F3 · P1 · Timeout de 3 s resolve como sucesso; falha tardia some sem aviso.
- F4 · P1 · Sugestão de país na hero não pode ser escolhida pelo teclado.
- F5 · P1 · Urgência (<30 dias) e raça braquicefálica não geram nenhuma resposta.

## Since Last Run (19/32, 2026-12-08)

Corrigidos: F1 EUA, F2 fechar apaga, F3 raça/peso no lead, F4 aviso amarelo, F5 prazo urgente, F6 CTAs, F7 destinos sobem, F9 2018/30 especialistas na home, F10 promessa, F12 reassurance, F22 alvos de toque, F24 reduced-motion, F25 foco do modal, F28 bandeira BR, F31 texto de dev, contraste do header e do "PT". Ainda abertos: F13/F14 placeholder e espécies, F16 rota repetida, F17 gradientes, F20 cases, F21 foto Alan Franco, F26 balão da Maya, F27 validação, F32 FAQ. Aceitos pelo dono: F18 PetLuxo no lugar, tamanho da página.

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 8 | HomePage.tsx:236-242, whatsapp-float.tsx:113-124 | Modal e Maya disputam a primeira dobra | Botão só WhatsApp, balão depois do Método |
| F2 | P1 | 4/1 | ThankYouPage.tsx:43-49, locale thankYouStep/Action | "Falta só um passo" contradiz "a equipe chama" | Confirmar que a equipe chama; WhatsApp como opção |
| F3 | P1 | 9 | diagnostic-flow.tsx:487-490 | Timeout resolve true | Resolver "pendente" e tratar como falha |
| F4 | P1 | 5 | hero-route-starter.tsx:59,113-124 | Combobox sem teclado | aria-activedescendant, setas, Enter, Esc |
| F5 | P1 | emoção | diagnostic-flow.tsx:826-858,907-956 | Urgência e braquicefálico sem resposta | Microcopy condicional sem promessa |
| F6 | P2 | 1 | analysis-modal.tsx:59, diagnostic-flow.tsx:543-549,782-825 | Modal reinicia na etapa 1 com rota repetida | Abrir no prazo com rota como resumo |
| F7 | P2 | carga | diagnostic-flow.tsx:101-105 | Hamster/Exótico/Outro, 6 decisões | Cachorro, Gato, Outro animal |
| F8 | P2 | 6/10 | diagnostic-flow.tsx:907-921 | Raça em texto livre | Autocomplete por espécie |
| F9 | P2 | 2 | diagnostic-flow.tsx:917 | Placeholder de hamster | Placeholder por espécie |
| F10 | P2 | persuasão | HomePage.tsx:255-261 | "Relatos reais" sem relato; 4 de 5 para EUA | Frase do cliente, pet, modalidade; case UE |
| F11 | P2 | 8 | case-drag-cards.tsx:139-142 | Arrastar sem função nem teclado | Trilho com setas |
| F12 | P2 | 8 | HomePage.tsx:274,278 | Autoridade e Pessoas duplicadas; +2.000 3x | Fundir seções |
| F13 | P2 | 9 | diagnostic-flow.tsx:1462-1467 | Erro longe do campo, sem aria-invalid | Focar campo, aria-describedby |
| F14 | P2 | 1 | diagnostic-flow.tsx:782-788 | Sem tempo/custo ao abrir | "Leva cerca de 1 minuto. Sem custo" |
| F15 | P2 | LGPD | diagnostic-flow.tsx:1134 | Consentimento sem link de privacidade | Link "como usamos seus dados" |
| F16 | P2 | 4 | HomePage.tsx:281 | "Falar no WhatsApp" abre o chat do site | Abrir WhatsApp real ou trocar rótulo |
| F17 | P2 | 4 | HomePage.tsx:223-226 | Grade não preenche Brasil | origin "Brasil" e abrir no prazo |
| F18 | P2 | 8 | home.css:4,7,19,77,108,684,1013,1113,1141 | Gradientes fora do sistema | Fundos lisos |
| F19 | P2 | 3 | HomePage.tsx:37-146 | Marquee sem pausa | Pausa no hover/foco + botão |
| F20 | P2 | leitura | home (22 textos) | 11px nos rótulos e cases | Mínimo 12-13px |
| F21 | P2 | marca | ThankYouPage.tsx:51 | "Credenciada"; aria "5 estrelas" | "Membro"; "nota 4,9 de 5" |
| F22 | P2 | coerência | ThankYouPage.tsx:49 | Vídeo do PetLuxo como processo padrão | Vídeo certo ou legenda fiel |
| F23 | P2 | i18n | diagnostic-flow.tsx | Fluxo fixo em pt-BR | Textos no locale |
| F24 | P3 | 2 | home-content.ts:187 | "até o próximo encontro" | "até vocês se reencontrarem" |
| F25 | P3 | 5 | use-country-suggestions | Porto Rico antes de Portugal | Priorizar destinos atendidos |
| F26 | P3 | 4 | HomePage.tsx:239 | Canadá fora da grade; movimento no H1 | Mesmas bandeiras da grade ou fixa |
| F27 | P3 | 4 | HomePage.tsx:266-271 | "Avaliar modalidade" leva a página informativa | "Conhecer a modalidade" |
| F28 | P3 | a11y | case-drag-cards.tsx:19 | sr-only "→" | "para" |
| F29 | P3 | alt | home-content.ts:210 | Alt errado, foto repetida | Alt fiel, foto própria |
| F30 | P3 | celular | diagnostic-flow.tsx:1014,1099 | Sem autocomplete name/tel | Adicionar |
| F31 | P3 | eficiência | tipo de pet | Escolha única ainda pede Continuar | Avançar sozinho |
| F32 | P3 | toque | rodapé celular | Links com 16-18px | Padding até 24px |
| F33 | P3 | 8 | modal desktop | Vazio entre opções e botão | Altura pelo conteúdo |
