// The game's own rules in Node, for the balance report (tools/balance.mjs) and the order checks (tools/check-orders.mjs).
//
// loadGame() builds src/rules.ts, src/effort.ts, src/command.ts and src/rivals.ts for Node and evaluates the assembled src/App.jsx with
// them in scope, so a report is resolved, kept playable, strained and styled, and an order applied, by the same functions the page uses.
// playFile() steps one file as proceed() and chooseOption() in part 50 do:
//   resolveNode -> playableStage (one order kept open where the rules say so) -> strainStage (a short meter moves a contested order's odds
//   toward its worst outcome) -> styleStage -> resolveChoice (flags, adviser trust, the meters' strands, the mode's ceilings, arrears below
//   the floor) -> nextPosition (a hard mode's ceiling ends the file) -> compositeNext for the British and American commands -> on arriving:
//   the special dispatch, the enemy's reaction or a state event, then the year's turn, the command style's yearly cost and a reckoning.
// Not simulated: battles (an order with a battle is resolved on its odds, as if no battle were planned), the allocation of effort, the
// Lend-Lease paper, the conferences, and the reconnaissance a player can buy; they act on battles and on rare, separate screens.
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(ROOT, "package.json"));

/** The six commands a player can pick, and the source files whose reports they play. */
export const COMMANDS = ["german", "soviet", "italy", "japan", "british", "american"];
export const SOURCES = ["german", "soviet", "allied", "italy", "japan", "alliedPacific"];

export async function loadGame(appPath = join(ROOT, "src/App.jsx")) {
  const esbuild = require("esbuild");
  const dir = mkdtempSync(join(tmpdir(), "ww2-sim-"));
  const mod = {};
  for (const name of ["rivals", "command", "effort", "rules"]) {
    const out = join(dir, name + ".cjs");
    esbuild.buildSync({ entryPoints: [join(ROOT, "src", name + ".ts")], bundle: true, platform: "node", format: "cjs", outfile: out, logLevel: "error" });
    mod[name] = require(out);
  }
  const globals = { ...mod.rivals, ...mod.command, ...mod.effort, ...mod.rules };
  const { loadFromJsx } = await import(pathToFileURL(join(ROOT, "../packages/testkit/src/load-campaigns.mjs")).href);
  const names = ["ENDINGS_GALLERY", "NODE_ATLAS", "compositeNext", "compositeSourceOf", "compositeOwns", "SPECIAL_EVENTS", "enemyReaction",
    "pacificStateEvent", "europeStateEvent", "DIVERGENCE_FORKS", "HARD_MODE_OF"];
  const app = loadFromJsx(esbuild, appPath, names, globals);
  return { ...app, rules: mod.rules, effort: mod.effort, command: mod.command };
}

