import { evalCondition, isOptionConditionLocked, isOptionFlagLocked } from "@dispatches/engine";
import type { Condition, GameDefinition, GameState, Option } from "@dispatches/engine";

/**
 * Says in words why an option is shut, or what opened it, by naming the earlier choice (from the flag notes) and the people and gauges behind it.
 * The hand-written hint on the badge stays the short form; this is the long form shown under the option.
 */

const bare = (note: string) => note.replace(/\.$/, "");

function axisName(def: GameDefinition, id: string): string {
  const label = def.config.axes.find((a) => a.id === id)?.label ?? id;
  return id.startsWith("trust") ? `${label}'s trust` : `your ${label}`;
}

function resourceName(def: GameDefinition, id: string): string {
  return (def.config.resources.find((r) => r.id === id)?.label ?? id).toLowerCase();
}

const wantsMore = (op: string) => op === ">=" || op === ">";
const NUMBER = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"];

/**
 * "Any k of these n flags", written out as every combination of k (the Professor's names: three of the four), or undefined. Said whole, it is a
 * dozen quoted notes; said as "three of these four", it is one line.
 */
function kOfN(c: Condition): { k: number; flags: string[] } | undefined {
  if (!("any" in c) || c.any.length < 2) return undefined;
  const groups = c.any.map((x) => ("all" in x && x.all.every((y) => "flag" in y) ? x.all.map((y) => (y as { flag: string }).flag) : null));
  if (groups.some((g) => !g) || new Set(groups.map((g) => g!.length)).size !== 1) return undefined;
  const flags = [...new Set(groups.flat() as string[])];
  return { k: groups[0]!.length, flags };
}

/** What a shut condition still asks for, as a phrase after "Needs". */
function need(def: GameDefinition, state: GameState, c: Condition, joiner = " and "): string {
  const notes = def.flavor.flagNotes ?? {};
  if ("flag" in c) return `the earlier choice “${bare(notes[c.flag] ?? c.flag)}”`;
  if ("axis" in c) return `${wantsMore(c.op) ? "more" : "less"} of ${axisName(def, c.axis)}`;
  if ("resource" in c) return `${wantsMore(c.op) ? "more" : "less"} ${resourceName(def, c.resource)}`;
  if ("all" in c) return c.all.filter((x) => !evalCondition(x, state)).map((x) => need(def, state, x)).join(joiner);
  const some = kOfN(c);
  if (some) {
    const have = some.flags.filter((f) => state.flags[f]).length;
    return `${NUMBER[some.k] ?? some.k} of these ${NUMBER[some.flags.length] ?? some.flags.length} (you have ${NUMBER[have] ?? have}): ${some.flags.map((f) => `“${bare(notes[f] ?? f)}”`).join(", ")}`;
  }
  if ("any" in c) return `one of: ${c.any.map((x) => need(def, state, x, " together with ").replace(/^the earlier choice /, "")).join(" or ")}`;
  return "";
}

/** Past this, the long form is a wall of text on a phone, and the badge's short hint says it better. */
const LONGEST = 320;

/** What an open condition rests on. */
function because(def: GameDefinition, state: GameState, c: Condition): string {
  const notes = def.flavor.flagNotes ?? {};
  if ("flag" in c) return bare(notes[c.flag] ?? c.flag);
  if ("axis" in c) return `${axisName(def, c.axis)} is ${wantsMore(c.op) ? "high" : "low"} enough`;
  if ("resource" in c) return `${resourceName(def, c.resource)} is ${wantsMore(c.op) ? "high" : "low"} enough`;
  if ("all" in c) return c.all.map((x) => because(def, state, x)).join("; ");
  if ("any" in c) {
    const first = c.any.find((x) => evalCondition(x, state));
    return first ? because(def, state, first) : "";
  }
  return "";
}

export interface LockWhy {
  locked: boolean;
  text: string;
}

/** Undefined when the option has no condition of its own (a gate or a cost says its own piece on the badge). */
export function lockWhy(def: GameDefinition, state: GameState, option: Option): LockWhy | undefined {
  const shutParts: string[] = [];
  const openParts: string[] = [];
  const notes = def.flavor.flagNotes ?? {};
  if (option.requiresFlag) {
    const note = bare(notes[option.requiresFlag] ?? option.requiresFlag);
    if (isOptionFlagLocked(state.flags, option.requiresFlag)) shutParts.push(`the earlier choice “${note}”`);
    else openParts.push(note);
  }
  if (option.requires) {
    if (isOptionConditionLocked(state, option)) shutParts.push(need(def, state, option.requires));
    else openParts.push(because(def, state, option.requires));
  }
  if (shutParts.length) {
    const text = `Needs ${shutParts.filter(Boolean).join(", and ")}.`;
    const hint = option.requiresHint ?? option.requiresFlagHint;
    return { locked: true, text: text.length > LONGEST && hint ? `${hint}.` : text };
  }
  const open = openParts.filter(Boolean);
  return open.length ? { locked: false, text: `${open.join("; ")}.` } : undefined;
}
