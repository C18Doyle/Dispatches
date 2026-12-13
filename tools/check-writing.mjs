#!/usr/bin/env node
// check-writing.mjs: enforces the mechanical rules of docs/WRITING.md in on-screen text: no em dashes (rule 1), for a game
// written in British spelling no American spellings (rule 11), and for a game that asks for it the voice rules (rules 5 and 6).
//
// Usage: node tools/check-writing.mjs "<game folder>" [--strict] [--british] [--voice [--colon-ceiling=<percent>]]
// Reads <game>/src (and src/parts), skipping the assembled App.jsx when parts exist. Comments, `attested:` quotation lines, a
// dash that stands alone as a placeholder and a dash that opens a line of text (a quotation's attribution) are not counted.
// --british also reads the words of each prose string (one with a space that reads as text, not CSS or an identifier) for
// American spellings. Proper names keep theirs (Pearl Harbor, the Medal of Honor, a US Armored Division), and a line marked
// "spelling: kept" (an old saved title, say) is skipped. --voice reads the same strings sentence by sentence: it lists the stock
// words, money metaphors and framing phrases in VOICE and any sentence that turns on two colons, and it reports the share of
// sentences that turn on a colon at all. A line marked "voice: kept" (a saved title, a document's real name) is skipped. With
// --colon-ceiling, a share above the ceiling is a finding too: it is a ratchet, lowered as the text improves and never raised.
// Without --strict it only reports; with it, any finding fails the check.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const strict = args.includes("--strict");
const british = args.includes("--british");
const voice = args.includes("--voice");
const ceilingArg = args.find((a) => a.startsWith("--colon-ceiling="));
const colonCeiling = ceilingArg ? Number(ceilingArg.split("=")[1]) : null;
const game = args.find((a) => !a.startsWith("--"));
if (!game) {
  console.error('usage: node tools/check-writing.mjs "<game folder>" [--strict] [--british] [--voice [--colon-ceiling=<percent>]]');
  process.exit(2);
}
const src = path.join(game, "src");
if (!existsSync(src)) {
  console.error("no src folder in " + game);
  process.exit(2);
}
const hasParts = existsSync(path.join(src, "parts"));
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === "assets" || name === "node_modules") continue;
      walk(p);
    } else if (/\.(jsx?|tsx?|mjs)$/.test(name) || (/\.json$/.test(name) && dir.endsWith(path.join("src", "data")))) {
      if (hasParts && dir === src && name === "App.jsx") continue;
      files.push(p);
    }
  }
})(src);

// Rule 11, for a game in British spelling. The American forms the games have used; -ize and -yze words are read by pattern.
const US =
  /\b(armor(s|ed|y|er)?|colors?|colored|colorful|coloring|honor(s|ed|ing|able|ably)?|dishonor(ed|able)?|favor(s|ed|ing|able|ably|ite|ites|itism)?|unfavorabl[ey]|labor(s|ed|ing|er|ers)?|harbor(s|ed|ing)?|behavior(s|al)?|neighbor(s|ing|hood|ly)?|rumor(s|ed)?|vigor|valor|endeavor(s|ed)?|candor|splendor|savior|humor|fervor|vapors?|clamor|ardor|odor|flavor|demeanor|center(s|ed|ing)?|epicenter|theaters?|fibers?|caliber|saber|somber|specter|luster|liters?|kilometers?|millimeters?|centimeters?|maneuver(s|ed|ing|able)?|defense(s|less)?|offenses?|pretense|travel(ed|ing|er|ers)|cancel(ed|ing)|label(ed|ing)|model(ed|ing)|signal(ed|ing)|fuel(ed|ing)|level(ed|ing)|channel(ed|ing)|counsel(ed|ing|or|ors)|quarreled|rival(ed|ing)|equal(ed|ing)|tunneled|funneled|fulfill(s|ment)?|enrollment|skillful(ly)?|willful(ly)?|installments?|jewelry|gray|programs?|skeptic(s|al|ally|ism)?|analyz(e|ed|es|ing)|paralyz(e|ed|ing)|catalogs?|aging|toward|afterward|percent|practic(ed|ing)|artifacts?|acknowledgments?|aluminum|airplanes?|gotten)\b/i;
