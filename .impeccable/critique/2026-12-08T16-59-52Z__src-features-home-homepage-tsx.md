---
target: home
p3_count: 8
url: "http://localhost:5173/"
pr: 2
title: "Transporte Internacional de Pets | Embarpet"
total_score: 19
max_score: 32
na_heuristics: 7,10
p0_count: 0
p1_count: 10
p2_count: 19
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":2}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
target_fingerprint: "sha256:1956066e6fbe65622ac8d5f0eed9670db3b157addbaeed2194ea9b3519a962bc"
target_path: "C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\home\\HomePage.tsx"
timestamp: 2026-12-08T16-59-52Z
slug: src-features-home-homepage-tsx
closed: true
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Envio do lead "dispara e esquece"; EUA redireciona sem aviso (F1, F3 -> 4) |
| 2 | Match System / Real World | 3 | "Previsão personalizada" não é entregue; placeholder de hamster para cachorro (F10, F13, F14 -> 4) |
| 3 | User Control and Freedom | 2 | Esc/fundo/X apagam o diagnóstico; EUA tira do fluxo; carrossel sem pausa (F1, F2, F24 -> 3) |
| 4 | Consistency and Standards | 2 | Mesmo CTA com 3 visuais e 3 comportamentos; gradientes fora do sistema (F6, F1, F17 -> 3) |
| 5 | Error Prevention | 2 | Sem prazo urgente; fechar perde tudo; validação mostra só o 1º erro (F5, F2, F27 -> 3) |
| 6 | Recognition Rather Than Recall | 3 | Celular sem campo de destino no hero; rota repetida no modal (F15, F16 -> 4) |
| 7 | Flexibility and Efficiency | n/a | Landing de persuasão, uso único |
| 8 | Aesthetic and Minimalist Design | 2 | 13,4 telas no celular, prova repetida 4x, um gradiente por seção (F7, F8, F17, F19 -> 3) |
| 9 | Error Recovery | 2 | Erro longe do campo; falha do lead engolida (F27, F3 -> 3) |
| 10 | Help and Documentation | n/a | Landing; FAQ e WhatsApp cumprem o papel |
| **Total** | | **19/32** | **Acceptable (59%)** |

## Design Specificity Verdict

LLM: específico nas pontas (hero com rota, diagnóstico, fotos reais), genérico no meio (modalidades em 4 cards, fundadora, método numerado, mídia, FAQ, CTA final). O "Plano de Voo" do DESIGN.md não aparece na composição; a escolha de destino fica na 8ª seção.

