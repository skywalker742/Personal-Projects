import { getForm, senseOf, isDownstroke, STROKES, SYMBOL_FORMS } from "./strokes";
import type { RuleNote, SoundUnit } from "./types";

/**
 * Choose a stroke form for each sound unit ("easiest joining", SPEC §5):
 *  - s / x: next to a curve, match that curve's direction; otherwise the comma s.
 *    In -ses the second s is the opposite form of the first.
 *  - th: same idea; default is the clockwise (over) th.
 *  - o: on its side before n, m, r, l unless a downstroke precedes it.
 */

const GEOMETRIC = (u: SoundUnit) => u.sym !== "h" && u.sym !== "ing" && u.sym !== "dot";

function neighbor(units: SoundUnit[], i: number, dir: -1 | 1): SoundUnit | undefined {
  for (let k = i + dir; k >= 0 && k < units.length; k += dir) {
    if (GEOMETRIC(units[k])) return units[k];
  }
  return undefined;
}

/** Default form for a symbol without context. */
function defaultForm(sym: string): string {
  return SYMBOL_FORMS[sym]?.[0] ?? sym;
}

/** Sense (+1 ccw / -1 cw) of a neighbour if it is a consonant curve (not a circle or hook). */
function curveSense(u: SoundUnit | undefined, formOf: (u: SoundUnit) => string | undefined): number {
  if (!u) return 0;
  const id = formOf(u) ?? defaultForm(u.sym);
  const f = STROKES[id];
  if (!f || f.family !== "curve") return 0;
  return senseOf(f);
}

export function resolveForms(units: SoundUnit[], maxLesson = Infinity): RuleNote[] {
  const notes: RuleNote[] = [];
  const formOf = (u: SoundUnit) => u.form;

  // First pass: everything that doesn't depend on neighbours' choices.
  for (const u of units) {
    if (u.form) continue;
    if (u.sym === "s" || u.sym === "x" || u.sym === "th" || u.sym === "o") continue;
    u.form = defaultForm(u.sym);
  }

  // Second pass: s, x, th (look at already-resolved consonant neighbours).
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.form || !(u.sym === "s" || u.sym === "x" || u.sym === "th")) continue;
    const prevU = neighbor(units, i, -1);
    const nextU = neighbor(units, i, 1);
    const pair = u.sym === "th" ? ["th1", "th2"] : u.sym === "x" ? ["x1", "x2"] : ["s1", "s2"];
    const rule = u.sym === "th" ? "th-joining" : "s-joining";

    // -ses: second s opposite of the first
    if (u.rule === "ses" && prevU && (prevU.sym === "s" || prevU.sym === "x") && prevU.form) {
      const prevSense = senseOf(getForm(prevU.form));
      u.form = prevSense < 0 ? pair[1] : pair[0];
      notes.push({ rule: "ses", text: `Second s written as the opposite form (${u.form}) of the first.`, unit: i });
      continue;
    }

    let sense = curveSense(nextU, formOf);
    let why = nextU ? nextU.sym : "";
    if (!sense) {
      sense = curveSense(prevU, formOf);
      why = prevU ? prevU.sym : "";
    }
    let form = pair[0];
    // After an upstroke (t, d) with no curve to match, s turns away from it (to say, boats):
    // the clockwise s would curl back over the upstroke.
    if (!sense && prevU?.form && u.sym !== "th") {
      const pf = getForm(prevU.form);
      const a = pf.angle ?? 0;
      if (pf.family === "straight" && a > 10 && a < 80) {
        sense = 1;
        why = prevU.sym;
      }
    }
    if (sense) {
      // pair[0] is the clockwise form, pair[1] the counter-clockwise one
      form = sense < 0 ? pair[0] : pair[1];
    }
    if (getForm(form).lesson > maxLesson) form = pair[0];
    u.form = form;
    if (sense) {
      notes.push({
        rule,
        text:
          curveSense(nextU, formOf) || curveSense(prevU, formOf)
            ? `${u.sym} written ${sense < 0 ? "clockwise" : "counter-clockwise"} (${form}) to match the ${why} curve.`
            : `${u.sym} written counter-clockwise (${form}) so it turns away from the ${why} upstroke.`,
        unit: i,
      });
    }
  }

  // Third pass: o hook on its side.
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    if (u.form || u.sym !== "o") continue;
    const nextU = neighbor(units, i, 1);
    const prevU = neighbor(units, i, -1);
    const prevDown = prevU?.form ? isDownstroke(getForm(prevU.form)) && prevU.sym !== "s" : false;
    if (nextU && ["n", "m", "r", "l"].includes(nextU.sym) && !prevDown) {
      u.form = "o_side";
      notes.push({ rule: "o-on-side", text: `o hook turned on its side before ${nextU.sym}.`, unit: i });
    } else {
      u.form = "o";
    }
  }
  return notes;
}
