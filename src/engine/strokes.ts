import type { Point, StrokeForm } from "./types";
import { LATER_LESSON } from "./types";

/**
 * Stroke primitives as DATA (SPEC §4, §5). Tuning a shape means editing numbers here.
 *
 * Units: 1 = distance between ruled lines. Angles in degrees, y-up, 0 = rightward.
 *  - angle:     direction of the chord (start → end of the stroke)
 *  - size:      chord length
 *  - curvature: total pen turning; + counter-clockwise, - clockwise, 0 straight
 *  - skew:      -1..1, where the bend is concentrated (start ↔ end)
 *  - flat:      0 = circular arc, 1 = bend concentrated in the middle
 *
 * Size scale (manual): tiny (s, th, sh) < short (f, p, k, r, n, t, ch) < long (v, b, g, l, m, d, j).
 * f/p/k/r are "about half the space between the lines"; v/b/g/l the full space.
 *
 * Tuning log (see DECISIONS.md): values below are after three rounds of
 * comparison against /reference/manual-page-*.png.
 */

// Shared shape parameters for families that only differ in length.
const DOWN_CURVE_ANGLE = -121; // f, v, p, b, s — written downward, slanting like longhand
const FORWARD_CURVE_BEND = 72;

export const STROKES: Record<string, StrokeForm> = {
  // ---------- Lesson 1 ----------
  a: { id: "a", symbol: "a", name: "large circle", sounds: ["a (say)"], family: "circle", lesson: 1, radius: 0.12 },
  e: { id: "e", symbol: "e", name: "tiny circle", sounds: ["e (see)"], family: "circle", lesson: 1, radius: 0.05 },
  s1: {
    id: "s1", symbol: "s", name: "comma s", sounds: ["s", "z"], family: "curve", lesson: 1,
    angle: DOWN_CURVE_ANGLE + 6, size: 0.23, curvature: -90, flat: 0.2,
    note: "Tiny clockwise curve, the shape of a comma. Same shape as f.",
  },
  f: {
    id: "f", symbol: "f", name: "f", sounds: ["f"], family: "curve", lesson: 1,
    angle: DOWN_CURVE_ANGLE, size: 0.5, curvature: -70, flat: 0.25, skew: -0.3,
  },
  v: {
    id: "v", symbol: "v", name: "v", sounds: ["v"], family: "curve", lesson: 1,
    angle: DOWN_CURVE_ANGLE, size: 1.0, curvature: -62, flat: 0.25, skew: -0.4,
  },
  n: { id: "n", symbol: "n", name: "n", sounds: ["n"], family: "straight", lesson: 1, angle: 0, size: 0.32 },
  m: { id: "m", symbol: "m", name: "m", sounds: ["m"], family: "straight", lesson: 1, angle: 0, size: 0.75 },
  t: { id: "t", symbol: "t", name: "t", sounds: ["t"], family: "straight", lesson: 1, angle: 35, size: 0.34 },
  d: { id: "d", symbol: "d", name: "d", sounds: ["d"], family: "straight", lesson: 1, angle: 35, size: 0.8 },
  o: {
    id: "o", symbol: "o", name: "o hook", sounds: ["o (no)"], family: "hook", lesson: 1,
    angle: 15, size: 0.12, curvature: 215, flat: 0.55,
    note: "Small hook, open at the top.",
  },
  o_side: {
    id: "o_side", symbol: "o", name: "o hook on its side", sounds: ["o (no)"], family: "hook", lesson: 1,
    angle: -102, size: 0.1, curvature: 160, flat: 0.5,
    note: "Before n, m, r, l the hook is turned on its side: a small c that runs straight into the next stroke (manual: coal, goal, mole).",
  },
  r: {
    id: "r", symbol: "r", name: "r", sounds: ["r"], family: "curve", lesson: 1,
    angle: 6, size: 0.4, curvature: FORWARD_CURVE_BEND, flat: 0.25,
  },
  l: {
    id: "l", symbol: "l", name: "l", sounds: ["l"], family: "curve", lesson: 1,
    angle: 6, size: 0.85, curvature: FORWARD_CURVE_BEND - 10, flat: 0.25,
  },
  h: { id: "h", symbol: "h", name: "h dot", sounds: ["h"], family: "dot", lesson: 1, radius: 0.028 },

  // ---------- Lesson 2 ----------
  s2: {
    id: "s2", symbol: "s", name: "left s", sounds: ["s", "z"], family: "curve", lesson: 2,
    angle: DOWN_CURVE_ANGLE - 2, size: 0.23, curvature: 90, flat: 0.2,
    note: "Second form of s: tiny counter-clockwise curve, the shape of p.",
  },
  p: {
    id: "p", symbol: "p", name: "p", sounds: ["p"], family: "curve", lesson: 2,
    angle: DOWN_CURVE_ANGLE - 5, size: 0.5, curvature: 62, flat: 0.3, skew: 0.5,
  },
  b: {
    id: "b", symbol: "b", name: "b", sounds: ["b"], family: "curve", lesson: 2,
    angle: DOWN_CURVE_ANGLE - 5, size: 1.0, curvature: 58, flat: 0.3, skew: 0.55,
  },
  k: {
    id: "k", symbol: "k", name: "k", sounds: ["k"], family: "curve", lesson: 2,
    angle: -6, size: 0.4, curvature: -FORWARD_CURVE_BEND, flat: 0.25,
  },
  g: {
    id: "g", symbol: "g", name: "gay (hard g)", sounds: ["g (gave)"], family: "curve", lesson: 2,
    angle: -6, size: 0.85, curvature: -(FORWARD_CURVE_BEND - 10), flat: 0.25,
  },
  sh: { id: "sh", symbol: "sh", name: "ish", sounds: ["sh", "zh"], family: "straight", lesson: 2, angle: -118, size: 0.18 },
  ch: { id: "ch", symbol: "ch", name: "chay", sounds: ["ch"], family: "straight", lesson: 2, angle: -118, size: 0.45 },
  j: { id: "j", symbol: "j", name: "j", sounds: ["j", "soft g"], family: "straight", lesson: 2, angle: -118, size: 0.9 },
  i: {
    id: "i", symbol: "i", name: "broken large circle", sounds: ["long i (mile)"], family: "circle", lesson: 2,
    radius: 0.12, broken: true,
  },

  // ---------- Lesson 3 ----------
  ing: { id: "ing", symbol: "ing", name: "ing dot", sounds: ["-ing"], family: "dot", lesson: 3, radius: 0.028 },
  th1: {
    id: "th1", symbol: "th", name: "over th", sounds: ["th"], family: "curve", lesson: 3,
    angle: 48, size: 0.2, curvature: -80, flat: 0.2,
    note: "Tiny upward curve, clockwise.",
  },
  th2: {
    id: "th2", symbol: "th", name: "under th", sounds: ["th"], family: "curve", lesson: 3,
    angle: 40, size: 0.2, curvature: 80, flat: 0.2,
    note: "Tiny upward curve, counter-clockwise.",
  },
  th_with: {
    id: "th_with", symbol: "th", name: "th for with", sounds: ["th (with)"], family: "curve", lesson: 4,
    angle: 22, size: 0.22, curvature: -290, flat: 0, skew: -0.75,
    note: "Brief form for with: a clockwise th that starts with a small curl (manual p. 10).",
  },
  dot: { id: "dot", symbol: "dot", name: "dot", sounds: ["a", "an"], family: "dot", lesson: 3, radius: 0.03 },

  // ---------- Lesson 5 ----------
  x1: {
    id: "x1", symbol: "x", name: "x (slanted comma s)", sounds: ["ks (x)"], family: "curve", lesson: 5,
    angle: DOWN_CURVE_ANGLE + 6, size: 0.23, curvature: -100, flat: 0.2, skew: -0.2, slant: 32,
    note: "An s with a slight backward slant.",
  },
  x2: {
    id: "x2", symbol: "x", name: "x (slanted left s)", sounds: ["ks (x)"], family: "curve", lesson: 5,
    angle: DOWN_CURVE_ANGLE - 2, size: 0.23, curvature: 100, flat: 0.2, skew: 0.2, slant: 32,
  },

  // ---------- After Lesson 5 (approximate; flagged "not learned yet") ----------
  u: {
    id: "u", symbol: "u", name: "oo hook", sounds: ["oo", "u (but)"], family: "hook", lesson: LATER_LESSON,
    angle: 10, size: 0.11, curvature: -200, flat: 0.3,
  },
  w: {
    id: "w", symbol: "w", name: "w (oo hook)", sounds: ["w"], family: "hook", lesson: LATER_LESSON,
    angle: 10, size: 0.11, curvature: -200, flat: 0.3,
  },
  y: { id: "y", symbol: "y", name: "y (tiny circle)", sounds: ["y"], family: "circle", lesson: LATER_LESSON, radius: 0.05 },
  ng: { id: "ng", symbol: "ng", name: "ng (approx.)", sounds: ["ng"], family: "straight", lesson: LATER_LESSON, angle: -12, size: 0.4 },
};

