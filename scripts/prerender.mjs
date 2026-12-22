import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "dist");
const serverOutput = resolve(dist, "server");
const templatePath = resolve(dist, "index.html");
const siteUrl = "https://www.embarpet.com.br";

const pages = {
  "pt-BR": { path: "/", lang: "pt-BR", title: "Transporte Internacional de Pets | Embarpet", description: "Planeje o transporte internacional do seu pet com análise de rota, documentação e possibilidades de embarque." },
  en: { path: "/en/", lang: "en", title: "International Pet Transport | Embarpet", description: "Plan your pet’s international trip with route analysis, documentation and air-travel options." },
  es: { path: "/es/", lang: "es", title: "Transporte Internacional de Mascotas | Embarpet", description: "Planifica el viaje internacional de tu mascota con análisis de ruta, documentación y opciones de transporte aéreo." },
  ja: { path: "/ja/", lang: "ja", title: "国際ペット輸送 | Embarpet", description: "ルート、書類、航空輸送の選択肢を確認しながら、ペットの国際移動を計画できます。" },
  "destinos": { path: "/destinos", lang: "pt-BR", title: "Transporte internacional de pets para qualquer país | Embarpet", description: "Vai levar seu pet para outro país? Saiba o que o destino pede antes de gastar: a análise grátis da Embarpet olha a rota, o pet e a data." },
  "destinos/estados-unidos": { path: "/destinos/estados-unidos", lang: "pt-BR", title: "Levar Pet para os Estados Unidos | Embarpet", description: "Comece a planejar a viagem do seu pet para os Estados Unidos com uma análise da rota, do perfil do animal e dos próximos passos." },
  "destinos/portugal": { path: "/destinos/portugal", lang: "pt-BR", title: "Transporte Internacional de Pets para Portugal | Embarpet", description: "Planeje o transporte internacional do seu pet para Portugal com análise de rota, microchip ISO, vacina antirrábica, sorologia e CVI." },
  "destinos/espanha": { path: "/destinos/espanha", lang: "pt-BR", title: "Transporte Internacional de Pets para a Espanha | Embarpet", description: "Planeje a viagem do seu pet para a Espanha com análise de requisitos da União Europeia, sorologia de raiva, CVI e coordenação de voo." },
  "destinos/italia": { path: "/destinos/italia", lang: "pt-BR", title: "Transporte Internacional de Pets para a Itália | Embarpet", description: "Planeje o transporte do seu pet para a Itália com análise de rota, requisitos sanitários da União Europeia, sorologia e CVI." },
  "destinos/argentina": { path: "/destinos/argentina", lang: "pt-BR", title: "Transporte Internacional de Pets para a Argentina | Embarpet", description: "Planeje a viagem do seu pet para a Argentina com regras Senasa / Mercosul, vacinação, atestado de saúde e CVI." },
  "destinos/uruguai": { path: "/destinos/uruguai", lang: "pt-BR", title: "Transporte Internacional de Pets para o Uruguai | Embarpet", description: "Planeje a viagem do seu pet para o Uruguai com análise de normas sanitárias MGAP, vacinas, CVI e logística de transporte." },
  "destinos/paraguai": { path: "/destinos/paraguai", lang: "pt-BR", title: "Transporte Internacional de Pets para o Paraguai | Embarpet", description: "Planeje o transporte internacional do seu pet para o Paraguai com suporte em documentação Mercosul, CVI e análise de rota." },
  "sobre": { path: "/sobre", lang: "pt-BR", title: "Quem Somos | Embarpet: especialistas em transporte internacional de pets", description: "Conheça a Embarpet: empresa do Grupo Embarcompany especializada em mobilidade aérea internacional de animais. Conheça nossa base em Guarulhos, equipe, valores e credenciais." },
  "modalidades/viagem-na-cabine": { path: "/modalidades/viagem-na-cabine", lang: "pt-BR", title: "Viagem de Pet na Cabine | Embarpet", description: "Saiba quando um pet pode viajar na cabine e entenda os critérios de porte, rota, caixa de transporte e documentação internacional." },
  "modalidades/bagagem-acompanhada": { path: "/modalidades/bagagem-acompanhada", lang: "pt-BR", title: "Bagagem Acompanhada para Pets | Embarpet", description: "Entenda como funciona a bagagem acompanhada para transporte internacional de pets no mesmo voo do tutor." },
  "modalidades/compartimento-de-cargas": { path: "/modalidades/compartimento-de-cargas", lang: "pt-BR", title: "Compartimento de Cargas para Pets | Embarpet", description: "Entenda como funciona o transporte internacional de pets em compartimento de cargas e receba uma análise da rota, do pet e da documentação." },
  "modalidades/suporte-emocional": { path: "/modalidades/suporte-emocional", lang: "pt-BR", title: "Suporte Emocional e Viagem com Pets | Embarpet", description: "Entenda como a Embarpet orienta casos de suporte emocional em viagens internacionais com pets, sem promessas de aprovação." },
  "pet-luxo": { path: "/pet-luxo", lang: "pt-BR", title: "PetLuxo | Acompanhamento Dedicado para a Viagem do seu Pet | Embarpet", description: "Conheça o PetLuxo: um consultor especializado coordena a viagem do seu pet do planejamento até o encontro com a família, com acompanhamento nos marcos combinados na análise." },
  "historias": { path: "/historias", lang: "pt-BR", title: "Histórias reais de pets que viajaram com a Embarpet", description: "Conheça embarques reais de cães e gatos que saíram do Brasil ou voltaram para casa com a Embarpet: preparação, aeroporto, chegada e reencontro com a família" },
  "historias/theo-manu": { path: "/historias/theo-manu", lang: "pt-BR", title: "Theo e Manu: Lima (Peru) para Toronto | Histórias Embarpet", description: "O Theo e a Manu, cães de serviço, voaram na cabine de Lima a Toronto, com escala no Panamá, sempre ao lado da família" },
  "historias/thor-pantera-japao": { path: "/historias/thor-pantera-japao", lang: "pt-BR", title: "Thor e Pantera: Guarulhos (SP) para Tóquio | Histórias Embarpet", description: "A Pantera e o Thor saíram de casa cedinho e chegaram ao terminal de cargas de Guarulhos prontos para voar até o Japão" },
  "historias/cheetos-nachos-miami": { path: "/historias/cheetos-nachos-miami", lang: "pt-BR", title: "Cheetos e Nachos: Navegantes (SC) para Miami | Histórias Embarpet", description: "A dupla laranja saiu de Navegantes (SC) rumo a Miami, com pausa no aeroporto, lanchinho e um reencontro cheio de colo" },
  "historias/laka-dublin": { path: "/historias/laka-dublin", lang: "pt-BR", title: "Laka: São Paulo (SP) para Dublin | Histórias Embarpet", description: "O Laka saiu de São Paulo para começar vida nova com o Gabriel em Dublin e chegou de língua de fora e rabo abanando" },
  "historias/clarinha-nova-york": { path: "/historias/clarinha-nova-york", lang: "pt-BR", title: "Clarinha: São Paulo (SP) para Nova York | Histórias Embarpet", description: "A Clarinha saiu de São Paulo e, no terminal de animais do aeroporto JFK, a Rafaela contava os minutos para o reencontro" },
  "historias/romeo-liubliana": { path: "/historias/romeo-liubliana", lang: "pt-BR", title: "Romeo: São Paulo (SP) para Liubliana | Histórias Embarpet", description: "O Romeo saiu de São Paulo com a Camila rumo a Liubliana e fez o voo inteiro na cabine, embaixo do banco da frente" },
  "historias/lupin-gatinha-lisboa": { path: "/historias/lupin-gatinha-lisboa", lang: "pt-BR", title: "Lupin e Gatinha: Guarulhos (SP) para Lisboa | Histórias Embarpet", description: "Lupin e Gatinha saíram de Guarulhos e, depois de muitas horas de voo, encontraram a casa nova em Lisboa" },
  "historias/berinjela-snoop-cidade-do-mexico": { path: "/historias/berinjela-snoop-cidade-do-mexico", lang: "pt-BR", title: "Berinjela e Snoop Dog: São Paulo (SP) para Cidade do México | Histórias Embarpet", description: "A dupla saiu de São Paulo com o Caio, passeou pelo free shop e fez o voo inteiro na cabine até a Cidade do México" },
  "historias/luffy-miami-sao-paulo": { path: "/historias/luffy-miami-sao-paulo", lang: "pt-BR", title: "Luffy: Miami para São Paulo | Histórias Embarpet", description: "O Luffy veio de Miami para o Brasil com o Paulo e, do aeroporto, foi direto para a estrada ganhando abraço" },
  "historias/tiny-bruxelas": { path: "/historias/tiny-bruxelas", lang: "pt-BR", title: "Tiny: Belo Horizonte (MG) para Bruxelas | Histórias Embarpet", description: "O Tiny saiu de Belo Horizonte rumo a Bruxelas, com a Embarpet cuidando de cada detalhe, do microchip à papelada" },
  "historias/araras-porto": { path: "/historias/araras-porto", lang: "pt-BR", title: "As araras: São Paulo (SP) para Porto | Histórias Embarpet", description: "As araras saíram de São Paulo rumo ao Porto depois de meses de papelada, com a equipe inteira empenhada em fazer dar certo" },
  "historias/gatos-nova-york": { path: "/historias/gatos-nova-york", lang: "pt-BR", title: "3 gatos: Brasília (DF) para Nova York | Histórias Embarpet", description: "Três gatos saíram de Brasília, passaram a noite no hotelzinho da Embarpet em São Paulo e voaram até Nova York para reencontrar a família" },
  "historias/maya-nova-york": { path: "/historias/maya-nova-york", lang: "pt-BR", title: "Maya: Brasília (DF) para Nova York | Histórias Embarpet", description: "A Maya foi de carro de Brasília a São Paulo, descansou no hotel parceiro da Embarpet e voou até Nova York" },
  "historias/shakinho-miami": { path: "/historias/shakinho-miami", lang: "pt-BR", title: "Shakinho: Brasília (DF) para Miami | Histórias Embarpet", description: "Com um prazo bem apertado, o Shakinho saiu de Brasília e chegou a Miami com segurança, com a Embarpet cuidando dos documentos" },
  "historias/ciri-los-angeles": { path: "/historias/ciri-los-angeles", lang: "pt-BR", title: "Ciri: Minas Gerais para Los Angeles | Histórias Embarpet", description: "O Ciri saiu de Minas Gerais, passou por Guarulhos e voou na cabine, com acompanhante da Embarpet, até Los Angeles" },
  "historias/caramelo-reino-unido": { path: "/historias/caramelo-reino-unido", lang: "pt-BR", title: "Caramelo: Brasil para Reino Unido | Histórias Embarpet", description: "O Caramelo, golden retriever de 6 anos, foi para o Reino Unido depois de seis meses de preparo, porque deixar ele para trás nunca foi opção" },
  "historias/oliver-reino-unido": { path: "/historias/oliver-reino-unido", lang: "pt-BR", title: "Oliver: Guarulhos (SP) para Reino Unido | Histórias Embarpet", description: "O Oliver saiu de Guarulhos rumo ao Reino Unido, com a papelada em dia e um broker indicado pela Embarpet acompanhando a chegada" },
  "historias/goldens-brasil": { path: "/historias/goldens-brasil", lang: "pt-BR", title: "2 goldens: Estados Unidos para Brasil | Histórias Embarpet", description: "Dois goldens que foram para os Estados Unidos com a Embarpet em 2022 voltaram para o Brasil acompanhados pelo Junior, da equipe" },
  "historias/celeste-gotemburgo": { path: "/historias/celeste-gotemburgo", lang: "pt-BR", title: "Celeste: Curitiba (PR) para Gotemburgo | Histórias Embarpet", description: "A Celeste voou desacompanhada de Curitiba até Gotemburgo, com conexão em outro país, e chegou animada para conhecer a casa nova" },
  "historias/lion-estados-unidos": { path: "/historias/lion-estados-unidos", lang: "pt-BR", title: "Lion: Brasil para Estados Unidos | Histórias Embarpet", description: "O Lion chegou aos Estados Unidos no dia 25 de julho, com a assessoria da Embarpet do início ao fim e tudo certo na imigração" },
  "historias/lindinha-orlando": { path: "/historias/lindinha-orlando", lang: "pt-BR", title: "Lindinha: São Paulo (SP) para Orlando | Histórias Embarpet", description: "A Lindinha, uma lhasa, saiu de São Paulo rumo a Orlando, com fotos e vídeos de cada etapa enviados para a família" },
  "historias/pugs-adis-abeba": { path: "/historias/pugs-adis-abeba", lang: "pt-BR", title: "2 pugs: Brasília (DF) para Adis Abeba | Histórias Embarpet", description: "As pugs foram de carro de Brasília a Guarulhos, ficaram no hotelzinho da Embarpet e pegaram dois voos até Adis Abeba, na Etiópia" },
};

