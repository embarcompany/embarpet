---
target: páginas de destino (src/features/destinations)
p3_count: 7
url: "http://localhost:5173/destinos/portugal/"
pr: 2
title: "Transporte Internacional de Pets para Portugal | Embarpet"
total_score: 22
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 7
p2_count: 10
heuristics: [{"n":1,"score":3},{"n":2,"score":2},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":2},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":2}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\destinations"
timestamp: 2026-12-09T18-50-51Z
slug: src-features-destinations
---
Method: dual-agent (A: design review · B: detector + browser)

Páginas vistas: /destinos/portugal/ (modelo), /destinos/argentina/, /destinos/estados-unidos/, em 1440px e 375px. Nota dada antes das correções desta rodada.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Prazo do herói não casava com o da análise; blocos vazios até o scroll (F2, F18) |
| 2 | Match System / Real World | 2 | Fotos de cidade erradas; FAQ chama espera de sorologia de "quarentena" (F1, F3, F12) |
| 3 | User Control and Freedom | 3 | Balão da Maya cobre conteúdo no celular (F9) |
| 4 | Consistency and Standards | 2 | Gradiente/sombra fora do DESIGN.md; selo invisível; chips não são pílula (F2, F4, F6, F15, F16) |
| 5 | Error Prevention | 2 | Família com menos de 30 dias sem opção; promessas sem confirmação (F2, F3, F11) |
| 6 | Recognition Rather Than Recall | 3 | Fatos de Portugal escondidos no FAQ (F3, F10) |
| 7 | Flexibility and Efficiency | n/a | Página de persuasão; já há formulário, chat e WhatsApp |
| 8 | Aesthetic and Minimalist Design | 2 | Bloco de medo vermelho é o pico visual; 10 botões iguais; 15 seções (F4, F5, F8, F10) |
| 9 | Error Recovery | 3 | Modal com etapas e voltar; validação não testada (F2) |
| 10 | Help and Documentation | 2 | Sem fonte nem data de revisão nas regras do país (F3, F10) |
| **Total** | | **22/36** | **Acceptable (61%)** |

## Design Specificity Verdict

**Avaliação do designer:** metade autoral. O planejador do herói (rota já preenchida com bandeiras, troca para importação, uma decisão de prazo) e as fotos reais de operação são da Embarpet. Da 4ª seção em diante a página vira modelo genérico de conversão: cards com gradiente e telas falsas, cards vermelhos com X, tabela "sozinho x com a Embarpet", carrossel de depoimentos, passos 01/02/03, brilhos radiais. Cerca de 11 das 15 seções são iguais em Portugal, Argentina e EUA; o que muda é herói, serviços, passo 3, 3 cards de região (13ª seção) e 3 FAQs.

**Varredura automática:** fonte (destinations) 184 itens: 1 side-tab (destinations.css:31, faixa interna no card de risco), 183 avisos de token fora do DESIGN.md (82 cor, 81 tamanho de fonte, 20 raio), concentrados no vermelho do bloco de risco e em tamanhos de 11px. URL Portugal 390px: 16 (4 baixo contraste, 6 viúvas, texto justificado, texto de 11px, fonte única, marquee, 2 side-tab); 1440px: 18 (+ h1 grande, chip acima do h1). Falsos positivos: fonte única (escolha da marca), side-tab no conector de passos, chip acima do h1 (é prova social). Real e não visto pelo designer: selo do risco branco no branco (1,0:1), "em" do bloco final 2,6:1, 11 botões do FAQ e alvos de toque pequenos no cabeçalho e planejador.

**Overlay:** injetado na aba [Human] (Portugal: 17 padrões; EUA: 16).

## Overall Impression

O topo convence e o planejador é o melhor momento. O problema maior era de confiança: 11 das 21 fotos de cidade mostravam outro lugar (Lisboa era Sevilha, Montevidéu era um buldogue em fundo verde, Punta del Este era Moscou, Assunção era um salão de beleza). A maior oportunidade: trazer o conteúdo do país para cima e trocar o pico de medo pelo reencontro real.

## What's Working

1. Planejador do herói com rota pronta e estado que segue para a análise (abre direto na etapa do pet).
2. Fotos reais onde a prova importa: grade de autoridade, mosaico de embarques, modalidades.
3. Disciplina de texto: sem travessão, ícones lucide, promessa exata de WhatsApp ("em até 2 horas, em horário comercial").