/** Symbol → the form ids that can write it. The first is the default. */
export const SYMBOL_FORMS: Record<string, string[]> = {};
for (const f of Object.values(STROKES)) {
  (SYMBOL_FORMS[f.symbol] ??= []).push(f.id);
}

export function getForm(id: string): StrokeForm {
  const f = STROKES[id];
  if (!f) throw new Error(`Unknown stroke form "${id}"`);
  return f;
}

/** True for strokes written downward (used for the "to" phrase rule and baseline placement). */
export function isDownstroke(form: StrokeForm): boolean {
  if (form.family !== "straight" && form.family !== "curve") return false;
  const a = (form.angle ?? 0) + (form.slant ?? 0);
  return a < -50 && a > -150;
}

/** Rotation sense of a curve or hook: +1 counter-clockwise, -1 clockwise, 0 straight. */
export function senseOf(form: StrokeForm): number {
  const c = form.curvature ?? 0;
  return c > 0 ? 1 : c < 0 ? -1 : 0;
}

/**
 * Punctuation and other marks (SPEC §5 "Punctuation"). Each mark is a list of
 * polylines in line units, origin at the baseline, written left to right.
 */
export interface MarkDef {
  id: string;
  name: string;
  lesson: number;
  paths: Point[][];
  /** Width the mark occupies on the line. */
  advance: number;
}

