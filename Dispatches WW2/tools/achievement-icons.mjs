#!/usr/bin/env node
// Draws the Steam achievement icons (steam/icons/<api>.jpg and <api>_locked.jpg, 256 x 256) from the game's achievement list (part 45,
// ACHIEVEMENTS), in the look of the game's papers: a sheet on the desk, an office's stamp in the command's colour, a motif in ink.
//
//   node tools/achievement-icons.mjs                  write the 38 pairs
//   node tools/achievement-icons.mjs --sheet <file>   also write a contact sheet of every pair, for review
//
// Steamworks asks for square icons, 256 x 256 recommended and 64 x 64 at least, and accepts JPG; it can make the locked icon itself, but a
// drawn one reads better in the grey list of locked achievements (docs/STEAM.md). Every motif is drawn to read at 64 x 64, and none
// uses words a player would need to translate: the stamps carry the offices' own names, the numbers are numbers.
// The stamps and labels are set in the game's own typefaces (assets/fonts, from tools/fetch-fonts.mjs), embedded in each page; the laurel's
// numeral is Georgia, the system's.
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(ROOT, "package.json"));
const esbuild = require("esbuild");
const { chromium } = require("playwright");
const { loadFromJsx } = await import(pathToFileURL(join(ROOT, "../packages/testkit/src/load-campaigns.mjs")).href);
const { ACHIEVEMENTS, CAMPAIGNS } = loadFromJsx(esbuild, join(ROOT, "src/App.jsx"), ["ACHIEVEMENTS"]);
const sheetAt = process.argv.includes("--sheet") ? process.argv[process.argv.indexOf("--sheet") + 1] : null;
const OUT = join(ROOT, "steam/icons");

const INK = "#231f1a";
const PAPER = "#f4eee0";
const MANILA = "#dcc48e";
// The game's typefaces, embedded as data so the page needs nothing but itself.
const fontFace = (family, weight, file) =>
  `@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(join(ROOT, "assets/fonts", file)).toString("base64")}) format('woff2')}`;
const FONT_CSS = fontFace("Oswald", "400 700", "oswald-400-700-latin.woff2") + fontFace("Courier Prime", "400", "courier-prime-400-latin.woff2");
const STAMP_FONT = "'Oswald','Bahnschrift','Arial Narrow',sans-serif";
const TYPE_FONT = "'Courier Prime','Courier New',monospace";
const A = Object.fromEntries(["german", "soviet", "italy", "japan", "british", "american"].map((c) => [c, CAMPAIGNS[c].accent]));
const RED = "#8a2f1f";
const GOLD = "#b08d3f";

