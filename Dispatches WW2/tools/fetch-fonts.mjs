#!/usr/bin/env node
// fetch-fonts.mjs: downloads the game's three typefaces from Google Fonts into assets/fonts/, so the game needs no network to look
// right (on Steam it often has none). All three are under the SIL Open Font License; their licence texts come from the google/fonts
// repository and travel with the files.
//   node tools/fetch-fonts.mjs
// Writes assets/fonts/: the woff2 files, fonts.css (Google's own @font-face rules with the addresses made local, which index.html
// links), fonts.json (what came from where) and OFL-<family>.txt. The files are committed; run it again only to change a family or a
// weight. Subsets: Latin, Latin Extended and Cyrillic, which cover the nine interface languages except Japanese and Chinese (no
// family here has those, so they fall back to the system's fonts, as before). Courier Prime has no Cyrillic: Russian text set in it
// falls back to the next monospace font in its stack.
// Caveat, which the game used to load, is not fetched: nothing uses it.
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "assets", "fonts");
// [family, Google Fonts css2 spec, directory in github.com/google/fonts/tree/main/ofl]
const FAMILIES = [
  ["Oswald", "Oswald:wght@400;500;600;700", "oswald"],
  ["Courier Prime", "Courier+Prime:ital@0;1", "courierprime"],
  ["IBM Plex Mono", "IBM+Plex+Mono:wght@400;500;700", "ibmplexmono"],
];
const SUBSETS = new Set(["latin", "latin-ext", "cyrillic"]);
// Google serves woff2 to a current browser.
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

const get = async (url, as) => {
  const r = await fetch(url, { headers: { "User-Agent": UA } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return as === "bin" ? Buffer.from(await r.arrayBuffer()) : r.text();
};
const slug = (s) => s.toLowerCase().replace(/ /g, "-");

mkdirSync(OUT, { recursive: true });
const css = [];
const manifest = { fonts: [], licences: [] };
const files = new Map(); // remote url -> local name
let bytes = 0;
for (const [family, spec, dir] of FAMILIES) {
  const sheet = await get(`https://fonts.googleapis.com/css2?family=${spec}&display=swap`);
  const blocks = [...sheet.matchAll(/\/\*\s*([a-z-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)];
  if (!blocks.length) throw new Error(`no @font-face for ${family}:\n${sheet.slice(0, 300)}`);
  // One file can serve several weights (Oswald is a variable font): name it by all of them.
  const weightsOf = new Map();
  for (const [, subset, block] of blocks) {
    if (!SUBSETS.has(subset)) continue;
    const url = /url\((https:[^)]+)\)/.exec(block)[1];
    const w = /font-weight:\s*(\d+)/.exec(block)[1];
    weightsOf.set(url, [...(weightsOf.get(url) || []), w]);
  }
  for (const [, subset, block] of blocks) {
    if (!SUBSETS.has(subset)) continue;
    const url = /url\((https:[^)]+)\)/.exec(block)[1];
    const style = /font-style:\s*(\w+)/.exec(block)[1];
    if (!files.has(url)) {
      const ws = weightsOf.get(url);
      const name = `${slug(family)}-${ws.length > 1 ? `${ws[0]}-${ws[ws.length - 1]}` : ws[0]}${style === "italic" ? "-italic" : ""}-${subset}.woff2`;
      const bin = await get(url, "bin");
      writeFileSync(join(OUT, name), bin);
      files.set(url, name);
      bytes += bin.length;
      manifest.fonts.push({ file: name, family, style, weights: weightsOf.get(url).join(" "), subset, bytes: bin.length, source: url });
      console.log(`${name}: ${bin.length} bytes`);
    }
    css.push(`/* ${family}, ${subset} */\n` + block.replace(url, files.get(url)).replace(/url\(([^)]+)\)/, "url('$1')"));
  }
  const licence = `https://raw.githubusercontent.com/google/fonts/main/ofl/${dir}/OFL.txt`;
  const text = await get(licence);
  const name = `OFL-${slug(family)}.txt`;
  writeFileSync(join(OUT, name), text);
  bytes += Buffer.byteLength(text);
  manifest.licences.push({ file: name, family, bytes: Buffer.byteLength(text), source: licence });
  console.log(`${name}: ${Buffer.byteLength(text)} bytes`);
}
writeFileSync(
  join(OUT, "fonts.css"),
  `/* The game's typefaces, from Google Fonts (SIL Open Font License, see OFL-*.txt). Written by tools/fetch-fonts.mjs: do not edit. */\n` +
    css.join("\n") +
    "\n",
);
writeFileSync(join(OUT, "fonts.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`${files.size} font files and ${manifest.licences.length} licences, ${bytes} bytes in all.`);
