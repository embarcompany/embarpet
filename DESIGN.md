---
name: Embarpet
description: Transporte internacional de pets com planejamento individual. O site transforma uma viagem incerta em uma rota clara.
colors:
  turquesa-acao: "#00d1e2"
  turquesa-acao-hover: "#38dce7"
  turquesa-profundo: "#009dac"
  turquesa-texto: "#007a86"
  petroleo: "#05434a"
  petroleo-suave: "#0b5b62"
  lima: "#c6d783"
  aqua-idv: "#e4faf7"
  lima-idv: "#eff6d7"
  tinta: "#193f43"
  texto-suave: "#4f7073"
  linha: "#d8e8e5"
  pagina: "#f7fbfb"
  superficie-suave: "#f4faf8"
  papel: "#ffffff"
  sucesso: "#197a54"
  perigo: "#b43333"
  dourado-petluxo: "#f3d28e"
  noite-petluxo: "#101813"
typography:
  display:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "clamp(56px, 4.6vw, 66px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "clamp(40px, 3.2vw, 48px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "clamp(22px, 2vw, 26px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title-sm:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 20px)"
    fontWeight: 700
    lineHeight: 1.2
  lead:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "clamp(17px, 1.5vw, 21px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1
  button:
    fontFamily: "Montserrat, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1
rounded:
  sm: "7px"
  md: "10px"
  field: "12px"
  lg: "14px"
  pill: "999px"
spacing:
  "0": "4px"
  "1": "8px"
  "2": "12px"
  "3": "18px"
  "4": "28px"
  "5": "44px"
  "6": "68px"
  "7": "104px"
components:
  button-analysis:
    backgroundColor: "{colors.turquesa-acao}"
    textColor: "{colors.petroleo}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    height: "54px"
    padding: "0 23px"
  button-analysis-hover:
    backgroundColor: "{colors.turquesa-acao-hover}"
    textColor: "{colors.petroleo}"
  button-internal:
    backgroundColor: "transparent"
    textColor: "{colors.petroleo}"
    rounded: "{rounded.pill}"
    height: "46px"
  button-primary:
    backgroundColor: "{colors.petroleo}"
    textColor: "{colors.papel}"
    rounded: "{rounded.pill}"
    height: "46px"
    padding: "0 18px"
  button-primary-hover:
    backgroundColor: "{colors.petroleo-suave}"
  button-secondary:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.petroleo}"
    rounded: "{rounded.pill}"
    height: "46px"
  button-danger:
    backgroundColor: "{colors.perigo}"
    textColor: "{colors.papel}"
    rounded: "{rounded.pill}"
  eyebrow:
    textColor: "{colors.turquesa-texto}"
    typography: "{typography.label}"
  field:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.petroleo}"
    rounded: "{rounded.field}"
    padding: "12px 15px"
  card:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.md}"
  destination-option:
    backgroundColor: "{colors.papel}"
    textColor: "{colors.petroleo}"
    rounded: "{rounded.lg}"
    padding: "15px 17px"
  site-header:
    backgroundColor: "{colors.turquesa-texto}"
    textColor: "{colors.papel}"
    height: "73px"
---

# Design System: Embarpet

## Overview

**Creative North Star: "O Plano de Voo"**

Todo o site é um itinerário. A pessoa chega com uma viagem incerta e sai com uma rota: origem, destino, prazo e próximos passos. Cada seção é um trecho desse plano e responde a uma única pergunta antes de passar para a próxima. O avião só aparece no botão de conversão, como o sinal de "decolar a análise". Todo o resto do sistema é calmo, claro e preciso, para que esse sinal se destaque.

A atmosfera é clara e arejada: fundo quase branco esverdeado, superfícies em papel com bordas finas, sem sombras. A autoridade vem do petróleo profundo nos títulos e a ação vem do turquesa vivo. As fotos são sempre reais (pets em cabine, caixas de transporte, aeroporto, equipe, clientes) e carregam a emoção. A interface não precisa de ornamento para isso.