/** A small seeded generator (the same LCG the balance report has always used, so its runs stay comparable). */
export function rngFor(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const sum = (m) => (m.manpower || 0) + (m.fuel || 0) + (m.initiative || 0);
/** An order's expected change to the three meters together: the weighted mean over its rolls. */
export const meanImpact = (ch) =>
  ch.uncertain && ch.uncertain.length
    ? ch.uncertain.reduce((s, u) => s + u.weight * sum(u.impact || ch.impact || {}), 0) / ch.uncertain.reduce((s, u) => s + u.weight, 0)
    : sum(ch.impact || {});

/** The report as the player sees it: kept playable, strained, styled (part 50, `stage`). Battles are not planned here. */
export function shownStage(game, node, mode, favor, flags, meters) {
  const R = game.rules;
  return game.command.styleStage(R.strainStage(R.playableStage(node, mode, favor), flags, meters, false), flags);
}

/** The flags Historical Divergence Mode rolls at the start of a file: each of the command's forks at even odds (part 25). */
export function rollForks(game, cid, rnd) {
  const flags = {};
  for (const f of game.DIVERGENCE_FORKS[cid] || []) if (rnd() < 0.5) flags[f.flag] = true;
  return flags;
}

/**
 * Plays one file. style: random | record | first | last | greedy | gambler. mode: "standard" or the command's hard mode (HARD_MODE_OF).
 * Returns { flags, m, title, trace } at the end, or { fail } when a report cannot be played (no orders open, an error, 400 steps).
 */
export function playFile(game, cid, { style = "random", mode = "standard", divergence = false, rnd }) {
  const c = game.CAMPAIGNS[cid];
  const R = game.rules;
  const E = game.effort;
  const K = game.command;
  R.selectRules(cid);
  let flags = { ...R.startFlags(mode), ...(divergence ? rollForks(game, cid, rnd) : {}) };
  let meters = { manpower: 0, fuel: 0, initiative: 0 };
  let favor = 5; // the political capital every file starts with (part 50); only Führer Mode spends it
  let defiance = 0;
  let pos = c.start;
  const trace = [];
  {
    let first = null;
    try {
      first = c.resolveNode(pos, flags, meters);
    } catch (e) {
      return { fail: `${pos}: ${e.message}` };
    }
    const turn = E.yearTurn(flags, meters, E.reportYear(first && first.date), null);
    flags = turn.flags;
    meters = turn.meters;
  }
  for (let step = 0; step < 400; step++) {
    let node;
    try {
      node = c.resolveNode(pos, flags, meters);
    } catch (e) {
      return { fail: `${pos}: ${e.message}` };
    }
    if (!node || !node.choices || !node.choices.length) return { fail: `${pos}: no orders` };
    const stage = shownStage(game, node, mode, favor, flags, meters);
    // An order is open unless it is closed, or in Führer Mode costs more political capital than is left (the briefing strikes both through).
    const shut = (x) => !!x.disabledReason || (mode === "iron" && x.favor && x.favor > favor);
    const open = stage.choices.map((ch, i) => i).filter((i) => !shut(stage.choices[i]));
    if (!open.length) return { fail: `${pos}: every order closed` };
    const ch = (i) => stage.choices[i];
    let index;
    if (style === "record") index = open.find((i) => ch(i).historical) ?? open[0];
    else if (style === "first") index = open[0];
    else if (style === "last") index = open[open.length - 1];
    else if (style === "greedy") index = open.reduce((a, b) => (meanImpact(ch(b)) > meanImpact(ch(a)) ? b : a));
    else if (style === "gambler") index = open.find((i) => ch(i).uncertain && ch(i).uncertain.length) ?? open[Math.floor(rnd() * open.length)];
    else index = open[Math.floor(rnd() * open.length)];
    const res = R.resolveChoice({ stage, index, mode, favor, defiance, flags, meters, rand: rnd });
    if (!res) return { fail: `${pos}: order ${index} refused` };
    favor = res.favor;
    defiance = res.defiance;
    flags = res.flags;
    meters = res.meters;
    trace.push({ pos: String(pos), m: { ...meters }, historical: !!ch(index).historical });
    const raw = R.nextPosition({ dynamic: true, position: pos, choice: ch(index), rollIndex: res.rollIndex, mode, flags });
    const st = c.tracks ? game.compositeNext(c, pos, raw.nextPos, raw.isEnd, flags, meters) : { ...raw, flags };
    flags = st.flags;
    if (st.isEnd) return { flags, m: meters, title: c.positionLabel(flags, meters), trace };
    const nextPos = st.nextPos;
    // Arriving at the next report (proceed() in part 50).
    const evCampaign = c.tracks ? game.compositeSourceOf(nextPos) : cid;
    const ev =
      R.dueEvent(game.SPECIAL_EVENTS, { nodeId: String(nextPos), campaign: evCampaign, flags, meters }) ||
      game.enemyReaction(cid, evCampaign, nextPos, flags) ||
      game.pacificStateEvent(evCampaign, nextPos, flags, meters) ||
      game.europeStateEvent(cid, evCampaign, nextPos, flags, meters);
    if (ev) {
      flags = { ...flags, [R.eventSeenKey(ev.id)]: true };
      if (ev.impact) meters = K.applySmall(meters, ev.impact);
    }
    let nextDate = null;
    try {
      nextDate = c.resolveNode(nextPos, flags, meters)?.date;
    } catch (e) {
      nextDate = null;
    }
    const yearBefore = Number(flags.yearCounted) || E.reportYear(stage.date) || 0;
    const turn = E.yearTurn(flags, meters, E.reportYear(nextDate), E.reportYear(stage.date));
    flags = turn.flags;
    meters = turn.meters;
    if (yearBefore && Number(flags.yearCounted) > yearBefore) meters = K.applySmall(meters, K.styleYearCost(flags));
    const owed = E.reckoningAt(c.id, flags, String(nextPos));
    if (owed) {
      meters = K.applySmall(meters, { initiative: owed });
      flags = { ...flags, [`reckoned_${nextPos}`]: owed };
    }
    pos = nextPos;
  }
  return { fail: `${pos}: 400 steps` };
}

/** The flags that end a file in a hard mode (END_FLAGS in src/logic.ts and src/logic-pacific.ts). */
export const END_FLAGS = ["purged", "relieved", "dismissed", "superseded"];
/** Whether an order, or one of its rolls, can end the file. */
export const endsFile = (ch) => [ch, ...(ch.uncertain || [])].some((x) => x.setFlags && END_FLAGS.some((k) => x.setFlags[k]));

/** The meter states the order checks read every report at: level, short of one meter, short of two, deep in the red, and ahead. */
export const SCAN_STATES = [
  [0, 0, 0], [-3, -3, 0], [-5, -5, 0], [-6, -2, 0], [-2, -6, 0], [-3, 0, -5], [-8, -8, 0], [-9, -9, 5], [3, 3, 3],
];
/** The wider grid the all-closed and historical-gate checks walk. */
export const GRID = [-10, -8, -6, -5, -4, -3, -2, -1, 0, 2, 5, 10];

/** Every report of a source file (its atlas), resolved with no flags and level meters; reports that need flags to resolve are skipped. */
export function reportsOf(game, source) {
  const c = game.CAMPAIGNS[source];
  const out = [];
  for (const { id } of game.NODE_ATLAS[source] || []) {
    try {
      const n = c.resolveNode(id, {}, { manpower: 0, fuel: 0, initiative: 0 });
      if (n && n.choices && n.choices.length) out.push(id);
    } catch (e) {
      /* a report that needs an earlier decision's flags to resolve */
    }
  }
  return out;
}

/**
 * Reads one report at every meter state in `states`, standard and hard mode, kept playable. Returns the largest gap between the best and
 * worst open order, where it is, and which orders. The orders are read as written: the strain a short meter puts on a contested order
 * (it moves the odds toward the worst outcome, so a gamble is worse when the command is short) is a deliberate pressure, not a design
 * gap, and is left out unless `strain` is set. An order with a roll that ends the file (the purge, the relief, the dismissal, the replacement
 * of a hard mode) is not compared: its cost is the file itself, which no meter shows.
 */
export function orderGap(game, source, id, states = SCAN_STATES, { strain = false } = {}) {
  const c = game.CAMPAIGNS[source];
  game.rules.selectRules(source);
  let worst = null;
  for (const hard of [false, true]) {
    for (const [a, b, d] of states) {
      const meters = { manpower: a, fuel: b, initiative: d };
      const flags = hard ? { hardMode: true } : {};
      let n;
      try {
        n = c.resolveNode(id, flags, meters);
      } catch (e) {
        continue;
      }
      if (!n || !n.choices) continue;
      const kept = game.rules.playableStage(n, "standard", 0);
      const stage = strain ? shownStage(game, n, "standard", 0, flags, meters) : kept;
      const open = stage.choices.filter((x) => !x.disabledReason && !endsFile(x));
      if (open.length < 2) continue;
      const scores = open.map(meanImpact);
      const hi = Math.max(...scores);
      const lo = Math.min(...scores);
      if (!worst || hi - lo > worst.gap) {
        worst = { gap: hi - lo, at: [a, b, d], hard, best: open[scores.indexOf(hi)].label, worst: open[scores.indexOf(lo)].label };
      }
    }
  }
  return worst;
}