Deterministic scan: fonte (src/features/home + src/components/ui) 355 achados: design-system-color 175, -font-size 110, -radius 68 (home.css 206, whatsapp-chat.css 148), side-tab 1 e bounce-easing 1 (ambos falsos positivos no chat). URL 1280: low-contrast 3,3:1 nos links do menu (branco sobre #009dac); overused-font Montserrat. URL 390: low-contrast 3,0:1 no "PT" de 11px do seletor de idioma. Overlay: tight-leading 1,28 nos cards de mídia (limite).

## Priority Issues

- F7 · P1 · Página longa e ordem invertida: destinos em 8,5 telas de 13,4 no celular.
- F1 · P1 · Escolher EUA tira a pessoa do diagnóstico (hero-route-starter.tsx:22).
- F2 · P1 · Fechar o modal apaga o diagnóstico sem confirmar (analysis-modal.tsx:30-47).
- F10 + F12 · P1 · Promessa de "previsão personalizada" não cumprida; nada tranquiliza ao pedir o WhatsApp.
- F9 · P1 · "desde 2018" (footer.tsx:11) e "mais de 30 especialistas" (home-content.ts:175) sem confirmação.

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 3/4 | hero-route-starter.tsx:22-25, HomePage.tsx:267-270 | EUA redireciona pra /destinos/estados-unidos no meio do formulário | Abrir o modal com destino EUA; link de requisitos como secundário |
| F2 | P1 | 3 | analysis-modal.tsx:30,39,45,47 | Esc/fundo/X apagam o diagnóstico | Rascunho em sessionStorage, confirmar ao fechar a partir da etapa 2 |
| F3 | P1 | 1/9 | diagnostic-flow.tsx:409-452, lead-contract.ts | Falha do lead silenciosa; raça, nome e peso fora do lead e do WhatsApp | Incluir campos; mensagem completa; fallback visível na /obrigado |
| F4 | P1 | 2 | diagnostic-flow.tsx:717-722 | Aviso amarelo com triângulo na abertura do modal | Só como validação de rota doméstica |
| F5 | P1 | 5 | diagnostic-flow.tsx:1144-1149 | Sem opção de prazo menor que 30 dias | Menos de 30 dias / 1-3 / 3-6 / mais de 6 ou sem data |
| F6 | P1 | 4 | header, .ep-hero-mobile-analysis, HomePage.tsx:247,278 | CTA com 3 visuais e 3 comportamentos | Todos abrem o modal; um tratamento só |
| F7 | P1 | 8 | HomePage.tsx (ordem) | 13,4 telas; destinos na 8ª seção | Hero, carrossel, destinos, método, cases, modalidades, FAQ, final |
| F8 | P2 | 8 | HomePage.tsx:228,274; home-content.ts:264 | "+2.000 embarques" 4 vezes | Um bloco de prova + linha no final |
| F9 | P1 | marca | footer.tsx:11-38, home-content.ts:175 | Fundação 2018 e "30 especialistas" sem confirmação | Remover até confirmar |
| F10 | P1 | 2 | heroIntro, diagnostic-flow.tsx:~914,1062 | Promete previsão/análise, entrega página de obrigado | Dizer o que acontece; botão "Enviar e falar no WhatsApp" |
| F11 | P2 | marca | home-content.ts:164 | "econômica" na modalidade de cargas | Trocar por critério de uso |
| F12 | P1 | emoção | diagnostic-flow.tsx:911-1066 | Nada diz quem responde e quando | Rosto/nome, tempo de resposta, sem propaganda |
| F13 | P2 | 2 | diagnostic-flow.tsx:66-71 | Hamster como espécie principal, ícones trocados | Cachorro, Gato, Ave, Outro |
| F14 | P2 | 2 | diagnostic-flow.tsx:846 | Exemplo de raça de hamster para cachorro | Placeholder por espécie |
| F15 | P2 | 6 | .ep-conversion-hero__form (<700px) | Celular sem campo de destino no hero | Um campo "Para qual país" + botão |
| F16 | P2 | 6 | diagnostic-flow.tsx:467-478, 723 | Rota repetida; chip vazio sem rota | Pular pra prazo com chip editável |
| F17 | P2 | 4 | home.css:4,7,19,77,108,283,787,949,1049,1149 | Gradientes e sombra fora do sistema | Fundos planos alternados + borda 1px |
| F18 | P2 | 8 | HomePage.tsx:264 | PetLuxo no meio sugere que o padrão não acompanha | Depois do FAQ ou link discreto |
| F19 | P2 | 8 | HomePage.tsx:254 | Mídia grande fala com o mercado | Faixa de logos dentro da autoridade |
| F20 | P2 | 8 | case-drag-cards.tsx | Cases sem relato; arrastar é decorativo | Situação + frase do cliente; layout simples |
| F21 | P2 | 2 | HomePage.tsx:259, home-content.ts:210 | Foto genérica e alt errado no case Alan Franco | Foto própria e alt fiel |
| F22 | P2 | a11y | cases, final, modalidades | Alvos de 7-23px; textos de 11px | Alvos 44px; microtexto 12-13px |
| F23 | P3 | design | home-content.ts:208-211 | Seta escrita como texto | Ícone; "para" pra leitor de tela |
| F24 | P2 | 3 | HomePage.tsx:43-141 | Carrossel infinito sem reduced-motion nem pausa | Fila estática em reduced-motion + pausa |
| F25 | P2 | a11y | analysis-modal.tsx:44-52 | Modal não gerencia foco | Foco inicial, trap, devolver foco |
| F26 | P2 | 1 | whatsapp-float.tsx:113-125 | Balão da Maya cobre conteúdo e compete com o CTA | Só no fim ou após inatividade |
| F27 | P2 | 5/9 | diagnostic-flow.tsx:1387-1416 | Erro longe do campo, só o primeiro | Mensagem por campo, foco no primeiro |
| F28 | P3 | 2 | HomePage.tsx:229 | Bandeira do Brasil ao lado de "outro país?" | Tirar BR do ciclo |
| F29 | P3 | 2 | autocomplete | Porto Rico sem bandeira | Completar mapa ou ícone neutro |
| F30 | P3 | 2 | home-content.ts:187 | "até o próximo encontro" vago | "até o reencontro no destino" |
| F31 | P3 | — | diagnostic-flow.tsx:1069-1088 | Texto de dev no ramo sent | Remover |
| F32 | P2 | emoção | home-content.ts:249-256 | FAQ evasivo nos medos do porão e tarde | Dizer o que a equipe faz; subir 2-3 perguntas |
| F33 | P3 | 8 | rodapé | Créditos de criação | Mover pra /sobre |
| F34 | P3 | 8 | country-accordion.tsx:15-21 | 8 destinos; FR/DE/NL definidos e ocultos | 4 principais + campo "outro país" |
| F35 | P2 | 8 | HomePage.tsx:236-243 | Modalidades antes da rota, ~40 palavras por card | Depois dos destinos, uma linha por card |
| F36 | P3 | 2 | títulos de seção | Títulos genéricos | Objeto concreto |
| D1 | P2 | a11y | menu (1280) e "PT" (390) | Contraste 3,3:1 e 3,0:1 branco sobre turquesa | Escurecer o fundo ou o texto |