Os componentes são **precisos e acolhedores**: cápsulas totalmente arredondadas, cards com raio suave e borda de 1px, movimento curto que comunica intenção (a seta que avança, o avião que cruza o botão) e sempre respeita `prefers-reduced-motion`. O PetLuxo é a única exceção de cor: uma submarca premium em preto e dourado, de propósito.

**Key Characteristics:**
- Uma fonte só (Montserrat), títulos sempre em 700 com tracking negativo.
- Petróleo para autoridade, turquesa para ação, lima como faixa de respiro.
- Superfícies planas: borda fina em vez de sombra.
- Botões sempre em cápsula (999px), com famílias separadas por intenção.
- Fotografia real em todo lugar onde há emoção ou prova.

## Colors

Uma paleta fria e limpa, ancorada no petróleo e iluminada por turquesa e lima, com um desvio premium em preto e dourado só para o PetLuxo.

### Primary
- **Turquesa de Ação** (turquesa-acao): a cor do clique que converte. Fundo do botão "Começar minha análise" (com avião), anel de foco e destaques interativos. No hover clareia para turquesa-acao-hover.
- **Petróleo Profundo** (petroleo): a voz de autoridade. Títulos, texto dos botões turquesa, fundo do botão primário de interface e núcleo circular da seta do link interno.
- **Turquesa Profundo** (turquesa-profundo): ícones e bordas de destaque. O cabeçalho fixo usa Turquesa de Texto, para o branco passar 4,5:1.
- **Turquesa de Texto** (turquesa-texto): todo texto turquesa sobre fundo claro (destaque de título, números, links pequenos). O Turquesa Profundo fica em 3,3:1 no branco; este passa 4,5:1 até sobre o gradiente.

### Secondary
- **Lima Suave** (lima): faixa de fundo do carrossel de embarques e acentos de respiro. Nunca é usado como fundo de botão.
- **Gradiente Institucional** (aqua-idv para lima-idv, 135°): fundo do topo da página e das superfícies de abertura. É o único gradiente permitido, vindo da identidade visual.

### Tertiary
- **Dourado PetLuxo** (dourado-petluxo) sobre **Noite PetLuxo** (noite-petluxo): exclusivos da submarca PetLuxo (seção da home e página /pet-luxo). Não aparecem em nenhum outro contexto.

### Neutral
- **Tinta** (tinta): texto de títulos secundários e corpo principal.
- **Texto Suave** (texto-suave): parágrafos de apoio. Contraste de 5,2:1 sobre a página.
- **Linha** (linha): bordas de cards, divisórias do FAQ e contornos de campos.
- **Página** (pagina): fundo neutro de todas as páginas.
- **Superfície Suave** (superficie-suave): hover de botões secundários e blocos leves.
- **Papel** (papel): cards, campos e o texto sobre petróleo.
- **Sucesso / Perigo** (sucesso, perigo): apenas estados de formulário e ações destrutivas.

### Named Rules
**The One Plane Rule (Regra do Avião Único).** O turquesa com avião é exclusivo da conversão. Só um botão de análise dominante por contexto visual.

**The Golden Fence Rule (Regra da Cerca Dourada).** Dourado e preto vivem só dentro do PetLuxo. Fora dele, nunca.

## Typography

**Display Font:** Montserrat (com Arial, sans-serif)
**Body Font:** Montserrat (com Arial, sans-serif)

**Character:** Uma família geométrica e amigável usada em tudo. A hierarquia vem do tamanho, do peso 700 e do tracking negativo, nunca de uma segunda fonte.

