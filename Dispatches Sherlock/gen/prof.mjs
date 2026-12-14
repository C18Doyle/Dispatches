// The Professor (January to March 1887): the fourth major case on the shelf, set before them all. Plan: PLAN_THIRD_CASE.md. Scenes P1 to P23 in three files,
// the endings, cards and flavour with the last.
import { profAct1 } from "./prof1.mjs";
import { profAct2 } from "./prof2.mjs";
import { profAct3, profEndings, profInterludes, profTriggers, profFlavor } from "./prof3.mjs";


/** The balance pass The Final Problem has (gen/build.mjs): every gain of Evidence is one point smaller, or the gauge is full long before the last act. */
const easeEvidence = (list) => {
  for (const n of list) for (const o of n.options) for (const st of [o.stamps, o.roll?.success.stamps, o.roll?.failure.stamps]) {
    if (st && st.evidence > 0) { st.evidence -= 1; if (st.evidence === 0) delete st.evidence; }
  }
  return list;
};
export const profNodes = easeEvidence([...profAct1, ...profAct2, ...profAct3]);
export { profEndings, profInterludes, profTriggers, profFlavor };
