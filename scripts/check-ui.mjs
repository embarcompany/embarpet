// Verificador visual: serve o dist como o Vercel serve e roda cada rota em várias larguras.
//   node scripts/check-ui.mjs                 checagens (falha em erro de página, hydration e estouro horizontal)
//   node scripts/check-ui.mjs --baseline      grava a referência em .ui-check/baseline (e capturas em .ui-check/shots)
//   node scripts/check-ui.mjs --compare       compara estilos e layout com a referência
//   --strict  também falha na dívida visual   --routes=/,/sobre   --widths=390,1440   --workers=4
import { execSync } from "node:child_process";
import { createServer } from "node:http";
import { createReadStream, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const outDir = join(root, ".ui-check");
const args = Object.fromEntries(process.argv.slice(2).map((arg) => arg.replace(/^--/, "").split("=")).map(([k, v]) => [k, v ?? true]));

const ROUTES = (args.routes ? String(args.routes).split(",") : [
  "/", "/en/", "/es/", "/ja/", "/sobre", "/pet-luxo",
  ...["estados-unidos", "portugal", "espanha", "italia", "argentina", "uruguai", "paraguai"].map((s) => `/destinos/${s}`),
  ...["viagem-na-cabine", "bagagem-acompanhada", "compartimento-de-cargas", "suporte-emocional"].map((s) => `/modalidades/${s}`),
  "/viajar", "/obrigado",
  // Uma amostra das versões traduzidas: textos mais longos (en/es) ou sem espaços (ja) quebram layout de outro jeito.
  "/en/sobre", "/es/pet-luxo", "/ja/sobre", "/en/destinos/portugal", "/es/destinos/argentina", "/ja/destinos/estados-unidos",
  "/en/modalidades/compartimento-de-cargas", "/ja/modalidades/viagem-na-cabine",
]);
const WIDTHS = args.widths ? String(args.widths).split(",").map(Number) : [320, 390, 768, 1024, 1440];
// Loops que comunicam algo (atendimento ao vivo, conteúdo rolando) e podem ficar.
const ALLOWED_LOOPS = new Set(["ep-whatsapp-pulse", "ep-wa-bubble-dot", "ep-us-reviews-scroll"]);
// Áreas que se movem sozinhas (faixas e carrosséis) ficam fora da comparação de layout.
const MOVING = ".ep-embarkation-marquee, .ep-case-carousel__track, .ep-case-canvas, [class*='pagination'], [class*='reviews'], video, iframe, .ep-whatsapp-float";

function loadPlaywright() {
  const tryFrom = (base) => { try { return createRequire(join(base, "noop.js"))("playwright"); } catch { return null; } };
  const pw = tryFrom(root) ?? tryFrom(execSync("npm root -g").toString().trim());
  if (!pw) throw new Error("Playwright não encontrado. Instale com `npm i -D playwright && npx playwright install chromium`.");
  return pw;
}

function serveDist() {
  if (!existsSync(join(dist, "index.html"))) throw new Error("dist/ não existe. Rode `npm run build` antes.");
  const rewrites = JSON.parse(readFileSync(join(root, "vercel.json"), "utf8")).rewrites
    .map(({ source, destination }) => [new RegExp(`^${source.replace(/\(\.\*\)/g, ".*")}$`), destination]);
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".mp4": "video/mp4", ".webm": "video/webm", ".json": "application/json" };
  const isFile = (p) => { try { return statSync(p).isFile(); } catch { return false; } };
  const server = createServer((req, res) => {
    const url = decodeURIComponent(req.url.split("?")[0]);
    let file = join(dist, url);
    if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
    if (!isFile(file)) {
      // Como no Vercel: arquivo estático primeiro (índice da pasta ou .html), depois os rewrites.
      const clean = url.replace(/\/+$/, "");
      const rewrite = rewrites.find(([pattern]) => pattern.test(url));
      file = [join(dist, clean, "index.html"), join(dist, `${clean}.html`)].find(isFile) ?? join(dist, rewrite ? rewrite[1] : "index.html");
    }
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  });
  return new Promise((done) => server.listen(0, "127.0.0.1", () => done(server)));
}