### Hierarchy
Escala única, um tamanho por papel, que cresce de forma contínua do celular (390px) ao computador (1440px). Os valores ficam em `src/design-system/type-scale.css` (tokens `--ep-type-*`), carregado por último e em camada própria. Nenhuma seção define tamanho de título ou subtítulo por conta própria.
- **Display** (700, 36 a 60px, entrelinha 1,0): só o H1 do topo de cada página. Na home, em tela baixa (até 880px de altura), encolhe até 6,3vh para o botão de análise caber.
- **Headline** (700, 30 a 44px, entrelinha 1,08): o título de cada seção (H2), inclusive o bloco final.
- **Title** (700, 18 a 20px, entrelinha 1,25): todo título de cartão, passo ou item (H3).
- **Lead** (400, 17 a 19px, entrelinha 1,5): subtítulo do topo.
- **Subtitle** (400, 16 a 17px, entrelinha 1,55): o texto logo abaixo do título de seção.
- **Card text** (400, 14 a 15px, entrelinha 1,5): o texto logo abaixo do título de cartão.
- **Label** (700, 12px): só rótulos de cartão acima de um H3 (Etapa 01, Nossa missão). Título do topo e de seção não levam selo acima (decisão de 11/12/2026).

### Named Rules
**The Color Highlight Rule (Regra do Destaque em Cor).** Destaque dentro de título é só cor de texto (Turquesa de Texto ou lima sobre escuro). Nunca marca-texto, fundo ou sublinhado.

**The Single Weight Rule (Regra do Peso Único).** Todo título, de H1 a H6, usa peso 700. `strong` dentro de título herda o peso.

## Layout

Contêiner de marketing de até 1280px, com margem lateral de 32px de cada lado (20px abaixo de 700px). Textos de leitura (FAQ, guias, regras) ficam entre 520 e 720px de largura.

O espaçamento segue uma escala que cresce em saltos maiores a cada passo: 4, 8, 12, 18, 28, 44, 68, 104px. O ritmo interno de uma seção é semântico: 16px do selo ao título, 20px do título ao texto, 24px do texto ao conteúdo, 28px do conteúdo ao botão. Entre seções, o respiro é de 56 a 82px (48px no celular).

Seções alternam entre duas composições: centralizada (selo, título e texto no meio, conteúdo em grade embaixo) e dividida em duas colunas (texto de um lado, mídia ou lista do outro, com 36 a 72px de vão). Abaixo de 700px tudo empilha, mantendo a ordem: contexto, decisão e ação.

## Elevation & Depth

O sistema é plano. Profundidade vem de camadas tonais (papel sobre página, superfície suave sobre papel) e de bordas de 1px, não de sombras. As únicas exceções são funcionais: o anel de foco (3px turquesa a 30%) e alguns cards flutuantes da home com sombra quase imperceptível (`0 7px 18px` em petróleo a 8%).

### Named Rules
**The Border-Not-Shadow Rule (Regra da Borda no Lugar da Sombra).** Card novo ganha borda de 1px na cor Linha, não sombra. Se precisar se destacar, muda o fundo, não a elevação.

## Shapes

Três famílias de forma:
- **Cápsula** (pill, 999px): todo botão e todo chip. O selo de seção não tem caixa.
- **Círculo** (50%): núcleo da seta do link interno, botões só de ícone, avatares.
- **Retângulo suave** (de sm a lg, 7 a 14px): cards, campos (field, 12px), opções de destino e blocos de mídia.

Fotos seguem o raio do card que as contém e nunca têm moldura decorativa.

## Components

### Buttons
Cinco famílias separadas por intenção. Nunca se misturam.
- **Shape:** cápsula total (pill). Alturas de 38, 46 e 54px. Texto em 700.
- **Análise (conversão):** fundo Turquesa de Ação, texto Petróleo. É o único botão com avião: no clique, o avião cruza o botão em 1s. Hover clareia o fundo.
- **Link interno (navegação):** contorno petróleo a 28% com fundo transparente, texto à esquerda e um núcleo circular petróleo com seta à direita. No hover, o vão entre texto e núcleo cresce em 460ms (curva `cubic-bezier(.22,.74,.24,1)`). Há uma versão para fundo escuro, com contorno branco e núcleo branco.
- **Interface (fluxo):** primário em Petróleo com texto Papel, secundário em Papel com contorno, ghost transparente e danger em Perigo. Ícones de seta se afastam do texto na direção da ação.
- **Voltar e Ícone:** circulares, com borda petróleo a 25% e `label` acessível obrigatório.
- **Focus:** anel de 3px em turquesa a 30%, sem contorno nativo.
- **Disabled:** quase nunca. O clique valida e aponta o campo que falta.

