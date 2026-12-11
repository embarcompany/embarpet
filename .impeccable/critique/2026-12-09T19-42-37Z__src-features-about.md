---
target: página Sobre (src/features/about)
p3_count: 3
url: "http://localhost:5173/sobre/"
pr: 
title: "Quem Somos | Embarpet: especialistas em transporte internacional de pets"
total_score: 23
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 4
p2_count: 11
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":2},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":2}]
target_identity: "file:C:\\Users\\ResgatePC\\Desktop\\EMBARPET\\embarpet\\src\\features\\about"
timestamp: 2026-12-09T19-42-37Z
slug: src-features-about
---
⚠️ DEGRADED: single-context (subagente delegado; limite de uma aba do navegador e pouca memória na máquina)

Página vista: /sobre/ em 1440px e 375px (DOM + detector headless; o painel do navegador estava oculto, sem captura de tela). Nota dada antes das correções desta rodada.

## Design Health Score

| # | Heuristic | Score | Key Issue |
|---|---|---|---|
| 1 | Visibility of System Status | 3 | Linha do tempo mostra progresso; galeria sem estado de pausa (F2) |
| 2 | Match System / Real World | 3 | "GRU", "MAPA", "fiscalização", "adequação biométrica" sem explicação (F10) |
| 3 | User Control and Freedom | 2 | Galeria em movimento infinito, sem pausa e ignorando movimento reduzido (F2) |
| 4 | Consistency and Standards | 2 | Gradientes, levantar no hover, raios fora da escala, destaque do título não aparece, Turquesa Profundo em texto (F3, F4, F5) |
| 5 | Error Prevention | 3 | Promessas operacionais sem confirmação (F9) |
| 6 | Recognition Rather Than Recall | 3 | Endereço da base só dentro do mapa do Google (F8) |
| 7 | Flexibility and Efficiency | n/a | Página de persuasão; análise, WhatsApp e cabeçalho já dão atalhos |
| 8 | Aesthetic and Minimalist Design | 2 | Quatro blocos coloridos seguidos; Missão/Visão/Valores genérico; textos de 11px (F1, F6, F7, F11) |
| 9 | Error Recovery | 3 | Modal de análise com voltar; nada a recuperar na página |
| 10 | Help and Documentation | 2 | Sem endereço em texto, sem fonte das credenciais (F8, F9) |
| **Total** | | **23/36** | **Acceptable (64%)** |

## Design Specificity Verdict

**Avaliação do designer:** metade autoral. As fotos reais (fundadoras, sede, galeria de embarques, casos com nome e Instagram) e o mapa da base em Guarulhos são só da Embarpet. O resto é molde de "Quem Somos": herói centralizado sem foto, blocos 50/50 foto e texto, quatro cards Propósito/Missão/Visão/Valores e linha do tempo de 7 passos. Trocando o nome, a página serve para qualquer agência de viagem. A visão "Ser a maior autoridade global" soa como promessa sem prova.

**Varredura automática:** fonte (src/features/about) 21 itens, todos tokens fora do DESIGN.md (16 tamanho de fonte, 3 cor, 2 raio). URL 390px: 18 (10 baixo contraste, 3 gradiente ciano, 2 viúvas, 2 texto de 11px, fonte única). URL 1440px: 29 (14 baixo contraste, 5 viúvas, 5 texto de 11px, 3 gradiente ciano, título desequilibrado, fonte única). Contraste mais grave: lima sobre turquesa 1,8:1 e branco sobre turquesa 2,4 a 3,3:1 nos blocos "A fundação" e "Base operacional"; destaque do h1 2,9:1. O detector confirmou o que o designer viu e achou a mais o Turquesa Profundo em texto pequeno da linha do tempo. Falso positivo: fonte única (Montserrat é a marca).

**Overlay:** não injetado (rodada delegada, sem aba [Human]).

## Overall Impression

As fotos reais seguram a confiança, mas os dois blocos de história e base estavam ilegíveis (texto branco e lima sobre turquesa claro em gradiente) e a galeria não parava nunca. A maior oportunidade: trocar o bloco genérico de Missão/Visão/Valores por algo que só a Embarpet tem (o endereço da base, a equipe de solo, o que acontece no dia do embarque).

## What's Working

1. Fotos reais com papel narrativo: fundadoras, sede, galeria de embarques com destino, casos com nome.
2. Linha do tempo de 7 passos acompanha a rolagem e mostra onde a pessoa está.
3. Textos já seguros: provas confirmadas (2.000 embarques, IATA, IPATA, base em Guarulhos), sem travessão, botões "Quero minha análise grátis".

## Priority Issues

- **[F1 · P1] Texto ilegível nos blocos turquesa.** Branco e lima sobre gradiente turquesa claro: 1,8 a 3,3:1. **Fix:** fundo sólido Petróleo Suave; Pilares em Petróleo sólido. **Command:** /impeccable colorize
- **[F2 · P1] Galeria em movimento sem fim.** Sem botão de pausa e sem respeitar movimento reduzido (WCAG 2.2.2 e DESIGN.md). **Fix:** botão de pausa com ícone, pausa no mouse, parada com movimento reduzido. **Command:** /impeccable animate
- **[F3 · P1] Gradientes e levantar no hover proibidos pelo DESIGN.md.** Blocos, pilares, barra da linha do tempo, cards e botão contorno. **Fix:** superfícies sólidas, hover só na borda e fundo. **Command:** /impeccable quieter
- **[F4 · P1] Turquesa Profundo em texto.** Destaque do h1 2,9:1; "Etapa 0X" e subtítulo da linha do tempo 3,2:1. **Fix:** Turquesa de Texto. **Command:** /impeccable polish
- **[F7 · P2 · depende da empresa] Missão/Visão/Valores genérico.** Quatro cards iguais, visão "maior autoridade global" sem prova. **Fix:** cortar ou trocar por fatos da operação. **Command:** /impeccable distill