## Priority Issues

- **[F1 · P1] Fotos de cidade erradas e alt falso.** 11 de 21 imagens em `public/destinos/` não mostram o lugar do card; 4 alts descreviam outra cena. Quem vai morar em Lisboa percebe e perde confiança. **Fix:** tirar as fotos erradas (card mostra o nome sobre a cor da marca), corrigir alts, depois repor com fotos conferidas. **Command:** /impeccable polish
- **[F2 · P1] Prazos do herói não incluem a família com pressa nem batem com a análise.** Herói: 1 a 3 / 3 a 6 / mais de 6 / não sei; análise: menos de 30 dias / 1 a 3 / 3 a 6 / 6+ ou sem data. **Fix:** mesmas 4 opções nos dois. **Command:** /impeccable clarify
- **[F4 · P1] Gradientes, brilhos e sombras proibidos pelo DESIGN.md.** Brilho atrás do planejador, do cão triste e do WhatsApp; cards de serviço em gradiente; sombras e levantar no hover. **Fix:** superfícies planas com borda Linha; hover só na borda. **Command:** /impeccable quieter
- **[F5 · P1] Bloco de risco vermelho é o pico visual.** Duas seções seguidas em vermelho (fora da marca; Perigo é só para formulário), X grandes, brilho vermelho. **Fix:** tom calmo da marca, ícone neutro, aviso da IA colado ao risco. **Command:** /impeccable quieter
- **[F3 · P1 · depende da empresa] Fatos de Portugal escondidos e contraditórios.** FAQ diz "quarentena de 90 dias após a coleta" e depois "Não" para quarentena; "CVI emitido pelo MAPA" sem explicação; sem fonte nem data; "4 a 5 meses" fechado no FAQ (seção 14). **Fix:** confirmar com a empresa, chamar de "período de espera" e criar um resumo do país logo após o herói. **Command:** /impeccable clarify

## Persona Red Flags

**Família com data de mudança (PRODUCT.md):** sem opção "menos de 30 dias" (F2); prazo de 4 a 5 meses escondido (F3); seções de medo sem plano por data; "em até 2 horas" só na seção 9.

**Tutor com medo de errar documento (PRODUCT.md):** quarentena contraditória (F3); regras sem fonte; carimbo "APROVADO" na foto do herói promete o que a empresa não pode (F7).

**Jordan (primeira vez):** CVI, MAPA, IATA, "deck inferior" sem explicação; 11 FAQs, só 3 de Portugal.

**Casey (celular):** balão da Maya cobre ~110px do rodapé da tela (F9); seis cards de serviço ocupam ~6 telas; textos de 11 a 12px (F14).

**Riley (testador):** foto de Lisboa era Sevilha, Córdoba era Buenos Aires (F1); telas falsas iguais em todos os países; leitor de tela ouve cada avaliação duas vezes (F13); selo do risco invisível (F6).

## Minor Observations

- Título repetido: selo "4,9 Nota no Google" e título "Nota 4,9 no Google".
- Nome da região aparece duas vezes no card (sobre a foto e no h3).
- PetLuxo no meio do funil com vídeo e saída.
- `.ep-us-doubt` redefinido 6 vezes no CSS; muitos `!important`.

## Questions to Consider

- Se trocar "Portugal" por "Espanha" e três fotos, alguém nota? Como seria uma página que só a Embarpet escreveria (ex.: linha do tempo a partir da data da mudança)?
- Por que o reencontro real no aeroporto aparece na 11ª seção, depois de duas de medo?
- A família com 30 dias, o lead mais urgente, se vê em algum lugar da página?

## Corrigido nesta rodada