// ---- pieces, in the 232 x 232 space of the sheet ----
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
/** An office's stamp: a double-ruled box, the text in one or two lines, a little uneven where the ink did not take. */
function stamp(lines, color, { cx = 116, cy = 112, w = 170, h = 74, rot = -4, size = 40, ring = false } = {}) {
  const ls = [].concat(lines);
  const lh = size * 0.98;
  const top = cy - ((ls.length - 1) * lh) / 2 + size * 0.36;
  const box = ring
    ? `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="10" fill="none" stroke="${color}" stroke-width="7"/><rect x="${cx - w / 2 + 8}" y="${cy - h / 2 + 8}" width="${w - 16}" height="${h - 16}" rx="5" fill="none" stroke="${color}" stroke-width="2.5"/>`
    : `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="4" fill="none" stroke="${color}" stroke-width="6"/><rect x="${cx - w / 2 + 7}" y="${cy - h / 2 + 7}" width="${w - 14}" height="${h - 14}" fill="none" stroke="${color}" stroke-width="2"/>`;
  const text = ls.map((l, i) => `<text x="${cx}" y="${top + i * lh}" text-anchor="middle" font-family="${STAMP_FONT}" font-weight="700" font-size="${size}" letter-spacing="1.5" fill="${color}">${esc(l)}</text>`).join("");
  return `<g transform="rotate(${rot} ${cx} ${cy})" filter="url(#ink)" opacity="0.92">${box}${text}</g>`;
}
/** A manila folder, closed. */
function folder(x = 36, y = 48, w = 160, h = 118, fill = MANILA) {
  return `<path d="M${x} ${y + 10} h${w * 0.34} l10 -12 h${w * 0.66 - 10} v${h} h-${w} z" fill="#c9ae74" stroke="#8a7340" stroke-width="3"/>
    <rect x="${x}" y="${y + 18}" width="${w}" height="${h - 8}" rx="3" fill="${fill}" stroke="#8a7340" stroke-width="3"/>
    <line x1="${x + 14}" y1="${y + 36}" x2="${x + w - 14}" y2="${y + 36}" stroke="#a88f58" stroke-width="2"/>`;
}
/** The big figure at the foot of the sheet. */
const label = (s, color = INK, size = 46, y = 204, font = STAMP_FONT) => `<text x="116" y="${y}" text-anchor="middle" font-family="${font}" font-weight="700" font-size="${size}" letter-spacing="1" fill="${color}">${esc(s)}</text>`;
const star = (cx, cy, r, fill) => {
  const p = [];
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.42 : r;
    p.push(`${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${p.join(" ")}" fill="${fill}"/>`;
};
/** A closed book, its spine in the office's colour and its seal on the cover. */
function book(seal, color, size = 34) {
  return `<g><rect x="54" y="26" width="132" height="150" rx="6" fill="${color}" stroke="${INK}" stroke-width="3"/>
    <rect x="54" y="26" width="20" height="150" rx="4" fill="${INK}" opacity="0.35"/>
    <rect x="62" y="172" width="122" height="10" fill="${PAPER}" stroke="${INK}" stroke-width="2"/>
    <rect x="86" y="56" width="86" height="56" fill="none" stroke="${GOLD}" stroke-width="3"/>
    <text x="129" y="${84 + size * 0.36}" text-anchor="middle" font-family="${STAMP_FONT}" font-weight="700" font-size="${size}" fill="${GOLD}">${esc(seal)}</text>
    <path d="M96 136 h66 M96 148 h66" stroke="${GOLD}" stroke-width="3" opacity="0.8"/></g>`;
}

// ---- one motif per achievement ----
const fileClosed = (seal, color, opts) => () => folder() + stamp(seal, color, opts);
const endings = (n) => () =>
  `<rect x="58" y="22" width="124" height="96" rx="3" fill="#cdb47c" stroke="#8a7340" stroke-width="3" transform="rotate(-8 120 70)"/>
   <rect x="54" y="30" width="124" height="96" rx="3" fill="#d6bd84" stroke="#8a7340" stroke-width="3" transform="rotate(5 116 78)"/>
   <rect x="50" y="38" width="132" height="100" rx="3" fill="${MANILA}" stroke="#8a7340" stroke-width="3"/>
   <path d="M66 62 h100 M66 78 h100 M66 94 h70" stroke="#a88f58" stroke-width="3"/>` +
  label(String(n), RED, n >= 100 ? 64 : 72, 206);
const MOTIFS = {
  FILE_CLOSED_OKW: fileClosed("OKW", A.german, { rot: -4, size: 50, w: 150 }),
  FILE_CLOSED_STAVKA: fileClosed("STAVKA", A.soviet, { rot: -2, size: 42, w: 172, ring: true }),
  FILE_CLOSED_COMANDO_SUPREMO: fileClosed(["COMANDO", "SUPREMO"], A.italy, { rot: -7, size: 32, w: 172, h: 92 }),
  FILE_CLOSED_IGHQ: fileClosed("IGHQ", A.japan, { rot: -3, size: 50, w: 150 }),
  FILE_CLOSED_WAR_CABINET: fileClosed(["WAR", "CABINET"], A.british, { rot: -1, size: 34, w: 160, h: 92 }),
  FILE_CLOSED_JOINT_CHIEFS: fileClosed(["JOINT", "CHIEFS"], A.american, { rot: -2, size: 34, w: 160, h: 92 }),
  ENDINGS_25: endings(25),
  ENDINGS_50: endings(50),
  ENDINGS_100: endings(100),
  // The purist stamp: the briefing read alone, no odds and no record mark; a ruled sheet and a plain seal.
  PURIST: () =>
    `<rect x="44" y="22" width="144" height="168" fill="#fbf8f0" stroke="${INK}" stroke-width="2.5"/>` +
    [52, 70, 88, 106, 124, 142, 160].map((y) => `<line x1="58" y1="${y}" x2="174" y2="${y}" stroke="#9a9a9a" stroke-width="2"/>`).join("") +
    `<circle cx="116" cy="112" r="50" fill="none" stroke="${INK}" stroke-width="7" filter="url(#ink)"/><circle cx="116" cy="112" r="38" fill="none" stroke="${INK}" stroke-width="2.5" filter="url(#ink)"/>` +
    star(116, 112, 24, INK),
  // The hard chair: a straight-backed chair under a bare bulb.
  HARD_MODE: () =>
    `<line x1="116" y1="0" x2="116" y2="30" stroke="${INK}" stroke-width="3"/><circle cx="116" cy="40" r="12" fill="#f1d27a" stroke="${INK}" stroke-width="3"/>
     <path d="M116 52 L60 190 M116 52 L172 190" stroke="#f1d27a" stroke-width="2" opacity="0.6"/>
     <g fill="#5a3b22" stroke="${INK}" stroke-width="3"><rect x="82" y="70" width="12" height="122"/><rect x="82" y="70" width="58" height="12"/><rect x="82" y="96" width="58" height="10"/>
     <rect x="76" y="128" width="84" height="14"/><rect x="146" y="128" width="12" height="64"/><rect x="82" y="128" width="12" height="64"/></g>`,
  // General: a shoulder board with four stars.
  RANK_GENERAL: () =>
    `<path d="M20 62 h160 a32 32 0 0 1 0 84 h-160 z" fill="#4b5a36" stroke="${INK}" stroke-width="4"/><circle cx="184" cy="104" r="9" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>` +
    [44, 82, 120, 158].map((x) => star(x - 4, 104, 20, GOLD)).join(""),
  // The Historical Officer: the record's ledger, the historical column ticked.
  OBJ_HISTORIAN: () =>
    `<rect x="30" y="24" width="172" height="124" fill="#fbf8f0" stroke="${INK}" stroke-width="3"/><line x1="116" y1="24" x2="116" y2="148" stroke="${INK}" stroke-width="3"/>` +
    [48, 70, 92, 114].map((y) => `<line x1="40" y1="${y}" x2="106" y2="${y}" stroke="#9a9a9a" stroke-width="3"/><path d="M128 ${y - 6} l8 8 l16 -16" fill="none" stroke="${A.british}" stroke-width="5"/>`).join("") +
    label("90%", INK, 50),
  // Better Than OKW: the record's bar, and a taller one.
  OBJ_BETTER_THAN_OKW: () =>
    `<line x1="34" y1="150" x2="198" y2="150" stroke="${INK}" stroke-width="4"/><rect x="58" y="88" width="44" height="62" fill="#9a9a9a" stroke="${INK}" stroke-width="3"/>
     <rect x="128" y="42" width="44" height="108" fill="${A.british}" stroke="${INK}" stroke-width="3"/><path d="M150 18 l-16 18 h32 z" fill="${A.british}"/>` + label("60%", INK, 50),
  // The Long Defence: a shield and the month it held to.
  OBJ_LONG_DEFENSE: () =>
    `<path d="M116 18 L176 40 V96 C176 136 148 160 116 174 C84 160 56 136 56 96 V40 Z" fill="${A.german}" stroke="${INK}" stroke-width="4"/>
     <path d="M116 34 L162 51 V96 C162 126 142 146 116 158 C90 146 70 126 70 96 V51 Z" fill="none" stroke="${PAPER}" stroke-width="3" opacity="0.7"/>
     <path d="M116 34 V158" stroke="${PAPER}" stroke-width="3" opacity="0.7"/>` + label("10.1945", INK, 40),
  // The Army Preserved: a helmet, and the Manpower it kept.
  OBJ_ARMY_PRESERVED: () =>
    `<path d="M48 132 C48 70 84 42 116 42 C148 42 184 70 184 132 Z" fill="#5d6a48" stroke="${INK}" stroke-width="4"/><rect x="36" y="128" width="160" height="14" rx="6" fill="#4a5638" stroke="${INK}" stroke-width="3"/>
     <path d="M76 84 C90 64 104 58 116 58" fill="none" stroke="#8b9870" stroke-width="5"/>` + label("+4", A.british, 56, 204),
  // Relieved of Command: a shoulder board torn through.
  OBJ_RELIEVED: () =>
    `<g transform="rotate(-10 116 100)"><path d="M30 70 h80 l8 14 l-10 12 l12 12 l-8 22 h-82 z" fill="#4b5a36" stroke="${INK}" stroke-width="3"/>
     <path d="M130 70 h58 a20 20 0 0 1 0 60 h-56 l8 -22 l-12 -12 l10 -12 z" fill="#4b5a36" stroke="${INK}" stroke-width="3" transform="translate(14 10) rotate(8 160 100)"/></g>` +
    star(70, 92, 13, GOLD) + star(178, 112, 13, GOLD) + stamp("✕", RED, { cx: 116, cy: 178, w: 64, h: 44, size: 36, rot: 0 }),
  // The War That Never Went East: a compass whose east is struck out.
  OBJ_NEVER_EAST: () =>
    `<circle cx="116" cy="104" r="76" fill="#fbf8f0" stroke="${INK}" stroke-width="4"/><circle cx="116" cy="104" r="64" fill="none" stroke="${INK}" stroke-width="1.5"/>
     <path d="M116 34 L128 104 L116 174 L104 104 Z" fill="${INK}"/><path d="M46 104 L116 92 L186 104 L116 116 Z" fill="#7a7a7a"/>
     <text x="116" y="62" text-anchor="middle" font-family="${STAMP_FONT}" font-weight="700" font-size="22" fill="${INK}">N</text>
     <path d="M156 64 L216 144 M216 64 L156 144" stroke="${RED}" stroke-width="12" stroke-linecap="round"/>`,
  // The Untouched Army: a coastal fortress under snow.
  OBJ_UNTOUCHED_ARMY: () =>
    `<path d="M20 170 Q60 150 90 166 T160 160 T216 168 V190 H20 Z" fill="#6f8aa3"/>
     <path d="M62 170 V86 h20 v-16 h16 v16 h20 v-16 h16 v16 h20 v-16 h16 v16 h0 V170 Z" fill="#7d776c" stroke="${INK}" stroke-width="4"/>
     <path d="M62 86 h108" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/><rect x="104" y="128" width="24" height="42" rx="12" fill="${INK}"/>
     <rect x="80" y="104" width="10" height="14" fill="${INK}"/><rect x="142" y="104" width="10" height="14" fill="${INK}"/>`,
  // Against the Odds: two dice and the odds they beat.
  OBJ_AGAINST_ODDS: () => {
    const die = (x, y, rot, pips) =>
      `<g transform="rotate(${rot} ${x + 34} ${y + 34})"><rect x="${x}" y="${y}" width="68" height="68" rx="12" fill="#fbf8f0" stroke="${INK}" stroke-width="4"/>${pips.map(([px, py]) => `<circle cx="${x + px}" cy="${y + py}" r="7" fill="${INK}"/>`).join("")}</g>`;
    return die(44, 40, -12, [[34, 34]]) + die(120, 56, 10, [[18, 18], [50, 18], [18, 34], [50, 34], [18, 50], [50, 50]]) + label("<5%", RED, 50);
  },
  // Iron Will: an anvil and its sparks.
  OBJ_IRON_WILL: () =>
    `<path d="M40 84 h132 c10 0 22 8 30 20 c-20 0 -34 4 -46 14 v20 h-28 l14 30 h-76 l14 -30 h-28 v-20 c-8 -10 -12 -20 -12 -34 z" fill="#5a5d61" stroke="${INK}" stroke-width="4"/>
     <path d="M48 92 h120" stroke="#8d9196" stroke-width="5"/>` +
    [[100, 54, -30], [124, 46, 0], [148, 56, 30], [86, 66, -55], [162, 68, 55]].map(([x, y, r]) => `<line x1="${x}" y1="${y}" x2="${x + 10 * Math.sin((r * Math.PI) / 180)}" y2="${y - 16}" stroke="#e0a030" stroke-width="5" stroke-linecap="round"/>`).join(""),
  // The Quiet Heresies: five defiances, tallied in red pencil.
  OBJ_QUIET_HERESIES: () =>
    `<rect x="40" y="26" width="152" height="130" fill="#fbf8f0" stroke="${INK}" stroke-width="3"/>` +
    [70, 92, 114, 136].map((x) => `<line x1="${x}" y1="52" x2="${x - 6}" y2="132" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>`).join("") +
    `<line x1="52" y1="118" x2="160" y2="62" stroke="${RED}" stroke-width="8" stroke-linecap="round"/>` + label("0/5", INK, 50),
  // Survived the Terror: the file the NKVD kept, closed with nothing in it.
  OBJ_SURVIVED_THE_TERROR: () => folder() + star(116, 106, 30, RED) + `<path d="M80 150 l22 20 l52 -56" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" filter="url(#ink)"/>`,
  // Recalled to Moscow: a ticket east, the arrow turned back.
  OBJ_RECALLED: () =>
    `<path d="M26 66 h180 v20 a12 12 0 0 0 0 24 v20 h-180 v-20 a12 12 0 0 0 0 -24 z" fill="#e8d9b4" stroke="${INK}" stroke-width="3"/>
     <line x1="160" y1="70" x2="160" y2="126" stroke="${INK}" stroke-width="2" stroke-dasharray="6 5"/>` +
    star(184, 98, 16, RED) + `<path d="M140 98 H54 m18 -18 l-20 18 l20 18" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` +
    stamp("NKVD", RED, { cx: 116, cy: 172, w: 116, h: 46, size: 30, rot: -6 }),
  // The Grand Alliance: three rings, the three capitals' colours.
  OBJ_GRAND_ALLIANCE: () =>
    `<g fill="none" stroke-width="12"><circle cx="82" cy="86" r="38" stroke="${A.british}"/><circle cx="150" cy="86" r="38" stroke="${A.american}"/><circle cx="116" cy="138" r="38" stroke="${A.soviet}"/></g>` +
    label("+3", INK, 44, 210),
  // Paper Over the Cracks: a sheet split and taped back together.
  OBJ_PAPERS_OVER_CRACKS: () =>
    `<path d="M42 24 h148 v150 h-148 z" fill="#fbf8f0" stroke="${INK}" stroke-width="3"/>
     <path d="M110 24 l-10 30 l16 22 l-14 28 l18 26 l-8 24 l6 20" fill="none" stroke="${INK}" stroke-width="4"/>
     <rect x="64" y="54" width="96" height="24" fill="#e3cf8e" opacity="0.85" transform="rotate(-14 112 66)"/><rect x="66" y="118" width="96" height="24" fill="#e3cf8e" opacity="0.85" transform="rotate(12 114 130)"/>` +
    label("−4", RED, 50, 212),
  // Rome Acts Alone: a laurel round a single figure.
  OBJ_ROME_ACTS_ALONE: () => {
    const leaves = [];
    // Two branches up the sides, open at the top, tied at the foot.
    for (let i = 0; i < 7; i++) {
      const a = (Math.PI * (115 + i * 22)) / 180;
      const b = (Math.PI * (65 - i * 22)) / 180;
      for (const t of [a, b]) leaves.push(`<ellipse cx="${116 + 70 * Math.cos(t)}" cy="${100 + 70 * Math.sin(t)}" rx="15" ry="7" fill="#5f7a3a" stroke="${INK}" stroke-width="2" transform="rotate(${(t * 180) / Math.PI + 90} ${116 + 70 * Math.cos(t)} ${100 + 70 * Math.sin(t)})"/>`);
    }
    return leaves.join("") + `<text x="116" y="128" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-weight="700" font-size="84" fill="${A.italy}">I</text>`;
  },
  // Case Achse, Early: Achse is German for axle, and this one has broken.
  OBJ_SUPERSEDED_BY_BERLIN: () => {
    const wheel = (cx, cy) =>
      `<circle cx="${cx}" cy="${cy}" r="36" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="${cx}" cy="${cy}" r="8" fill="${INK}"/>` +
      [0, 45, 90, 135].map((d) => `<line x1="${cx - 36 * Math.cos((d * Math.PI) / 180)}" y1="${cy - 36 * Math.sin((d * Math.PI) / 180)}" x2="${cx + 36 * Math.cos((d * Math.PI) / 180)}" y2="${cy + 36 * Math.sin((d * Math.PI) / 180)}" stroke="${INK}" stroke-width="4"/>`).join("");
    return wheel(54, 116) + wheel(178, 116) + `<path d="M62 112 h46 l6 -8 l-4 10 l6 -2" fill="none" stroke="${A.italy}" stroke-width="10" stroke-linejoin="round"/><path d="M170 120 h-46 l-6 8 l4 -10 l-6 2" fill="none" stroke="${A.italy}" stroke-width="10" stroke-linejoin="round"/>`;
  },
  OBJ_GERMAN_HISTORIAN: () => book("OKW", A.german),
  OBJ_SOVIET_HISTORIAN: () => book("STAVKA", A.soviet, 26),
  OBJ_ALLIED_HISTORIAN: () => book("SHAEF", A.british, 28),
  OBJ_ITALIAN_HISTORIAN: () => book("C.S.", A.italy, 36),
  // The Kuibyshev Lesson: a capital taken, and a government already gone east.
  OBJ_MOSCOW: () =>
    `<path d="M70 170 V112 h92 V170 Z" fill="#b9a27a" stroke="${INK}" stroke-width="4"/><path d="M116 30 C140 56 150 70 150 86 C150 104 134 112 116 112 C98 112 82 104 82 86 C82 70 92 56 116 30 Z" fill="${A.soviet}" stroke="${INK}" stroke-width="4"/>
     <line x1="116" y1="12" x2="116" y2="30" stroke="${INK}" stroke-width="4"/><rect x="104" y="136" width="24" height="34" rx="12" fill="${INK}"/>
     <path d="M166 150 H212 m-14 -14 l14 14 l-14 14" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  // The Speculative File: the game's own mark for what the evidence does not support.
  OBJ_SPECULATIVE_FILE: () => folder() + `<path d="M116 64 L166 152 H66 Z" fill="#f1c84b" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><rect x="110" y="90" width="12" height="34" rx="4" fill="${INK}"/><circle cx="116" cy="138" r="7" fill="${INK}"/>`,
  // Ahead of History: the calendar torn off at a year the war did not end in.
  OBJ_AHEAD_OF_HISTORY: () =>
    `<rect x="52" y="34" width="128" height="140" rx="6" fill="#fbf8f0" stroke="${INK}" stroke-width="4"/><rect x="52" y="34" width="128" height="36" rx="6" fill="${RED}" stroke="${INK}" stroke-width="4"/>
     <circle cx="84" cy="34" r="6" fill="${INK}"/><circle cx="148" cy="34" r="6" fill="${INK}"/>
     <text x="116" y="140" text-anchor="middle" font-family="${STAMP_FONT}" font-weight="700" font-size="56" fill="${INK}">1944</text>
     <path d="M176 166 l20 -6 l-6 22" fill="#e9dfc6" stroke="${INK}" stroke-width="3"/>`,
  // Banked and Spent: a strongbox, opened.
  OBJ_BANKED_AND_SPENT: () =>
    `<path d="M48 92 h136 v74 h-136 z" fill="#6b5b3e" stroke="${INK}" stroke-width="4"/><path d="M48 92 l14 -40 h108 l14 40" fill="#85714d" stroke="${INK}" stroke-width="4"/>
     <rect x="104" y="112" width="24" height="30" rx="4" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><circle cx="116" cy="124" r="4" fill="${INK}"/>` +
    [[78, 46], [116, 36], [154, 46]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="7" fill="${GOLD}" stroke="${INK}" stroke-width="3"/>`).join("") + label("+", A.british, 52, 206),
  // The Position Held: the terms on the table, unsigned, struck out.
  OBJ_CASABLANCA_HELD: () =>
    `<rect x="48" y="22" width="136" height="164" fill="#fbf8f0" stroke="${INK}" stroke-width="3"/>` +
    [46, 62, 78, 94, 110].map((y) => `<line x1="62" y1="${y}" x2="170" y2="${y}" stroke="#9a9a9a" stroke-width="3"/>`).join("") +
    `<line x1="94" y1="156" x2="170" y2="156" stroke="${INK}" stroke-width="3"/><path d="M62 52 L170 160 M170 52 L62 160" stroke="${RED}" stroke-width="12" stroke-linecap="round" opacity="0.9" filter="url(#ink)"/>`,
  // Every Chair: the six chairs round the table, each in its office's colour.
  OBJ_THREE_COMMANDS: () =>
    `<circle cx="116" cy="104" r="44" fill="#7a5a3a" stroke="${INK}" stroke-width="4"/>` +
    ["german", "soviet", "italy", "japan", "british", "american"]
      .map((c, i) => {
        const t = (Math.PI / 3) * i - Math.PI / 2;
        const x = 116 + 74 * Math.cos(t);
        const y = 104 + 74 * Math.sin(t);
        return `<rect x="${x - 17}" y="${y - 17}" width="34" height="34" rx="5" fill="${A[c]}" stroke="${INK}" stroke-width="3" transform="rotate(${(t * 180) / Math.PI + 90} ${x} ${y})"/>`;
      })
      .join(""),
};