const { render, pageSeo } = await import(pathToFileURL(resolve(serverOutput, "entry-server.js")).href);
const template = await readFile(templatePath, "utf8");
// Rotas só do cliente (/viajar, /obrigado…) não têm HTML próprio. Hidratar o HTML da home nelas
// mostrava a home até o JS carregar; com #root vazio, o main.tsx monta a página com createRoot.
await writeFile(resolve(dist, "app-shell.html"), template, "utf8");
// Página de destino genérica por país (/destinos/<país>): casca vazia como a app-shell, mas já sai do
// servidor fora do Google (noindex) e apontando para /destinos, a única versão indexada (22/12/2026).
await writeFile(resolve(dist, "destino-pais.html"), template
  .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex,follow" />')
  .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${siteUrl}/destinos" />`), "utf8");
const ogLocales = { "pt-BR": "pt_BR", en: "en_US", es: "es_ES", ja: "ja_JP" };
const translatedLocales = ["en", "es", "ja"];

// Cada página em português ganha a versão /en, /es e /ja. As homes já vêm prontas no mapa acima;
// as internas pegam título e descrição do conteúdo traduzido de cada feature (pageSeo).
const all = [];
for (const [key, page] of Object.entries(pages)) {
  if (translatedLocales.includes(key)) continue;
  const bare = page.path;
  all.push({ ...page, bare, lang: "pt-BR" });
  for (const lang of translatedLocales) {
    const seo = bare === "/" ? pages[lang] : pageSeo?.(lang, bare);
    if (!seo?.title) continue; // página ainda sem tradução: fica só em português
    const localized = bare === "/" ? seo : { path: `/${lang}${bare}`, ...seo };
    all.push({ ...localized, bare, lang });
  }
}

const escapeAttr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const alternatesFor = (bare) => {
  const versions = all.filter((page) => page.bare === bare);
  const ptBR = versions.find((page) => page.lang === "pt-BR");
  return [...versions.map((page) => `<link rel="alternate" hreflang="${page.lang}" href="${siteUrl}${page.path}" />`), `<link rel="alternate" hreflang="x-default" href="${siteUrl}${ptBR.path}" />`].join("\n    ");
};

async function renderPage(page) {
  const renderedRoot = `<div id="root">${await render(page.lang, page.path)}</div>`;
  if (!template.includes('<div id="root"></div>')) throw new Error("Could not find the application root for prerendering.");
  const title = escapeAttr(page.title);
  const description = escapeAttr(page.description);
  return template
    .replace('<div id="root"></div>', renderedRoot)
    .replace(/<html lang="[^"]+">/, `<html lang="${page.lang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${page.robots ?? "index,follow"}" />`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${siteUrl}${page.path}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${siteUrl}${page.path}" />`)
    .replace(/<meta property="og:locale" content="[^"]*"\s*\/>/, `<meta property="og:locale" content="${ogLocales[page.lang]}" />`)
    .replace("</head>", `    ${alternatesFor(page.bare)}\n  </head>`);
}

for (const page of all) {
  const destination = page.path === "/" ? templatePath : resolve(dist, page.path.replace(/^\/|\/$/g, ""), "index.html");
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, await renderPage(page), "utf8");
}

// Página 404 (Igor, 22/12/2026): a Vercel entrega o 404.html, com resposta 404, para todo endereço que
// não é página real. Sai do sitemap e não entra no Google.
{
  const notFound = { path: "/404", bare: "/404", lang: "pt-BR", title: "Não encontramos essa página | Embarpet", description: "O endereço pode ter mudado ou ter sido digitado errado. Diga para onde o seu pet vai e a gente começa por aqui", robots: "noindex,follow" };
  const html = (await renderPage({ ...notFound, bare: "/" }))
    .replace(/\n\s*<link rel="alternate"[^>]*>/g, "")
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${siteUrl}/" />`);
  await writeFile(resolve(dist, "404.html"), html, "utf8");
}

const priority = (page) => (page.bare === "/" ? (page.lang === "pt-BR" ? "1.0" : "0.8") : page.lang === "pt-BR" ? "0.9" : "0.7");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${all.map((page) => `  <url><loc>${siteUrl}${page.path}</loc>${all.filter((other) => other.bare === page.bare).map((other) => `<xhtml:link rel="alternate" hreflang="${other.lang}" href="${siteUrl}${other.path}"/>`).join("")}<changefreq>${page.bare === "/" ? "weekly" : "monthly"}</changefreq><priority>${priority(page)}</priority></url>`).join("\n")}
</urlset>
`;
await writeFile(resolve(dist, "sitemap.xml"), sitemap, "utf8");

await rm(serverOutput, { recursive: true, force: true });
