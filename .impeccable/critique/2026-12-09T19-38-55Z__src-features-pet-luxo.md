---
target: página PetLuxo (src/features/pet-luxo)
p3_count: 5
url: "http://localhost:5173/pet-luxo/"
pr: 
title: "PetLuxo | Acompanhamento Dedicado para a Viagem do seu Pet | Embarpet"
total_score: 23
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 6
p2_count: 9
heuristics: [{"n":1,"score":3},{"n":2,"score":2},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":3}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\pet-luxo"
timestamp: 2026-12-09T19-38-55Z
slug: src-features-pet-luxo
---
⚠️ DEGRADED: single-context (subagente delegado, limite de uma aba de navegador e pouca memória na máquina; A feita antes de ler o detector)

Página vista: /pet-luxo/ em 1440x900 e 375x812. Detector: fonte (src/features/pet-luxo) e URL em 390x844 e 1440x900. Nota dada antes das correções desta rodada.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Botão do herói abaixo da dobra no desktop (F1) |
| 2 | Match System / Real World | 2 | Texto promete escopo não confirmado; cases parecem PetLuxo (F2, F3) |
| 3 | User Control and Freedom | 3 | Vídeo em loop sem pausa (F9) |
| 4 | Consistency and Standards | 2 | Gradientes, brilho e sombra fora do DESIGN.md; cabeçalho turquesa e bloco final claro quebram a submarca (F5, S1, S2) |
| 5 | Error Prevention | 2 | Promessas de presença física "em cada marco" e "conexões" (F2) |
| 6 | Recognition Rather Than Recall | 3 | Elegibilidade repete o título no item 2 (F4) |
| 7 | Flexibility and Efficiency | n/a | Página de persuasão |
| 8 | Aesthetic and Minimalist Design | 2 | Legendas dos cases invisíveis; títulos colados no texto; tudo em card igual (F3, F7, R1) |
| 9 | Error Recovery | 3 | Análise com voltar; FAQ cobre preço e rota |
| 10 | Help and Documentation | 3 | FAQ honesto sobre preço e disponibilidade; falta critério de "porte pequeno" (C1) |
| **Total** | | **23/36** | **Acceptable (64%)** |

## Design Specificity Verdict

**Avaliação do designer:** a submarca preto e dourado é própria e o vídeo real de consultoras no aeroporto é a melhor prova da página. O resto é estrutura de modelo: dor, 3 passos 01/02/03, elegibilidade, 3 números, 3 fotos, FAQ, todos em cards iguais com borda dourada. A página vende "presença" mas não mostra um caso PetLuxo de verdade (depende da empresa).

**Varredura automática:** fonte 42 avisos (31 cores fora do DESIGN.md: #fff9ec, #e7c16d, #d7c5a5; 11 tamanhos de fonte). URL 390px: 8 (7 texto de 11px, fonte única); 1440px: 10 (+ selo acima do h1, ponto pulsando do balão do WhatsApp). Falsos positivos: fonte única (marca), selo acima do h1 (padrão do sistema). Não visto pelo detector: legendas dos cases escondidas sob o degradê; botão do herói fora da dobra.

**Overlay:** não injetado (uma aba só, pouca memória).

## Overall Impression

A submarca convence no primeiro olhar, mas o texto prometia o que a empresa ainda não confirmou (presença física em cada marco, conexões) e a seção de cases sugeria que aquelas famílias usaram o PetLuxo. Maior oportunidade: um caso PetLuxo real, com foto e o que o consultor fez.

## What's Working

1. Vídeo real de consultoras no aeroporto no herói.
2. FAQ honesto: preço, rota e porte sempre "depende da análise", sem promessa absoluta.
3. Submarca coerente (Noite e Dourado PetLuxo) dentro da Cerca Dourada.

## Priority Issues

- **[F1 · P1] Botão do herói abaixo da dobra no desktop.** Herói de 1249px em 1440x900 (vídeo vertical esticando a coluna); botão em y=871 a 925. **Fix:** altura do vídeo limitada à tela, menos respiro no herói. **Command:** /impeccable layout
- **[F2 · P1] Escopo não confirmado prometido.** "presença física em cada marco da jornada", "coleta, check-in e conexões", "presente fisicamente nos marcos da viagem". **Fix:** "nos marcos combinados na análise, como a coleta e o check-in"; sem "conexões". **Command:** /impeccable clarify
- **[F3 · P1] Cases parecem PetLuxo e legendas invisíveis.** Título "Presença real, do início ao encontro" e legendas "Acompanhamento real" sobre fotos de clientes gerais; a legenda ficava sob o degradê. **Fix:** "Famílias que já confiaram a viagem do pet à Embarpet", legenda com o nome do cliente, acima do degradê. **Command:** /impeccable clarify
- **[F4 · P1] Elegibilidade negativa e repetida; delegação não vendida.** "Uma oferta condicionada, não universal"; item 2 repetia o público. **Fix:** "Feito para famílias que não podem ir no mesmo voo"; itens viram critérios (porte, rota e companhia, agenda de consultores); herói abre com "Você não precisa correr atrás de documento, reserva nem aeroporto." **Command:** /impeccable clarify
- **[F5 · P1] Gradientes, brilhos e sombra contra o DESIGN.md.** Fundo em degradê, brilhos radiais no herói, degradê sobre o vídeo e na seção de dor, sombra interna no botão. **Fix:** fundo plano Noite PetLuxo, sem brilho, sem sombra. **Command:** /impeccable quieter

## Persona Red Flags

**Família que não pode ir no mesmo voo (PRODUCT.md):** o título que fala dela estava na 4ª seção, em tom de restrição (F4); não vê um caso PetLuxo real (C1).

**Tutor com medo de errar documento:** "a maior ansiedade não é documental" sem dizer quem cuida do documento (F4, corrigido no herói).

**Jordan (primeira vez):** "porte pequeno" sem medida (C1); "marcos" sem exemplo até o passo 2.

**Casey (celular):** balão da Maya cobre o rodapé da tela (S3); pergunta do FAQ com 24px de área de toque (F8).

## Minor Observations

- Ícone de alerta nos medos da seção de dor deixa o tom ansioso.
- Hover que desloca cards não clicáveis.
- Rótulo do menu "Por que delegar com um consultor" longo.
- Textos `final` em pet-luxo-content não são mais usados (PreFooterCta compartilhado).

## Questions to Consider

- Qual foi o último PetLuxo de verdade, e por que ele não está na página?
- O que exatamente o consultor faz que a operação padrão não faz? Dá para mostrar isso numa linha do tempo da viagem?
- O bloco final claro e turquesa, depois de uma página preta, é a passagem de volta para a marca mãe ou uma quebra?

## Corrigido nesta rodada

- F1: vídeo com altura limitada (420 a 620px) e herói mais curto; botão em y=666 no desktop e 528 no celular.
- F2: hero, passo 2 e FAQ 1 sem "presença física em cada marco" nem "conexões", nos 4 idiomas.
- F3: seção "Clientes Embarpet / Famílias que já confiaram a viagem do pet à Embarpet", legenda com o nome, visível, 15px, nos 4 idiomas.
- F4: título novo, critérios no lugar da repetição, ícones lucide (pata, rota, calendário), delegação no herói, nos 4 idiomas.
- F5: fundo plano, brilhos, degradê do vídeo e sombra do botão removidos; degradê dos cases mantido (dá leitura à legenda).
- F6, F7, F8, F9, F10: textos mínimo 12px (selos) e 14 a 15px (corpo); espaço entre selo, título e texto; FAQ com 44px de toque e foco visível; vídeo parado com redução de movimento; sem hover que desloca.
- Detector depois: 390px de 8 para 1 item (fonte única, falso positivo).

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 8/1 | pet-luxo.css hero | Botão do herói fora da dobra em 1440x900 | Corrigido |
| F2 | P1 | 2/5 | pet-luxo-content hero, passo 2, FAQ 1 | Presença física "em cada marco" e "conexões" sem confirmação | Corrigido |
| F3 | P1 | 2/8 | casesSection, figcaption | Cases sugerem PetLuxo; legendas invisíveis | Corrigido |
| F4 | P1 | 2/6 | eligibility, hero | Título negativo, item repetido, delegação não vendida | Corrigido |
| F5 | P1 | 4 | pet-luxo.css | Gradientes, brilhos, sombra | Corrigido |
| F6 | P2 | a11y | pet-luxo.css | Textos de 11 a 13px | Corrigido |
| F7 | P2 | 8 | cabeçalhos de seção | Título colado no texto | Corrigido |
| F8 | P2 | a11y | FAQ summary | Toque de 24px, sem foco | Corrigido |
| F9 | P2 | 3 | vídeo do herói | Loop sem pausa, ignora redução de movimento | Parcial: para com redução de movimento; falta botão de pausa |
| F10 | P3 | 4 | dor | Hover desloca card não clicável | Corrigido |
| R1 | P2 | 8 | página toda | Tudo em card igual com borda dourada; 01/02/03 | Próxima rodada (layout) |
| R2 | P2 | 4 | pet-luxo.css | 3 cores fora do DESIGN.md (#fff9ec, #e7c16d, #d7c5a5) | Documentar no DESIGN.md ou trocar pelos tokens |
| R3 | P3 | 2 | dor | Ícone de alerta nos medos | Ícone neutro |
| R4 | P3 | 2 | authority | Título genérico "Decisões mais seguras..." | Reescrever |
| R5 | P3 | 6 | pageNavigation | Rótulo longo no menu | Encurtar |
| S1 | P2 | 4 | components/ui/navigation | Cabeçalho turquesa sólido sobre a submarca preta | Fora desta pasta |
| S2 | P2 | 4 | components/ui/pre-footer-cta | Bloco final claro e turquesa, texto genérico, sem PetLuxo | Fora desta pasta |
| S3 | P2 | 3 | whatsapp-float / chat | Balão da Maya cobre conteúdo no celular; ponto pulsando | Fora desta pasta |
| C1 | P1 | 2/10 | conteúdo | Escopo do PetLuxo, case PetLuxo real, critério de porte | Depende da empresa |
| C2 | P2 | 2 | hero | Confirmar que no PetLuxo a família não vai ao aeroporto | Depende da empresa |
