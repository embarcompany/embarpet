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
};

const { render, pageSeo } = await import(pathToFileURL(resolve(serverOutput, "entry-server.js")).href);
const template = await readFile(templatePath, "utf8");
// Rotas só do cliente (/viajar, /obrigado…) não têm HTML próprio. Hidratar o HTML da home nelas
// mostrava a home até o JS carregar; com #root vazio, o main.tsx monta a página com createRoot.
await writeFile(resolve(dist, "app-shell.html"), template, "utf8");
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

const priority = (page) => (page.bare === "/" ? (page.lang === "pt-BR" ? "1.0" : "0.8") : page.lang === "pt-BR" ? "0.9" : "0.7");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${all.map((page) => `  <url><loc>${siteUrl}${page.path}</loc>${all.filter((other) => other.bare === page.bare).map((other) => `<xhtml:link rel="alternate" hreflang="${other.lang}" href="${siteUrl}${other.path}"/>`).join("")}<changefreq>${page.bare === "/" ? "weekly" : "monthly"}</changefreq><priority>${priority(page)}</priority></url>`).join("\n")}
</urlset>
`;
await writeFile(resolve(dist, "sitemap.xml"), sitemap, "utf8");

await rm(serverOutput, { recursive: true, force: true });