async function inspect(page, viewport, moving) {
  return page.evaluate(({ viewport, moving }) => {
    const visible = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden" && getComputedStyle(el).display !== "none";
    const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.data.trim());
    const main = document.querySelector("main") ?? document.body;
    const texts = [...main.querySelectorAll("*")].filter((el) => ownText(el) && visible(el) && parseFloat(getComputedStyle(el).fontSize) > 0);
    const style = (el) => getComputedStyle(el);
    const h1 = main.querySelector("h1");
    const h1Size = h1 ? parseFloat(style(h1).fontSize) : Infinity;
    const loops = new Set();
    for (const animation of document.getAnimations()) {
      const target = animation.effect?.target;
      if (animation.effect?.getTiming?.().iterations === Infinity && target && visible(target)) loops.add(animation.animationName || "script");
    }
    const debt = {
      weights: new Set(texts.map((el) => style(el).fontWeight)).size,
      tinyText: texts.filter((el) => parseFloat(style(el).fontSize) < 11).length,
      tightSmallText: texts.filter((el) => parseFloat(style(el).fontSize) < 16 && parseFloat(style(el).letterSpacing) < 0).length,
      uppercase: texts.filter((el) => style(el).textTransform === "uppercase" && el.textContent.trim().length > 3).length,
      sectionTitleOverH1: [...main.querySelectorAll("h2")].filter((h) => visible(h) && parseFloat(style(h).fontSize) > h1Size).length,
    };
    // Estouro real: algo mais largo que a tela que nenhum ancestral recorta.
    const clipped = (el) => { for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (/(hidden|clip|auto|scroll)/.test(style(p).overflowX)) return true; return false; };
    const offender = [...document.body.querySelectorAll("*")].find((el) => style(el).position !== "fixed" && el.getBoundingClientRect().right > viewport + 1 && el.getBoundingClientRect().width > 0 && !clipped(el));
    const overflow = innerWidth > viewport || offender ? (offender ? `${offender.tagName.toLowerCase()}.${String(offender.className).split(" ")[0]} vai até ${Math.round(offender.getBoundingClientRect().right)}px` : `layout com ${innerWidth}px`) : false;
    // Fundo infinito: nenhuma faixa de ponta a ponta com fundo próprio (só o topo das páginas e a página PetLuxo inteira).
    const bandOk = ".ep-conversion-hero, .ep-about-centered-hero, .ep-modality-hero, .ep-us-hero, .ep-petluxo-page, .ep-thank-you-hero";
    const pageBg = style(document.body).backgroundColor;
    const bands = [...document.querySelectorAll("main, main *")].filter((el) => {
      const r = el.getBoundingClientRect(), c = style(el);
      if (r.width < viewport - 2 || r.height < 120 || el.matches(bandOk) || el.closest(".ep-petluxo-page")) return false;
      const painted = (c.backgroundColor !== "rgba(0, 0, 0, 0)" && c.backgroundColor !== pageBg) || /gradient/.test(c.backgroundImage);
      return painted;
    }).map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]}`);
    for (const animation of document.getAnimations()) { animation.pause(); animation.currentTime = 0; }
    const fingerprint = [...document.querySelectorAll("header *, main *, footer *")]
      .filter((el) => visible(el) && !el.closest(moving))
      .map((el) => {
        const r = el.getBoundingClientRect(), c = style(el);
        return [el.tagName.toLowerCase() + "." + String(el.className).split(" ")[0], Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height), c.fontSize, c.fontWeight, c.letterSpacing, c.color, c.backgroundColor, c.backgroundImage.replace(location.origin, "").slice(0, 60), c.borderRadius, c.padding, c.textTransform].join("|");
      });
    return { debt, loops: [...loops], overflow, bands, fingerprint };
  }, { viewport, moving });
}

const { chromium } = loadPlaywright();
const server = await serveDist();
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const failures = [], debtLines = [], diffs = [];
if (args.baseline) { mkdirSync(join(outDir, "baseline"), { recursive: true }); mkdirSync(join(outDir, "shots"), { recursive: true }); }

const jobs = ROUTES.flatMap((route) => WIDTHS.map((width) => [route, width]));
let done = 0;
async function worker() {
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const [route, width] = job;
    const mobile = width < 700;
    const page = await browser.newPage({ viewport: { width, height: 900 }, isMobile: mobile, hasTouch: mobile, reducedMotion: "no-preference" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message.split("\n")[0]));
    page.on("console", (message) => { if (message.type() === "error" && !/Failed to load resource/.test(message.text())) errors.push(message.text().split("\n")[0]); });
    await page.goto(base + route, { waitUntil: "networkidle" });
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += 700) { await page.evaluate((top) => scrollTo(0, top), y); await page.waitForTimeout(60); }
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(400);
    const result = await inspect(page, width, MOVING);
    const id = `${route} @${width}`;
    const key = `${route.replace(/\//g, "_") || "_"}-${width}`;
    if (errors.length) failures.push(`${id}: erro na página: ${errors[0].slice(0, 160)}`);
    if (result.overflow) failures.push(`${id}: estouro horizontal (${result.overflow})`);
    if (result.bands.length) failures.push(`${id}: faixa com fundo próprio (${[...new Set(result.bands)].join(", ")})`);
    const extraLoops = result.loops.filter((name) => !ALLOWED_LOOPS.has(name));
    const d = result.debt;
    const debt = [d.weights > 3 && `${d.weights} pesos`, d.tinyText && `${d.tinyText} textos <11px`, d.tightSmallText && `${d.tightSmallText} textos pequenos com tracking negativo`, d.uppercase && `${d.uppercase} rótulos em caixa alta`, d.sectionTitleOverH1 && `${d.sectionTitleOverH1} títulos maiores que o h1`, extraLoops.length && `loops: ${extraLoops.join(", ")}`].filter(Boolean);
    if (debt.length) debtLines.push(`${id}: ${debt.join(" · ")}`);
    if (args.baseline) {
      writeFileSync(join(outDir, "baseline", `${key}.json`), JSON.stringify(result.fingerprint));
      await page.screenshot({ path: join(outDir, "shots", `${key}.png`), fullPage: true, animations: "disabled" });
    }
    if (args.compare) {
      const file = join(outDir, "baseline", `${key}.json`);
      if (!existsSync(file)) diffs.push(`${id}: sem referência`);
      else {
        const before = JSON.parse(readFileSync(file, "utf8"));
        const now = new Set(result.fingerprint), was = new Set(before);
        let gone = before.filter((line) => !now.has(line)), added = result.fingerprint.filter((line) => !was.has(line));
        // Até 2px de diferença em posição/tamanho é arredondamento de subpixel, não mudança.
        const near = (a, b) => { const x = a.split("|"), y = b.split("|"); return x.length === y.length && x.every((v, i) => v === y[i] || (i >= 1 && i <= 4 && Math.abs(Number(v) - Number(y[i])) <= 2)); };
        gone = gone.filter((line) => { const k = added.findIndex((other) => near(line, other)); if (k < 0) return true; added.splice(k, 1); return false; });
        if (gone.length || added.length) diffs.push(`${id}: ${gone.length} elementos mudaram/sumiram, ${added.length} novos/alterados\n    - ${gone.slice(0, 3).join("\n    - ")}\n    + ${added.slice(0, 3).join("\n    + ")}`);
      }
    }
    await page.close();
    if (++done % WIDTHS.length === 0) process.stdout.write(".");
  }
}
await Promise.all(Array.from({ length: Number(args.workers ?? 4) }, worker));
for (const list of [failures, debtLines, diffs]) list.sort();

await browser.close();
server.close();
console.log(`\n${ROUTES.length} rotas × ${WIDTHS.length} larguras`);
console.log(failures.length ? `\nFALHAS (${failures.length})\n${failures.join("\n")}` : "\nSem falhas: nenhum erro de página, hydration ou estouro horizontal.");
console.log(debtLines.length ? `\nDívida visual (${debtLines.length})\n${debtLines.join("\n")}` : "\nSem dívida visual.");
if (args.compare) console.log(diffs.length ? `\nDiferenças contra a referência (${diffs.length})\n${diffs.join("\n")}` : "\nIdêntico à referência.");
if (args.baseline) console.log(`\nReferência gravada em ${outDir}`);
process.exit(failures.length || (args.compare && diffs.length) || (args.strict && debtLines.length) ? 1 : 0);
