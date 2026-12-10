#!/usr/bin/env node
// Order checks (round 25 review). For every report of every source file, read as the player sees it (tools/sim.mjs: kept playable, strained):
//   1. no report can close every one of its orders at once, at any point of a meter grid, in standard or hard mode (a European command
//      outside Führer Mode has no rule that forces one open, so that is a dead end; on a Pacific report the rule opens the first order
//      whatever its text says);
//   2. no historical order is closed by a meter (docs/WRITING.md and the content guide's rule 3: the record must always be playable): an
//      order open with level meters stays open at every point of the grid;
//   3. no order beats another by more than GAP points of meter in total (its mean over its rolls, after strain) at the meter states of
//      SCAN_STATES (level, short of one or two meters, deep in the red, ahead): a decision with an order that is better in every way is a
//      quiz. A report in ONE_SIDED_ALLOWED is exempt, with the reason written next to it.
// Run: npm run check-orders. Exit 1 on any failure.
import { loadGame, SOURCES, GRID, SCAN_STATES, reportsOf, orderGap } from "./sim.mjs";

export const GAP = 4;
// Reports where one order is meant to be clearly better on the meters, because the other's cost is the point of the decision.
const ONE_SIDED_ALLOWED = {};

const game = await loadGame();
let failures = 0;
const fail = (s) => {
  failures++;
  console.error("FAIL " + s);
};
let reports = 0;
for (const source of SOURCES) {
  const c = game.CAMPAIGNS[source];
  game.rules.selectRules(source);
  for (const id of reportsOf(game, source)) {
    reports++;
    const closedAll = [];
    const histClosed = new Set();
    for (const hard of [false, true]) {
      const flags = hard ? { hardMode: true } : {};
      let level;
      try {
        level = c.resolveNode(id, flags, { manpower: 0, fuel: 0, initiative: 0 });
      } catch (e) {
        continue;
      }
      const openAtLevel = new Set((level.choices || []).filter((x) => !x.disabledReason).map((x) => x.label));
      for (const a of GRID) for (const b of GRID) for (const d of GRID) {
        let n;
        try {
          n = c.resolveNode(id, flags, { manpower: a, fuel: b, initiative: d });
        } catch (e) {
          continue;
        }
        if (!n || !n.choices || !n.choices.length) continue;
        if (n.choices.every((x) => x.disabledReason)) closedAll.push(`${a}/${b}/${d}${hard ? " hard" : ""}`);
        for (const x of n.choices) if (x.historical && x.disabledReason && openAtLevel.has(x.label)) histClosed.add(`"${x.label.slice(0, 60)}" at ${a}/${b}/${d}${hard ? " hard" : ""}: ${x.disabledReason}`);
      }
    }
    if (closedAll.length) fail(`${source} ${id}: every order is closed at ${closedAll.length} meter point(s), e.g. ${closedAll[0]} (manpower/matériel/initiative)`);
    for (const h of [...histClosed].slice(0, 1)) fail(`${source} ${id}: the historical order is closed by a meter: ${h}`);
    const g = orderGap(game, source, id, SCAN_STATES);
    if (g && g.gap > GAP && !ONE_SIDED_ALLOWED[id]) {
      fail(`${source} ${id}: "${g.best.slice(0, 50)}" beats "${g.worst.slice(0, 50)}" by ${g.gap.toFixed(1)} points at ${g.at.join("/")}${g.hard ? " (hard mode)" : ""}`);
    }
  }
}
console.log(`orders: ${reports} reports of ${SOURCES.length} source files read at ${GRID.length ** 3} meter points and ${SCAN_STATES.length} meter states; ${failures} failure(s)`);
process.exit(failures ? 1 : 0);
