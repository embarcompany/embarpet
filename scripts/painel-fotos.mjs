// Fotografa as páginas para servir de fundo do mapa de calor do painel (public/painel/).
//   node scripts/painel-fotos.mjs [--url=https://lp.embarpet.com.br]
// Rodar de novo quando uma página mudar de cara. Cookies recusados e Google, Meta e /api bloqueados: não conta visita.
import { spawn } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { transformWithEsbuild } from "vite";

const root = resolve(import.meta.dirname, "..");
const base = process.argv.find((arg) => arg.startsWith("--url="))?.slice(6) ?? "https://lp.embarpet.com.br";
const chrome = process.env.CHROME ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const PAGES = ["/", "/destinos/estados-unidos", "/destinos/portugal", "/destinos/espanha", "/destinos/italia", "/destinos/argentina", "/destinos/uruguai", "/destinos/paraguai",
  "/modalidades/viagem-na-cabine", "/modalidades/bagagem-acompanhada", "/modalidades/compartimento-de-cargas", "/modalidades/suporte-emocional", "/pet-luxo", "/historias", "/sobre"];
const DEVICES = { computador: [1440, 900, false], celular: [390, 844, true] };
const out = join(root, "public/painel");
mkdirSync(out, { recursive: true });
const source = readFileSync(join(root, "src/lib/panel-parts.ts"), "utf8").replace(/export /g, "");
const parts = (await transformWithEsbuild(source, "panel-parts.ts")).code;
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const result = {};

async function worker(pages, port) {
  const browser = spawn(chrome, ["--headless=new", `--remote-debugging-port=${port}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), "painel-"))}`, "--hide-scrollbars", "about:blank"]);
  let tab;
  for (let i = 0; i < 100 && !tab; i++) { await sleep(250); try { tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === "page"); } catch { /* abrindo */ } }
  const ws = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((done) => (ws.onopen = done));
  let id = 0; const waiting = {};
  ws.onmessage = (event) => { const m = JSON.parse(event.data); if (m.id) waiting[m.id]?.(m); };
  const cdp = (method, params = {}) => new Promise((done, fail) => { const i = ++id; waiting[i] = (m) => (m.error ? fail(Error(method + m.error.message)) : done(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
  const run = async (expression) => (await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result.value;
  await cdp("Page.enable"); await cdp("Network.enable");
  await cdp("Network.setBlockedURLs", { urls: ["*googletagmanager*", "*google-analytics*", "*facebook*", "*doubleclick*", "*googleadservices*", "*/api/*"] });
  await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `localStorage.setItem("embarp:cookie-consent",'{"analytics":false,"ads":false}')` });
  for (const page of pages) for (const [device, [width, height, mobile]] of Object.entries(DEVICES)) {
    await cdp("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile });
    await cdp("Page.navigate", { url: base + page });
    await sleep(2500);
    await run(`(async()=>{document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');document.documentElement.style.scrollBehavior='auto';for(let y=0;y<document.documentElement.scrollHeight;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}scrollTo({top:0,behavior:'instant'});await Promise.race([Promise.all([...document.images].map(i=>i.decode().catch(()=>0))),new Promise(r=>setTimeout(r,4000))]);await new Promise(r=>setTimeout(r,1500))})()`);
    const info = await run(`(()=>{${parts};return{T:document.documentElement.scrollHeight,W:innerWidth,s:pageParts().map(({name,element})=>{const r=element.getBoundingClientRect();return[name,Math.round(r.y+scrollY),Math.round(r.height)]})}})()`);
    // Página muito alta não cabe num webp (limite de 16383 px): reduz o que for preciso.
    const scale = Math.min(mobile ? 0.8 : 0.5, 16000 / info.T);
    const shot = await cdp("Page.captureScreenshot", { format: "webp", quality: 38, captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: info.T, scale } });
    const file = `${page === "/" ? "home" : page.slice(1).replace(/\//g, "-")}-${device}.webp`;
    writeFileSync(join(out, file), Buffer.from(shot.data, "base64"));
    (result[page] ??= {})[device] = { foto: file, ...info };
    console.log(file, info.T, info.s.length, `${Math.round(shot.data.length / 1366)} KB`);
  }
  ws.close(); browser.kill();
}
const groups = [0, 1, 2].map((n) => PAGES.filter((_, i) => i % 3 === n));
await Promise.all(groups.map((pages, i) => worker(pages, 9601 + i)));
writeFileSync(join(out, "paginas.json"), JSON.stringify({ v: Date.now(), paginas: Object.fromEntries(PAGES.map((page) => [page, result[page]])) }));
process.exit(0);