export const MARKS: Record<string, MarkDef> = {
  period: { id: "period", name: "period", lesson: 3, advance: 0.3, paths: [[{ x: 0.02, y: 0.2 }, { x: 0.2, y: 0.06 }]] },
  question: {
    id: "question", name: "question mark", lesson: 3, advance: 0.3,
    paths: [
      [{ x: 0.02, y: 0.22 }, { x: 0.2, y: 0.04 }],
      [{ x: 0.02, y: 0.04 }, { x: 0.2, y: 0.22 }],
    ],
  },
  paragraph: {
    id: "paragraph", name: "paragraph", lesson: 3, advance: 0.32,
    paths: [[{ x: 0.02, y: 0.24 }, { x: 0.2, y: 0.14 }, { x: 0.04, y: 0.04 }]],
  },
  dash: {
    id: "dash", name: "dash", lesson: 3, advance: 0.55,
    paths: [
      [{ x: 0.02, y: 0.18 }, { x: 0.45, y: 0.18 }],
      [{ x: 0.02, y: 0.1 }, { x: 0.45, y: 0.1 }],
    ],
  },
  hyphen: {
    id: "hyphen", name: "hyphen", lesson: 3, advance: 0.3,
    paths: [
      [{ x: 0.02, y: 0.17 }, { x: 0.2, y: 0.17 }],
      [{ x: 0.02, y: 0.1 }, { x: 0.2, y: 0.1 }],
    ],
  },
  parenOpen: {
    id: "parenOpen", name: "opening parenthesis", lesson: 3, advance: 0.3,
    paths: [
      [{ x: 0.18, y: 0.5 }, { x: 0.08, y: 0.32 }, { x: 0.06, y: 0.12 }, { x: 0.16, y: -0.08 }],
      [{ x: 0.0, y: 0.2 }, { x: 0.14, y: 0.24 }],
    ],
  },
  parenClose: {
    id: "parenClose", name: "closing parenthesis", lesson: 3, advance: 0.3,
    paths: [
      [{ x: 0.04, y: 0.5 }, { x: 0.14, y: 0.32 }, { x: 0.16, y: 0.12 }, { x: 0.06, y: -0.08 }],
      [{ x: 0.08, y: 0.2 }, { x: 0.22, y: 0.24 }],
    ],
  },
  capital: {
    id: "capital", name: "capital mark", lesson: 3, advance: 0,
    // Two short dashes under the word; positioned by the layout step.
    paths: [
      [{ x: 0, y: 0 }, { x: 0.14, y: 0.03 }],
      [{ x: 0.04, y: -0.07 }, { x: 0.18, y: -0.04 }],
    ],
  },
};