- F1: 11 fotos erradas retiradas (card sem foto mostra ícone de local e o nome sobre a cor da marca); alts de Madrid, Barcelona, Milão e Encarnación corrigidos em pt, en, es e ja.
- F2: herói com "Em até 30 dias / 1 a 3 meses / 3 a 6 meses / 6+ meses ou sem data", valores iguais aos da análise.
- F4: brilhos radiais, gradientes dos cards de serviço e do conector, sombras e levantar no hover removidos.
- F5 e F6: bloco de risco em tom da marca (fundo suave, borda Linha, ícone de alerta neutro), selo visível, aviso da IA colado ao risco e sem vermelho.
- Extras: texto justificado removido no celular; números 01/02/03 ocultos para leitor de tela; área de toque de 44px nos botões de editar e inverter rota.
- Detector depois: Portugal 390px de 16 para 14 itens (restam viúvas, números decorativos, "em" do bloco final, texto de 11px no PetLuxo, fonte única, marquee).

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 2/4 | destination-content.ts, public/destinos | 11 de 21 fotos de cidade erradas, 4 alts falsos | Corrigido: fotos retiradas, alts corrigidos. Falta repor fotos conferidas |
| F2 | P1 | 5/4/1 | HeroPlannerSection, destination-ui | Prazos sem "menos de 30 dias" e diferentes da análise | Corrigido: mesmas 4 opções. Falta: modal reinicia na etapa 1 sem prazo (components/ui) |
| F3 | P1 | 2/10/6 | destination-content.ts portugal.faq | "Quarentena" contraditória, MAPA sem explicação, sem fonte/data, prazo escondido | Depende da empresa |
| F4 | P1 | 8/4 | destinations.css | Brilhos, gradientes e sombras contra o DESIGN.md | Corrigido |
| F5 | P1 | 8 | RiskSection, AiWarningSection | Bloco vermelho de medo é o pico visual | Corrigido (visual); título repetido no 1º card fica (texto já decidido) |
| F7 | P1 | marca | hero, WhatsApp, risco (imagens) | Imagens que parecem montadas; carimbo "APROVADO" no passaporte do herói | Depende da empresa (fotos reais) |
| F9 | P1 | 3 | whatsapp-float / chat global | Balão da Maya cobre ~110px no celular e o lápis do planejador | Fora desta pasta: componente global |
| F6 | P2 | 4 | destinations.css .ep-us-doubt kicker | Selo branco no branco | Corrigido |
| F8 | P2 | 8 | todas as seções | 10 botões de análise iguais + cabeçalho | Deixar no herói, método, prova, FAQ e bloco final |
| F10 | P2 | 8/6/10 | DestinationUnitedStatesPage | 15 seções; conteúdo do país na 13ª | Reordenar; cortar comparação ou suporte |
| F11 | P2 | 5/2 | destination-content.ts | Promessas sem confirmação ("entrada autorizada", "entrega na porta", "30 a 45 dias", "mais prática e econômica") | Depende da empresa |
| F12 | P2 | 2 | destination-content.ts, destination-ui | Texto genérico e repetido ("documentação" 2x, "Nota 4,9" 2x, nome da região 2x) | Reescrever |
| F13 | P2 | a11y | GoogleReviewsSection | Avaliações lidas 2x; faixa sem pausa no toque; sem link do Google | Ocultar duplicadas, botão pausar, link (link depende da empresa) |
| F14 | P2 | tipografia | destinations.css, hero | Textos de 11 a 12px; h1 em 5 a 6 linhas | Mínimo 14px corpo, 13px meta; encurtar h1 |
| F17 | P2 | 2/4 | analysis modal etapa 2 | Ícone de coelho com rótulo "Hamster"; 5 opções | Depende da empresa (lista de espécies) |
| B1 | P2 | a11y | pre-footer-cta (components/ui) | "em" do título 2,6:1 sobre o fundo | Escurecer para Turquesa de Texto |
| B2 | P2 | a11y | cabeçalho, rodapé | Alvos de toque menores que 44px (menu 28x34, CTA 34px de altura, links do rodapé) | Fora desta pasta |
| F15 | P3 | 4 | .ep-us-choice-row | Chips com raio 9px, card com 24px | Pílula e raio lg |
| F16 | P3 | 4 | WhatsappSupportSection | "Falar com a equipe" usa o turquesa da análise | Botão secundário ou WhatsApp |
| F18 | P3 | 1 | seções com revelação | Blocos vazios até o scroll | Conteúdo visível por padrão |
| F19 | P3 | manutenção | destinations.css | Regras repetidas e !important | Consolidar por seção |
| F20 | P3 | 2 | ModalitiesSection | "Suporte emocional" sem nota de rota | Depende da empresa |
| F21 | P3 | 8 | PetLuxoSection | Desvio no meio do funil | Mover para depois do FAQ |
| B3 | P3 | a11y | FaqSection inline CTA | Detector viu os 11 botões do FAQ sem nome acessível | Conferir rótulo |