const IZE = /\b[a-z]+?(iz|yz)(e|es|ed|ing|ation|ations|er|ers|able)\b/i;
const IZE_KEEP = /^(size[sd]?|sizing|undersized|outsized|oversized|prize[sd]?|seize[sd]?|seizing|capsized?|citizens?|belize)$/i;
const KEPT_NAMES = /Pearl Harbor|Medal of Honor|\d+(st|nd|rd|th) Armored|Armored Divisions?|Labor (Party|government)|Victory Program|Western Defense Command|National Defense Research Committee|Self-Defense Forces|Department of Defense|World Holocaust Remembrance Center/g;
function proseOf(line) {
  const out = [];
  for (const m of line.matchAll(/"((?:[^"\\]|\\.)*)"|`([^`]*)`/g)) {
    const s = (m[1] ?? m[2] ?? "").replace(/\$\{[^}]*\}/g, " ");
    if (!/\s/.test(s.trim()) || !/[a-z]{3}/i.test(s)) continue;
    // CSS or code: a string that opens on a declaration ("display: flex; …") or keeps a brace once {placeholders} are set aside.
    // Prose with a label and a semicolon ("Contact: Hood; she sank") is still read.
    if (/^\s*[a-z-]+\s*:\s*[^;]*;/.test(s) || /[{}]/.test(s.replace(/\{[^{}]*(\{[^{}]*\}[^{}]*)*\}/g, ""))) continue;
    if (/(\d(px|rem|em|vh|vw|ms)\b|rgba?\(|var\(--|gradient\(|cubic-bezier\()/.test(s) && !/[a-z][.!?]\s+[A-Z]/.test(s)) continue; // a CSS value
    const tokens = s.trim().split(/\s+/);
    if (!/[A-Z']/.test(s) && tokens.length < 5) continue;
    // a list of CSS classes (Tailwind's text-center, transition-colors): mostly hyphenated or prefixed tokens, no sentence
    const classy = tokens.filter((w) => /^[a-z0-9]+([-:/[\].%#][a-z0-9[\].%#/-]*)+$/.test(w) || /^(flex|grid|block|inline|hidden|relative|absolute|fixed|sticky|rounded|shadow|uppercase|lowercase|italic|underline|truncate|border|transition|outline|ring|grow|shrink|container|antialiased|invisible|visible)$/.test(w));
    if (classy.length / tokens.length >= 0.6) continue;
    out.push(s);
  }
  return out;
}
const american = [];

// Rules 5 and 6, for a game that asks for --voice. None of these has a literal use in the games' text; a line that must keep one
// (a saved title, a document's real name) is marked "voice: kept". Hitler's political testament is a document, and is let be.
const VOICE = [
  [/\b(tapestry|pivotal|sobering|delv(e|es|ed|ing)|nuanced|intricate|ever-evolving|underscor(e|es|ed|ing)|stark(ly)?|unprecedented)\b|(?<!political )\btestament\b/i, "stock word"],
  [/\b(double-edged sword|delicate balance|sealed (its|his|her|their) fate|hung in the balance|hangs in the balance)\b/i, "stock phrase"],
  [/\b(precisely|squarely|essentially|arguably|ultimately|fundamentally|crucially|crucial|notably|undeniably|inevitably|tellingly|profound(ly)?|paramount|inherently)\b/i, "stock adverb"],
  [/\b(gambl(e|es|ed|ing|ers?)|wager(s|ed)?|bets?|betting|pays off|paid off|payoffs?|ledgers?|arithmetic|dividends?|balance sheet|down payment|bankroll|cash(ed)? in)\b/i, "money or gambling metaphor"],
  [/\bthe (real|true|actual|deeper|central|underlying|honest) (question|point|problem|lesson|answer|issue|test)\b|\bthe question (is|now is|here is|becomes|became) (whether|not|how|what|why)\b|\b(it is|it's) worth (noting|remembering|stressing|recalling)\b|\b(cuts?|runs?|ran) both ways\b|\bwhat matters\b|\bin the end\b/i, "framing"],
  [/\b(this|the) branch\b/i, "the game talking about itself"],
];
// A colon that turns a sentence ("The plan was bold: Halder knew it."), not one after a short label that opens it ("Contact:").
const PIVOT = /[a-z0-9)'’”]: [A-Za-z‘'“]/g;
function pivots(sentence) {
  let n = 0;
  for (const m of sentence.matchAll(PIVOT)) {
    const before = sentence.slice(0, m.index + 1).trim();
    if (before.split(/\s+/).length <= 2 && /^[A-Z]/.test(before) && !/[.,;]/.test(before)) continue;
    n++;
  }
  return n;
}
const sentencesOf = (s) =>
  s
    .split(/\\n/)
    .flatMap((p) => p.split(/(?<=[.!?]['’”)]?)\s+(?=[A-Z‘'“(])/))
    .map((x) => x.trim())
    .filter((x) => /[a-z]{3}/i.test(x));
const voiceFound = [];
let voiceSentences = 0;
let voiceColons = 0;

const found = [];
for (const f of files) {
  readFileSync(f, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (british && !/spelling: kept/.test(line)) {
        const t0 = line.trim();
        if (!(t0.startsWith("//") || t0.startsWith("*") || t0.startsWith("/*") || /attested:/.test(line))) {
          for (const s of proseOf(line)) {
            const words = s.replace(KEPT_NAMES, " ").replace(/\{(\w+)(, (plural|select|selectordinal),)?/g, " ");
            const hit = words.match(US) || (words.match(new RegExp(IZE.source, "gi")) || []).filter((w) => !IZE_KEEP.test(w) && !/[a-z][A-Z]/.test(w))[0];
            const meters = words.match(/\d[\d,.]*\s?-?meters?\b/);
            const word = hit ? (Array.isArray(hit) ? hit[0] : hit) : meters ? meters[0] : null;
            if (word) {
              american.push(`${f}:${i + 1}: "${word}" in ${t0.slice(0, 100)}`);
              break;
            }
          }
        }
      }
      if (voice && !/voice: kept/.test(line)) {
        const t0 = line.trim();
        if (!(t0.startsWith("//") || t0.startsWith("*") || t0.startsWith("/*") || /attested:/.test(line))) {
          for (const s of proseOf(line)) {
            for (const sentence of sentencesOf(s)) {
              voiceSentences++;
              const turns = pivots(sentence);
              if (turns) voiceColons++;
              const rule = VOICE.find(([re]) => re.test(sentence));
              if (rule) voiceFound.push(`${f}:${i + 1}: ${rule[1]} "${sentence.match(rule[0])[0]}" in ${sentence.slice(0, 100)}`);
              else if (turns >= 2) voiceFound.push(`${f}:${i + 1}: two colons in ${sentence.slice(0, 100)}`);
            }
          }
        }
      }
      if (!line.includes("—")) return;
      const t = line.trim();
      if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*") || /attested:/.test(line)) return;
      let code = line;
      const ci = line.lastIndexOf(" // ");
      if (ci > 0) {
        const prefix = line.slice(0, ci);
        if ((prefix.match(/"/g) || []).length % 2 === 0 && (prefix.match(/`/g) || []).length % 2 === 0) code = prefix;
      }
      for (const m of code.matchAll(/—/g)) {
        const before = m.index > 0 ? code[m.index - 1] : "";
        const after = m.index + 1 < code.length ? code[m.index + 1] : "";
        const lead = code.slice(0, m.index).trim();
        if (lead === "" || before === ">" || (/["'`(\[>]/.test(before) && /["'`)\]<{]/.test(after))) continue;
        found.push(`${f}:${i + 1}: ${t.slice(0, 120)}`);
        break;
      }
    });
}
let failed = false;
if (found.length) {
  console.log(found.slice(0, 40).join("\n"));
  console.log(`\n${found.length} line(s) with an em dash in on-screen text (docs/WRITING.md, rule 1).`);
  failed = true;
} else {
  console.log("Writing check: no em dashes in on-screen text.");
}
if (british) {
  if (american.length) {
    console.log(american.slice(0, 40).join("\n"));
    console.log(`\n${american.length} line(s) with an American spelling in on-screen text (docs/WRITING.md, rule 11: this game is British).`);
    failed = true;
  } else {
    console.log("Writing check: British spelling throughout the on-screen text.");
  }
}
if (voice) {
  if (voiceFound.length) {
    console.log(voiceFound.slice(0, 40).join("\n"));
    console.log(`\n${voiceFound.length} sentence(s) against the voice rules in on-screen text (docs/WRITING.md, rules 5 and 6).`);
    failed = true;
  } else {
    console.log("Writing check: no stock words, money metaphors or two-colon sentences in on-screen text.");
  }
  const share = voiceSentences ? (100 * voiceColons) / voiceSentences : 0;
  const ceiling = colonCeiling == null ? "" : `, ceiling ${colonCeiling}%`;
  console.log(`Writing check: ${voiceColons} of ${voiceSentences} sentences (${share.toFixed(1)}%) turn on a colon${ceiling}.`);
  if (colonCeiling != null && share > colonCeiling) {
    console.log("That is above the ceiling: write the colon pivots as two sentences (docs/WRITING.md, rule 5).");
    failed = true;
  }
}
if (failed && strict) process.exit(1);
