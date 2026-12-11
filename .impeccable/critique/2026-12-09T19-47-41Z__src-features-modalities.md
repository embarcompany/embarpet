---
target: páginas de modalidade (src/features/modalities)
p3_count: 6
url: "http://localhost:5173/modalidades/compartimento-de-cargas/"
pr: 
title: "Compartimento de Cargas para Pets | Embarpet"
total_score: 23
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 5
p2_count: 12
heuristics: [{"n":1,"score":3},{"n":2,"score":2},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":2}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\modalities"
timestamp: 2026-12-09T19-47-41Z
slug: src-features-modalities
---
⚠️ DEGRADED: single-context (subagente delegado; navegador limitado a uma aba por falta de memória, então A e B rodaram em sequência no mesmo contexto)

Páginas vistas: /modalidades/compartimento-de-cargas/ (modelo), /modalidades/bagagem-acompanhada/, /modalidades/suporte-emocional/, em 1440px e 375px. Cabine compartilha o mesmo componente. Nota dada antes das correções desta rodada.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Linha do tempo mudava de estado com o scroll sem informar nada (F4) |
| 2 | Match System / Real World | 2 | Duas listas 01 a 04 seguidas; título de cargas promete "equipe ao lado" no porão; texto "avaliamos ... na mesma área pressurizada" sem sentido (F4, F5, F6) |
| 3 | User Control and Freedom | 3 | FAQ e âncoras funcionam; nada prende |
| 4 | Consistency and Standards | 2 | Destaque em Turquesa Profundo (2,97:1), destaques sumidos em 3 títulos, gradientes e sombras proibidos, botão recriado no CSS (F1, F2, F3, F9) |
| 5 | Error Prevention | 3 | Textos condicionados e sem promessa; exceção era F5 |
| 6 | Recognition Rather Than Recall | 3 | Caixa "Ainda com dúvidas?" antes das perguntas no celular (F10) |
| 7 | Flexibility and Efficiency | n/a | Página de persuasão; já há análise, chat e WhatsApp |
| 8 | Aesthetic and Minimalist Design | 2 | 13 a 14 seções, dois blocos de "quando faz sentido" na bagagem, cards que sobem no hover sem serem clicáveis (F3, F13, F14) |
| 9 | Error Recovery | 3 | Sem erro próprio na página; modal compartilhado |
| 10 | Help and Documentation | 2 | Regra de peso da cabine e restrição de braquicefálicos sem fonte nem data (F16) |
| **Total** | | **23/36** | **Acceptable (64%)** |

## Design Specificity Verdict

**Avaliação do designer:** o topo é da Embarpet (foto de operação real, título com a dúvida do tutor, um botão de análise). Do meio para baixo a página é o mesmo modelo das páginas de destino: 5 das 13 seções vêm de destinos (autoridade, risco, comparação, Google, mosaico) mais PetLuxo e WhatsApp. O que é só da modalidade (entenda, tranquilidade, processo, decisão, FAQ) era genérico: cards de ícone + título + texto, linha do tempo numerada com barra que enche no scroll, brilho radial atrás de foto recortada.

**Varredura automática:** fonte 26 avisos de token (tamanhos de 11 a 13px e cores fora do DESIGN.md). URL cargas 390px: 25; 1440px: 24. Reais e da pasta: destaque do herói 2,97:1, selos de 11px, número decorativo do passo 1,1:1 (decorativo, aria-hidden), viúvas em parágrafos. Da parte compartilhada: selo do bloco de risco branco no branco (1,0:1), selo do PetLuxo 1,7:1, carrossel infinito de avaliações, faixa lateral nos cards de risco. Falsos positivos: fonte única (marca), selo acima do h1 (padrão do DESIGN.md).

**Overlay:** não injetado (rodada delegada, uma aba só).

## Overall Impression

Topo bom e honesto. O problema maior era de coerência com o próprio sistema: cor de destaque reprovada, gradiente e sombra que o DESIGN.md proíbe, e uma "linha do tempo" 01 a 04 que não é sequência, logo antes do processo real 01 a 04. Maior oportunidade: encurtar a página e deixar a modalidade responder à dúvida dela antes do bloco de medo compartilhado.

## What's Working

1. Herói com foto de operação, título na dúvida real ("Seu pet não cabe na cabine?") e um botão de análise só.
2. Texto honesto: suporte emocional diz que não promete aprovação; braquicefálicos "passa por avaliação".
3. FAQ com dados estruturados e acordeão acessível por teclado.

## Priority Issues

- **[F1 · P1] Destaque do título em Turquesa Profundo.** 2,97:1 no gradiente do topo; DESIGN.md manda Turquesa de Texto. **Fix:** todo `em` de título com `--ep-turq-text`. **Command:** /impeccable polish
- **[F3 · P1] Gradientes, brilho e sombras proibidos.** Fundo do mapa de decisão em gradiente, brilho radial atrás da foto, barra e card da linha do tempo em gradiente, sombras e "sobe no hover" em cards não clicáveis. **Fix:** superfícies planas, borda Linha, sem movimento em card parado. **Command:** /impeccable quieter
- **[F4 · P1] Linha do tempo numerada que não é sequência.** "O que muda com uma boa análise" mostrava 01 a 04 em zigue-zague com barra que enchia no scroll (sem respeitar movimento reduzido), logo antes do processo 01 a 04. **Fix:** lista de 4 garantias em grade 2x2, sem número e sem scroll. **Command:** /impeccable distill
- **[F5 · P1] Título de cargas prometia "nossa equipe ao lado" no porão.** Promessa que a empresa não controla (Princípio 4). **Fix:** "Rota, raça e data são conferidas antes da reserva", nos 4 idiomas. **Command:** /impeccable clarify
- **[F2 · P2] Destaque sumido em 3 títulos.** Entenda, tranquilidade e decisão juntavam o destaque como texto comum; regra pede a parte final em Turquesa de Texto. **Fix:** envolver em `em`. **Command:** /impeccable typeset

## Persona Red Flags

**Família com data de mudança (PRODUCT.md):** precisa de 6 a 8 telas no celular até ver o processo; o bloco de medo vermelho vem antes da explicação da modalidade.

**Tutor com medo do porão:** o título prometia a equipe ao lado do pet no avião (F5); o texto de tranquilidade dizia que a avaliação acontece "na mesma área pressurizada" (F6).

**Jordan (primeira vez):** duas listas 01 a 04 seguidas sem dizer qual é o passo a passo (F4); "IATA" e "braquicefálicas" aparecem sem explicação na lista de garantias.

**Casey (celular):** caixa "Ainda com dúvidas?" aparece antes das perguntas (F10); página com 14.500px.

**Riley (testador):** leitor de tela lia as respostas fechadas do FAQ (F11); selo "Quando ela pode fazer sentido" repetia o título e, em suporte emocional, contradizia "O que precisa ser confirmado" (F7).

## Minor Observations

- Botão "Entender modalidade" recriado no CSS da seção (F9).
- Herói fixo em 100vh mais o cabeçalho: a parte de baixo ficava escondida e o conteúdo podia ser cortado em notebook baixo (F8).
- Título da seção de decisão em #262626, fora da paleta (F12).
- Selos em 11px; a regra é 12px (F15).
- Fotos recortadas em fundo branco na seção "Entenda" parecem banco de imagem (F17).

## Questions to Consider

- A página de modalidade precisa de todas as 5 seções emprestadas de destinos?
- E se a bagagem tivesse um único bloco de "quando faz sentido" em vez de dois?
- Qual foto real da operação contaria cada modalidade melhor que o recorte em fundo branco?

## Since Last Run

Primeira revisão desta pasta.

## All Findings

| ID | P | H | Where | What | Fix | Status |
|---|---|---|---|---|---|---|
| F1 | P1 | 4 | herói e títulos (modalities.css) | Destaque em Turquesa Profundo, 2,97:1 | `--ep-turq-text` | corrigido |
| F2 | P2 | 4 | Entenda, tranquilidade, decisão | Destaque do título não marcado | `em` no destaque | corrigido |
| F3 | P1 | 4, 8 | mapa de decisão, foto recortada, linha do tempo, cards | Gradiente, brilho, sombra, hover que sobe | Plano, borda Linha | corrigido |
| F4 | P1 | 1, 2 | seção tranquilidade | Linha do tempo 01 a 04 falsa, barra no scroll sem movimento reduzido | Grade 2x2 sem número | corrigido |
| F5 | P1 | 2, 5 | título tranquilidade (cargas, 4 idiomas) | "nossa equipe ao lado" no porão | Título sem promessa | corrigido |
| F6 | P2 | 2 | texto tranquilidade (cargas e bagagem, 4 idiomas) | "avaliamos ... na mesma área pressurizada" | Duas frases claras | corrigido |
| F7 | P2 | 4 | selo da decisão (4 idiomas) | Repetia o título; contradizia em suporte emocional | "Antes de escolher" | corrigido |
| F8 | P2 | 8 | herói | 100vh mais cabeçalho, conteúdo podia cortar | min-height 100svh menos cabeçalho | corrigido |
| F9 | P2 | 4 | botão "Entender modalidade" | Botão recriado no CSS | Classes do sistema (interface ghost) | corrigido |
| F10 | P2 | 6 | FAQ no celular | Caixa de ajuda antes das perguntas | Ordem: título, perguntas, ajuda | corrigido |
| F11 | P2 | 4 | FAQ | Respostas fechadas lidas pelo leitor de tela; região sem rótulo | inert + aria-hidden + aria-labelledby | corrigido |
| F12 | P3 | 4 | título da decisão | Cor #262626 fora da paleta | Cor padrão do título | corrigido |
| F13 | P2 | 8 | passos, decisão, mapa | Cards sobem no hover sem ser clicáveis | Sem hover | corrigido |
| F14 | P2 | 8 | bagagem | Dois blocos seguidos de "quando faz sentido" (decisão + mapa) e cards em escada | Juntar em um bloco | aberto |
| F15 | P3 | 4 | selos | 11px e peso 700 | 12px, 600 | corrigido |
| F16 | P1 | 10 | conteúdo cabine e braquicefálicos | Regra de peso "8 a 10 kg" e restrições de companhia sem fonte e data | Fonte oficial e data de revisão | depende da empresa |
| F17 | P2 | 8 | seção Entenda (4 fotos recortadas) e fotos do herói | Recorte em fundo branco parece banco de imagem; confirmar se as fotos são reais | Fotos reais da operação | depende da empresa |
| F18 | P2 | 8 | página inteira | 13 a 14 seções, 5 vindas de destinos, 7 botões de análise | Cortar seções emprestadas | aberto (estrutura) |
| F19 | P2 | 4 | RiskSection (compartilhada) | Selo branco no branco 1,0:1, faixa lateral, vermelho fora da marca | Na pasta de destinos | compartilhado |
| F20 | P3 | 4 | PetLuxoSection (compartilhada) | Selo 1,7:1 sobre o fundo escuro | Na seção PetLuxo | compartilhado |
| F21 | P3 | 8 | GoogleReviewsSection (compartilhada) | Carrossel infinito | Pausar ou respeitar movimento reduzido | compartilhado |
| F22 | P3 | 4 | botão "Falar com a equipe" | Abre a Maya, texto diz "equipe" | Alinhar nome no site inteiro | aberto |
| F23 | P3 | 8 | número decorativo do passo | 60px a 12% (1,1:1), ruído | Tirar ou reduzir | aberto |
