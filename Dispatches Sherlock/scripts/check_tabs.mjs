// check_tabs.mjs: opens every panel tab (Baker Street, Company, Board, Map, Calendar) on every scene of a seeded run through each of the eight
// volumes, in jsdom through dist/bundle.js, and fails if the page crashes or logs an error. The UI baseline's player never opens these tabs,
// so a panel that throws (as the Calendar once did, in every case) would otherwise pass every other check.
// Run after a build: npm run build && npm run check:tabs
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const { makeContext } = await import(pathToFileURL(join(ROOT, "../packages/testkit/src/ui-driver.mjs")).href);
const cfg = (await import(pathToFileURL(join(ROOT, "tests/ui.config.mjs")).href)).default;
process.chdir(ROOT);
const bundle = readFileSync("dist/bundle.js", "utf8");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const VOLUMES = ["The Final Problem", "The Return", "The Hound", "The Professor", "The Speckled Band", "A Scandal in Bohemia", "The Blue Carbuncle", "The Red-Headed League"];
const failures = [];
let opened = 0;
for (let book = 0; book < VOLUMES.length; book++) {
  const ctx = makeContext(cfg, bundle, 7 + book);
  if (ctx.failed) throw new Error(ctx.failed);
  await sleep(200);
  await ctx.settle();
  const err = await cfg.setup(ctx, ["Medium"]);
  if (err) throw new Error(err);
  // the shelf: tap the volume twice (to read it, and to open it)
  const volume = () => ctx.buttons().filter((b) => b.classList.contains("group"))[book];
  if (!volume()) throw new Error(`no volume ${book} on the shelf`);
  await ctx.click(volume());
  await ctx.click(volume()); // found again: the first tap re-renders the card
  const policy = {};
  let tabsHere = 0;
  for (let i = 0; i < 90; i++) {
    if (cfg.isEnded(ctx) || cfg.isCrashed(ctx)) break;
    const tabs = ctx.buttons().filter((b) => b.getAttribute("role") === "tab");
    for (const tab of tabs) {
      const name = tab.textContent.trim();
      await ctx.click(tab);
      opened++;
      tabsHere++;
      if (cfg.isCrashed(ctx) || ctx.errors.length) {
        failures.push(`${VOLUMES[book]}: opening ${name} at "${ctx.text().slice(0, 50)}" ${ctx.errors.length ? "logged: " + ctx.errors[0] : "crashed the page"}`);
        break;
      }
      // close it again (a tab is a toggle)
      const again = ctx.buttons().find((b) => b.getAttribute("role") === "tab" && b.textContent.trim() === name);
      if (again) await ctx.click(again);
    }
    if (failures.length) break;
    const b = cfg.choose(ctx, policy);
    if (!b) break;
    await ctx.click(b);
  }
  if (cfg.isCrashed(ctx) && !failures.some((f) => f.startsWith(VOLUMES[book]))) failures.push(`${VOLUMES[book]}: the page crashed while playing`);
  if (book < 4 && tabsHere === 0) failures.push(`${VOLUMES[book]}: no panel tab was ever shown in a major case`);
  ctx.restore();
}
if (failures.length) {
  for (const f of failures) console.error("FAIL: " + f);
  process.exit(1);
}
console.log(`Tabs check passed: ${opened} panels opened across the eight volumes, and none crashed or logged an error.`);
