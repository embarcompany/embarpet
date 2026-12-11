// Trava de peso: roda depois do build e falha se o JavaScript ou as imagens voltarem a engordar.
// Limites em KB. Medido em 09/12/2026: código comum 91 KB gzip, maior página 31 KB gzip.
import { readdir, readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import { gzipSync } from "node:zlib";

const LIMITS = { sharedJsGzip: 120, pageJsGzip: 60, image: 400 };
const root = resolve(import.meta.dirname, "..");
const assets = resolve(root, "dist/assets");
const failures = [];

for (const file of (await readdir(assets)).filter((name) => name.endsWith(".js"))) {
  const kb = gzipSync(await readFile(resolve(assets, file))).length / 1024;
  const limit = file.startsWith("index-") ? LIMITS.sharedJsGzip : LIMITS.pageJsGzip;
  if (kb > limit) failures.push(`${file}: ${kb.toFixed(0)} KB gzip (limite ${limit} KB)`);
}

// Imagens que o código referencia: nenhuma acima do limite.
const sources = [];
const walk = async (dir) => {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = resolve(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (/\.(tsx?|css)$/.test(entry.name)) sources.push(await readFile(path, "utf8"));
  }
};
await walk(resolve(root, "src"));
sources.push(await readFile(resolve(root, "index.html"), "utf8"));
const referenced = new Set(sources.join("\n").match(/\/[\w./-]+\.(?:png|jpe?g|webp|avif)/g) ?? []);
for (const path of referenced) {
  try {
    const kb = (await stat(resolve(root, "public" + path))).size / 1024;
    if (kb > LIMITS.image) failures.push(`${path}: ${kb.toFixed(0)} KB (limite ${LIMITS.image} KB)`);
  } catch {
    // caminho montado em tempo de execução ou fora de public/: ignora
  }
}

if (failures.length) {
  console.error("Peso acima do limite:\n- " + failures.join("\n- "));
  process.exit(1);
}
console.log(`ok: JS e imagens dentro dos limites (${referenced.size} imagens conferidas)`);