## Persona Red Flags

**Família com data de mudança (PRODUCT.md):** precisa saber onde fica a base e quem acompanha; endereço só dentro do mapa (F8); "conexões climatizadas", "notícias durante o trajeto" sem detalhe (F9).

**Tutor com medo de errar documento:** "suporte presencial no MAPA e na fiscalização" sem explicar o que é MAPA (F10).

**Jordan (primeira vez):** GRU, MAPA, IATA, IPATA, "adequação biométrica" sem explicação.

**Casey (celular):** página com ~9.000px (cerca de 11 telas); galeria só aparece no rodapé da 1ª tela; botões e textos dos casos com 24px de altura e 11px (componente compartilhado).

**Leitor de tela:** número da etapa lido duas vezes (círculo e "Etapa 01") (F15); título dos casos aparece duas vezes no DOM (componente compartilhado).

## Minor Observations

- Destaque dos títulos (parte final em cor) nunca aparecia: faltava a marcação (F5).
- Valores com 12px e selos com 11px (F6).
- Bloco `final` do conteúdo e CSS `.ep-about-final-manifesto-quote` sem uso; comentários e nome de arquivo ainda falam "2018" (não aparece na tela).
- "Orientamos veterinários... para padronizar laudos e atestados, para seguir" repete "para".
- Viúvas em 5 parágrafos no desktop.

## Questions to Consider

- Se a página trocar "Embarpet" por outra empresa, o que denuncia a troca além das fotos?
- O que a família quer ver primeiro no "Sobre": quem são as fundadoras ou onde o pet vai ficar no dia do embarque?
- Os quatro pilares ajudam alguém a decidir, ou estão ali porque toda página "Sobre" tem?

## Corrigido nesta rodada

- F1: blocos "A fundação" e "Base operacional" em Petróleo Suave sólido; Pilares em Petróleo sólido. Contraste agora acima de 4,5:1.
- F2: botão de pausa (ícone, 50px, rótulo em pt, en, es e ja), pausa com o mouse em cima, galeria parada quando o sistema pede movimento reduzido. Código morto de arrastar removido.
- F3: gradientes, levantar no hover e raios fora da escala removidos (raio lg 14px).
- F4: destaque do h1, "Etapa 0X" e subtítulo em Turquesa de Texto.
- F5: parte final dos 4 títulos h2 destacada (lima no escuro, Turquesa de Texto no claro).
- F6: selos e rótulos de 11 para 12px, valores de 12 para 14px, subtítulo 13px.
- F15: número da etapa e ícone escondidos do leitor de tela.
- Estilos inline dos Pilares passados para o CSS; transições desligadas com movimento reduzido.
- Detector depois: 390px de 18 para 4 itens; 1440px de 29 para 12. O que resta é de componente compartilhado (casos, cabeçalho), viúvas e fonte única.

## All Findings

| ID | P | H | Where | What | Fix |
|---|---|---|---|---|---|
| F1 | P1 | 8/a11y | about.css origin, authority, pillars | Branco e lima sobre turquesa em gradiente, 1,8 a 3,3:1 | Corrigido |
| F2 | P1 | 3/a11y | AboutPage EmbarkationMarquee | Galeria sem pausa e sem movimento reduzido | Corrigido |
| F3 | P1 | 4 | about.css | Gradientes, hover com levantar, raios 18/20px | Corrigido |
| F4 | P1 | 4/a11y | hero h1, timeline eyebrow/subtitle | Turquesa Profundo em texto (2,9 a 3,3:1) | Corrigido |
| F5 | P2 | 4 | AboutPage h2 | Destaque da parte final do título não renderizava | Corrigido |
| F6 | P2 | 8 | about.css | Textos de 11 e 12px | Corrigido na pasta; resta no componente de casos |
| F7 | P2 | 8 | Pilares | Missão/Visão/Valores genérico; "maior autoridade global" | Depende da empresa |
| F8 | P2 | 6/10 | Base operacional | Endereço só dentro do iframe do Google; sem link "abrir no mapa" | Depende da empresa (confirmar endereço público) |
| F9 | P2 | 5/10 | about-content | "suporte presencial no MAPA e na fiscalização", "conexões climatizadas", "notícias durante o trajeto", "acompanhamento presencial no aeroporto" | Depende da empresa |
| F10 | P2 | 2 | about-content | Siglas e jargão: GRU, MAPA, "adequação biométrica" | Reescrever nos 4 idiomas |
| F11 | P2 | 8 | página toda | ~9.000px no celular; herói sem foto, prova real só na galeria | Encurtar pilares; foto ou prova no herói |
| F15 | P2 | a11y | timeline | Número da etapa lido duas vezes | Corrigido |
| F12 | P3 | 2 | methodology passo 3 | "para ... para" repetido | Reescrever nos 4 idiomas |
| F13 | P3 | código | about-content `final`, about.css | Conteúdo e CSS sem uso; "2018" em comentários e nome de arquivo | Limpar |
| F14 | P3 | tipografia | parágrafos | Viúvas em 5 parágrafos | text-wrap: pretty |
| S1 | P2 | a11y | components/ui/case-drag-cards | Alvos de 24 a 27px, textos de 11px, h2 duplicado, #009dac 3,2:1 | Fora desta pasta |
| S2 | P2 | a11y | components/ui/navigation | Botão do cabeçalho com 11px no celular | Fora desta pasta |
| S3 | P2 | a11y | components/ui/pre-footer-cta | "+2.000" 3,2:1 sobre gradiente | Fora desta pasta |
