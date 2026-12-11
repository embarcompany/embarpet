---
target: home
p3_count: 12
url: "http://localhost:5173/"
pr: 2
title: "Transporte Internacional de Pets | Embarpet"
total_score: 23
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 4
p2_count: 15
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":2},{"n":10,"score":2}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
target_fingerprint: "sha256:2c1c6048d43e7532ea886c1cb6c3c7b38eafd47d4c510aa92061850109634df1"
target_path: "C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
timestamp: 2026-12-08T19-12-49Z
slug: src-features-home-homepage-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Rascunho retomado em silêncio; pendente mostrado como falha (F1, F16) |
| 2 | Match System / Real World | 3 | "4 perguntas" vira 8 campos; "Diagnóstico concluído" sem diagnóstico (F3, F17, F7, F28) |
| 3 | User Control and Freedom | 3 | Falta "recomeçar" e aviso de rascunho descartado (F16) |
| 4 | Consistency and Standards | 2 | "WhatsApp" com dois comportamentos; "Fechar aviso"; botão de modalidade fora do sistema; seta em texto (F5, F6, F7, F9, F10, F18) |
| 5 | Error Prevention | 3 | Grade não preenche a origem (F10, F22) |
| 6 | Recognition Rather Than Recall | 3 | Rascunho retomado sem dizer o que foi salvo (F16, F10) |
| 7 | Flexibility and Efficiency | n/a | Landing com um caminho de conversão |
| 8 | Aesthetic and Minimalist Design | 2 | Prova repetida; títulos abstratos; casos sem conteúdo; ~16 saídas do funil (F8, F12, F13, F30, F24) |
| 9 | Error Recovery | 2 | Mensagem genérica na etapa 3, imprecisa na 2, sem foco nem aria-invalid (F1, F4, F25) |
| 10 | Help and Documentation | 2 | FAQ sem antecedência, proposta e próximo passo (F15, F17) |
| **Total** | | **23/36** | **Acceptable (64%)** |

## Design Specificity Verdict

LLM: específico na conversão (rota com restrição do Brasil, DDI pelo país, resumo fixo, notas de braquicefálico e prazo curto, /obrigado com recap); genérico no meio (Método, Autoridade, Mídia, Pessoas com selo + título abstrato + grade). Diferenciais do PRODUCT.md enterrados em parágrafo.

Deterministic scan: igual à rodada 3. Fonte 353 (design-system 351, side-tab e bounce-easing falsos positivos no chat). URL 1280 e 390: só overused-font (fonte da marca). Overlay: unbalanced-heading no H2 dos destinos a ~689px.

## Priority Issues

- F1 · P1 · "Pendente" usa a copy de falha; em 3G assusta quem foi registrado e pode gerar contato duplicado.
- F2 · P1 · Card do Alan Franco com foto da Autoridade e alt falso.
- F3 · P1 · "Responda 4 perguntas" vira ~8 campos.
- F4 · P1 · Validação genérica na etapa 3 e imprecisa na 2; sem foco nem aria-invalid.

## Since Last Run (24/36)