/** The whole icon: the desk, the sheet, the motif. */
function page(motif, locked) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    ${FONT_CSS}
    html,body{margin:0;width:256px;height:256px;overflow:hidden;background:#1c1a17}
    body{${locked ? "filter:grayscale(1) brightness(.62) contrast(.92);" : ""}}
    svg{display:block}
  </style></head><body>
  <svg width="256" height="256" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="ink" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>
        <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.75" result="m"/>
        <feComposite in="SourceGraphic" in2="m" operator="in"/>
      </filter>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="1" seed="2"/><feColorMatrix type="saturate" values="0"/></filter>
      <radialGradient id="age" cx="50%" cy="45%" r="70%"><stop offset="60%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#5a4320" stop-opacity="0.22"/></radialGradient>
    </defs>
    <rect x="12" y="12" width="232" height="232" rx="5" fill="${PAPER}"/>
    <rect x="12" y="12" width="232" height="232" rx="5" filter="url(#grain)" opacity="0.07"/>
    <rect x="12" y="12" width="232" height="232" rx="5" fill="url(#age)"/>
    <g transform="translate(12 12)">${motif}</g>
    <rect x="12" y="12" width="232" height="232" rx="5" fill="none" stroke="#00000055" stroke-width="2"/>
  </svg></body></html>`;
}

const missing = ACHIEVEMENTS.filter((a) => !MOTIFS[a.api]).map((a) => a.api);
const extra = Object.keys(MOTIFS).filter((k) => !ACHIEVEMENTS.some((a) => a.api === k));
if (missing.length || extra.length) {
  console.error(`achievement-icons: no motif for ${missing.join(", ") || "-"}; motifs for no achievement: ${extra.join(", ") || "-"}`);
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 256, height: 256 }, deviceScaleFactor: 1 });
for (const a of ACHIEVEMENTS) {
  for (const locked of [false, true]) {
    await tab.setContent(page(MOTIFS[a.api](), locked));
    await tab.evaluate(() => Promise.all([document.fonts.load("700 40px Oswald"), document.fonts.load("400 40px 'Courier Prime'")]).then(() => document.fonts.ready));
    const file = join(OUT, `${a.api.toLowerCase()}${locked ? "_locked" : ""}.jpg`);
    writeFileSync(file, await tab.screenshot({ type: "jpeg", quality: 92 }));
  }
}
if (sheetAt) {
  // The contact sheet: each pair at full size and at 64 x 64, the size Steam shows most often, with the English name.
  const cells = ACHIEVEMENTS.map((a) => {
    const f = (l) => "data:image/jpeg;base64," + readFileSync(join(OUT, `${a.api.toLowerCase()}${l ? "_locked" : ""}.jpg`)).toString("base64");
    return `<div class="c"><img src="${f(false)}" width="128"><img src="${f(true)}" width="128"><div class="s"><img src="${f(false)}" width="64"><img src="${f(true)}" width="64"></div><b>${esc(a.name)}</b><i>${esc(a.api)}</i></div>`;
  }).join("");
  await tab.setViewportSize({ width: 1500, height: 900 });
  await tab.setContent(`<!doctype html><html><head><meta charset="utf-8"><style>
    body{margin:0;padding:18px;background:#2a2723;font:13px 'Segoe UI',sans-serif;color:#eee}
    h1{font-size:18px;margin:0 0 12px} .g{display:grid;grid-template-columns:repeat(5,1fr);gap:14px}
    .c{background:#36322d;padding:8px;border-radius:4px} .c img{margin-right:4px;vertical-align:top} .s{margin-top:4px}
    b{display:block;margin-top:4px} i{display:block;color:#aaa;font-size:11px;font-style:normal}
  </style></head><body><h1>Dispatches WW2: achievement icons (unlocked, locked; 128 px and 64 px)</h1><div class="g">${cells}</div></body></html>`);
  await tab.waitForLoadState("load");
  writeFileSync(sheetAt, await tab.screenshot({ type: "png", fullPage: true }));
}
await browser.close();
console.log(`achievement-icons: ${ACHIEVEMENTS.length} pairs written to steam/icons${sheetAt ? `, contact sheet at ${sheetAt}` : ""}`);