### Chips
- **Selo de seção:** texto puro em Label, Turquesa de Texto (claro sobre fundo escuro), sem fundo, borda, pílula nem ícone. Fica acima do título da seção.

### Cards / Containers
- **Corner Style:** retângulo suave (md, 10px) nos cards de modalidade, lg nas opções de destino.
- **Background:** Papel sobre Página.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).
- **Border:** 1px na cor Linha.
- **Internal Padding:** de 15 a 28px. Mídia no topo do card sem padding.

### Inputs / Fields
- **Style:** fundo Papel translúcido (76%), borda petróleo a 12%, raio field (12px), rótulo pequeno em 700 acima do valor e ícone de linha à esquerda.
- **Focus:** anel turquesa, igual ao dos botões.
- **Error:** borda e mensagem em Perigo, com o texto explicando como corrigir.

### Navigation
- **Cabeçalho:** fixo, fundo Turquesa Profundo, 73px de altura, logo branco à esquerda, links brancos em 16px com menus de Destinos e Modalidades, seletor de idioma com bandeira e o botão "Começar minha análise" em cápsula branca à direita. No celular, os links vão para um menu e o botão permanece visível.
- **Rodapé:** claro e enxuto. Fundo Papel com uma linha na cor Linha no topo, logo original (grafite e turquesa) com a frase da marca, uma lista corrida de links em Petróleo sem títulos de coluna, ícones sociais em círculo com borda Linha e a linha legal embaixo.

### Diagnostic Flow (assinatura)
Modal em quatro etapas: rota, pets, detalhes e contato. Tem cabeçalho com "Etapa X de 4", barra de progresso turquesa e um resumo vivo da rota; corpo com uma decisão por vez (opções em cápsula, no máximo 4); e navegação fixa no rodapé (continuar em 100% na primeira etapa, voltar e continuar em 50% cada nas demais).

### Destination Selector (assinatura)
Grade de opções com bandeira circular, nome do país e seta. A última opção é "Outros destinos" com ícone de globo.

## Do's and Don'ts

### Do:
- **Do** usar Turquesa de Ação só no botão de análise e em foco ou estado ativo.
- **Do** escrever títulos em Montserrat 700 com tracking negativo e destacar a parte final em Turquesa de Texto.
- **Do** usar Turquesa de Texto, nunca Turquesa Profundo, para qualquer texto turquesa sobre fundo claro.
- **Do** separar superfícies com borda de 1px na cor Linha e mudança de fundo.
- **Do** usar fotos reais com papel narrativo (rota, operação, equipe, prova) e alt específico.
- **Do** manter todo botão em cápsula (999px) e escolher a família pela intenção: análise, link interno, interface, voltar ou ícone.
- **Do** respeitar `prefers-reduced-motion`: sem avião, sem deslocamento, texto sempre visível.
- **Do** usar a escala de espaçamento (4 a 104px) e os ritmos semânticos entre selo, título, texto e botão.

### Don't:
- **Don't** usar sombra para criar hierarquia, nem em card novo.
- **Don't** criar gradiente decorativo. O único gradiente é o institucional (aqua-idv para lima-idv).
- **Don't** usar SVG decorativo, mascote ou ilustração sem função. SVG é para ícones e logos oficiais.
- **Don't** escrever a seta como texto ("→"). Use o núcleo de seta do link interno ou um ícone.
- **Don't** levar dourado ou preto do PetLuxo para fora da submarca.
- **Don't** usar marca-texto ou fundo colorido atrás de palavra de título.
- **Don't** recriar botão no CSS de uma seção. Se surgir um caso novo, estenda as famílias existentes.
- **Don't** bloquear um botão com `disabled` por falta de dados. O clique valida e aponta o campo.