Corrigidos: F3 envio sem estado (agora "Enviando…"), F4 pendente com selo de sucesso, F9 nota de raça empurrando o peso, F16 recap no obrigado (elogiado), F17 selo em pílula, F1 link final abre WhatsApp real, F6 privacidade (rascunho travado). Ainda abertos: F2 espécies/Maya, F5 DDI só 8 países (não apontado desta vez), F7 validação genérica, F8 opcional vermelho, F10 Alan Franco, F11 cases, F12 cases avançam sozinhos, F13 "Avaliar modalidade", F15 vídeo do obrigado, F18/F20/F26 tipografia e bandeiras. Novo por regressão: F1 desta rodada (pendente tratado como falha) vem da escolha da rodada 3.

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 9/1 | ThankYouPage.tsx:13, diagnostic-flow.tsx:500-516 | Pendente com copy de falha | Copy própria para pendente; retry em segundo plano |
| F2 | P1 | 4 | HomePage.tsx:267, home-content.ts:210,231 | Foto e alt do Alan Franco falsos | Foto real ou tirar card |
| F3 | P1 | 2 | locale.tsx:29 | "4 perguntas" vira 8 campos | "4 etapas curtas" |
| F4 | P1 | 9 | diagnostic-flow.tsx:987-1004,1503,455 | Validação genérica/imprecisa, sem foco | Mensagem por campo, foco, aria-invalid |
| F5 | P2 | 4/2 | whatsapp-float.tsx:290,303 | Flutuante diz WhatsApp e abre chat do site; "Online" | Rótulo "Conversar com a Maya aqui" |
| F6 | P2 | 4 | analysis-modal.tsx:66 | Fechar anunciado como "Fechar aviso" | Chave "Fechar análise" |
| F7 | P2 | 4/2 | home-content.ts:160, components.css:251 | "Avaliar modalidade" só navega; gradiente próprio | "Entender a cabine" com InternalLink |
| F8 | P2 | 8 | case-drag-cards.tsx | Casos sem relato, 4 de 5 EUA, arraste sem teclado | Frase real, caso Europa, lista focável |
| F9 | P2 | 4 | home-content.ts:208-211 | Seta em texto nos casos | "para" |
| F10 | P2 | 4/5 | HomePage.tsx:232-235 | Grade não preenche Brasil | origin "Brasil" |
| F11 | P2 | a11y | components.css:591 | "Já tenho uma data" 3,3:1 | turquesa-texto |
| F12 | P2 | 8 | HomePage.tsx:247,283 | +2.000 3x; sem avaliações do Google | Trocar por avaliações reais |
| F13 | P2 | 8/2 | home-content.ts:174,180,192,237 | Títulos abstratos | Títulos com fatos confirmados |
| F14 | P3 | emoção | pet-luxo-section.tsx x home-content.ts:251 | PetLuxo sugere que o padrão não acompanha | Dizer o que o padrão cobre |
| F15 | P2 | 10 | home-content.ts:248-257 | FAQ sem antecedência, proposta e próximo passo | Novas perguntas + action |
| F16 | P2 | 1/3 | diagnostic-flow.tsx:70-74,205 | Rascunho retomado em silêncio | Faixa "Continuando… · Recomeçar" |
| F17 | P2 | 2/10 | locale.tsx:31 | "Diagnóstico concluído"; nada fora do horário | "Recebemos sua rota"; linha de fora do horário |
| F18 | P2 | 4 | ThankYouPage.tsx:75 | Vídeo do PetLuxo no obrigado | Vídeo da operação |
| F19 | P3 | 8 | /obrigado desktop | H1 de 66px empurra o WhatsApp para baixo da dobra | H1 menor |
| F20 | P2 | marca | home.css:830, ThankYouPage.tsx:76 | Avatares ilustrados como prova | Fotos reais |
| F21 | P2 | a11y | marquee, PetLuxo, obrigado | Movimento sem pausa | Pausa + reduced-motion nos vídeos |
| F22 | P3 | 5 | petKinds | Hamster principal, sem Ave | Cachorro, Gato, Ave, Outro |
| F23 | P3 | 4 | HomePage.tsx:248 | Canadá nas bandeiras e não na grade | Alinhar |
| F24 | P3 | 8 | country-accordion.tsx | Relógio para análise de rota | Ícone de rota |
| F25 | P3 | 9 | diagnostic-flow.tsx:1487-1505 | Alerta fica após corrigir | Zerar ao mudar |
| F26 | P3 | a11y | microtextos | 11px | 12-13px |
| F27 | P3 | 2 | diagnostic-flow.tsx:1161,1168 | "Ao continuar" x "Enviar" | "Ao enviar" |
| F28 | P3 | 2 | diagnostic-flow.tsx:119-120 | "SRD" no placeholder | Tirar |
| F29 | P3 | 4 | desktop primeira dobra | Dois CTAs de análise | Esconder o do header também no desktop |
| F30 | P3 | 8 | meio da página | ~16 saídas do funil | Reduzir |
| F31 | P3 | celular | etapa 4 | "Enviar para a equipe" quebra em 2 linhas | Rótulo menor ou botão maior |
