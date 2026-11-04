import { getForm, isDownstroke, senseOf } from "./strokes";
import type { PlacedElement, Point, RuleNote, SoundUnit, StrokeForm } from "./types";

/**
 * Layout: place strokes end to end and join vowel circles (SPEC §4).
 *
 * Consonant strokes and hooks have a fixed orientation; each starts where the
 * previous element ended. Circles are drawn as constant-curvature loops whose
 * direction of turning follows the joining rules:
 *   - inside a curve (same turning as the curve);
 *   - between reverse curves: on the back of the first (inside the second);
 *   - between two straight strokes forming an angle: outside the angle;
 *   - on a single straight stroke: clockwise.
 */

const DEG = Math.PI / 180;
const norm180 = (a: number) => {
  let x = ((a + 180) % 360 + 360) % 360 - 180;
  if (x === -180) x = 180;
  return x;
};
const mod360 = (a: number) => ((a % 360) + 360) % 360;

/** Tunable joining constants (degrees / line units). */
export const JOIN = {
  /** Circle on a lone straight stroke (knee, my, aid): entered head-on, centre ahead of the stroke. */
  straightEntry: -80,
  /**
   * Circle between two straight strokes (man, made, meet): the strokes meet the circle at this
   * angle instead of just touching it, so the circle sits on the joint (manual p. 6: man, made).
   */
  straightDip: 38,
  /** A circle must turn at least this much; otherwise it goes round once more. */
  minCircleTurn: 190,
  /** Turning used for a circle with only one neighbour. */
  freeCircleTurn: 330,
  /** Bends smaller than this between two straights count as "no angle". */
  angleThreshold: 12,
  /** Gap of the h dot above its vowel. */
  hDotGap: 0.09,
  /** Offset of the -ing dot after the last stroke. */
  ingGap: 0.1,
  /** Circle joined to a tiny curve (s, th, x): entered at an angle so the curve stays visible. */
  tinyCurveEntry: -55,
  /** A straight stroke leaving a circle that follows a tiny curve leaves from the circle's side. */
  tinyCurveExit: -60,
  /** Strokes shorter than this count as "tiny". */
  tinySize: 0.25,
  /** Reverse curves (fail, care, gale): the first curve meets the circle at this angle. */
  reverseEntry: -30,
  /** Curves meeting curves are joined with a small rounding arc (radius = this × the shorter stroke). */
  connectFactor: 0.22,
  /** Largest bend that is rounded off between two curves. */
  connectMaxBend: 150,
  /**
   * Smallest visible angle between a stroke and the one before it. A stroke that would double back
   * along the previous one (to be, to pay) is turned away until the angle is at least this.
   */
  minJoinAngle: 22,
  /** Side o hook: it leaves the previous stroke this many degrees away from doubling back. */
  sideHookOffset: 50,
  /** ...but never turns more than this (it would become a loop); then it is a short dip of sideHookDip. */
  sideHookMaxTurn: 200,
  sideHookDip: 75,
  /** A circle next to a straight stroke goes at least this far round, so it reads as a closed circle (fine, fame). */
  minCircleTurnStraight: 290,
  /** Long i: depth of the dent as a fraction of the radius. */
  dentDepth: 0.6,
  /** Samples per stroke. */
  samples: 40,
};

interface Shape {
  /** Points relative to the stroke's start. */
  pts: Point[];
  entry: number; // heading in degrees
  exit: number;
}

const shapeCache = new Map<string, Shape>();

/** Build a stroke's shape from its numbers (heading integration). */
export function shapeOf(form: StrokeForm): Shape {
  const cached = shapeCache.get(form.id);
  if (cached) return cached;
  const angle = (form.angle ?? 0) + (form.slant ?? 0);
  const size = form.size ?? 0.3;
  const T = form.curvature ?? 0;
  let shape: Shape;
  if (form.family === "straight" || T === 0) {
    const a = angle * DEG;
    shape = { pts: [{ x: 0, y: 0 }, { x: size * Math.cos(a), y: size * Math.sin(a) }], entry: angle, exit: angle };
  } else {
    const N = JOIN.samples;
    const flat = form.flat ?? 0;
    const skew = form.skew ?? 0;
    const w: number[] = [];
    for (let k = 0; k < N; k++) {
      const u = (k + 0.5) / N;
      w.push(Math.max(0, ((1 - flat) + flat * 6 * u * (1 - u)) * (1 + skew * (2 * u - 1))));
    }
    const total = w.reduce((s, x) => s + x, 0);
    // integrate with start heading 0
    const raw: Point[] = [{ x: 0, y: 0 }];
    let h = 0;
    let x = 0;
    let y = 0;
    const headings: number[] = [0];
    for (let k = 0; k < N; k++) {
      const dh = (T * w[k]) / total;
      const mid = h + dh / 2;
      x += Math.cos(mid * DEG) / N;
      y += Math.sin(mid * DEG) / N;
      h += dh;
      raw.push({ x, y });
      headings.push(h);
    }
    const chordAngle = Math.atan2(y, x) / DEG;
    const chordLen = Math.hypot(x, y);
    const rot = (angle - chordAngle) * DEG;
    const sc = size / chordLen;
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    const pts = raw.map((p) => ({ x: (p.x * c - p.y * s) * sc, y: (p.x * s + p.y * c) * sc }));
    shape = { pts, entry: angle - chordAngle, exit: angle - chordAngle + T };
  }
  shapeCache.set(form.id, shape);
  return shape;
}

/** A curve given by its start heading and total turn (used for hooks that adapt to their neighbours). */
function headingShape(entry: number, turn: number, size: number, flat: number, skew: number): Shape {
  const N = JOIN.samples;
  const w: number[] = [];
  for (let k = 0; k < N; k++) {
    const u = (k + 0.5) / N;
    w.push(Math.max(0, ((1 - flat) + flat * 6 * u * (1 - u)) * (1 + skew * (2 * u - 1))));
  }
  const total = w.reduce((a, b) => a + b, 0);
  const pts: Point[] = [{ x: 0, y: 0 }];
  let h = entry;
  let x = 0;
  let y = 0;
  for (let k = 0; k < N; k++) {
    const dh = (turn * w[k]) / total;
    const mid = h + dh / 2;
    x += Math.cos(mid * DEG) / N;
    y += Math.sin(mid * DEG) / N;
    h += dh;
    pts.push({ x, y });
  }
  const sc = size / Math.hypot(x, y);
  return { pts: pts.map((p) => ({ x: p.x * sc, y: p.y * sc })), entry, exit: entry + turn };
}

function rotateShape(sh: Shape, deg: number): Shape {
  const c = Math.cos(deg * DEG);
  const s = Math.sin(deg * DEG);
  return { pts: sh.pts.map((p) => ({ x: p.x * c - p.y * s, y: p.x * s + p.y * c })), entry: sh.entry + deg, exit: sh.exit + deg };
}

export function clearShapeCache() {
  shapeCache.clear();
}

/**
 * Constant-curvature loop starting at p with heading h0, turning `amount` degrees in direction `sense`.
 * A broken circle (long i) gets a V-shaped dent pointing to the centre, half-way round (opposite the joint).
 */
function circleArc(p: Point, h0: number, sense: number, amount: number, r: number, broken: boolean): Point[] {
  const steps = Math.max(12, Math.round(amount / 8));
  const pts: Point[] = [{ ...p }];
  const len = r * amount * DEG;
  let h = h0;
  let x = p.x;
  let y = p.y;
  const ds = len / steps;
  const dentAt = Math.round(steps * Math.min(0.5, 180 / amount));
  for (let k = 0; k < steps; k++) {
    const dh = (sense * amount) / steps;
    if (broken && k === dentAt) {
      // inward V: turn toward the centre, go in, come back out, resume the circle
      const d = JOIN.dentDepth * r;
      const inward = h + sense * 90;
      const ix = x + Math.cos(inward * DEG) * d;
      const iy = y + Math.sin(inward * DEG) * d;
      pts.push({ x: ix, y: iy });
      // come back out a little further along the circle
      const along = h + dh;
      x += Math.cos(along * DEG) * ds * 1.2;
      y += Math.sin(along * DEG) * ds * 1.2;
      h += dh;
      pts.push({ x, y });
      continue;
    }
    const mid = h + dh / 2;
    x += Math.cos(mid * DEG) * ds;
    y += Math.sin(mid * DEG) * ds;
    h += dh;
    pts.push({ x, y });
  }
  return pts;
}

function pathLength(pts: Point[]): number {
  let L = 0;
  for (let k = 1; k < pts.length; k++) L += Math.hypot(pts[k].x - pts[k - 1].x, pts[k].y - pts[k - 1].y);
  return L;
}

type Kind = "curve" | "straight" | "hook" | "circle" | "none";
function kindOf(f: StrokeForm | undefined): Kind {
  if (!f) return "none";
  if (f.family === "dot") return "none";
  return f.family as Kind;
}

/**
 * How a circle joins its neighbours. Angles use one convention on both sides:
 *   entry heading = previous exit + sense × dipIn,   exit heading = next entry − sense × dipOut.
 * 0 = tangent (smooth). Positive = the stroke meets the circle at an angle with the circle
 * sitting on the joint (man). Negative = head-on, the circle lies ahead of the stroke (knee).
 */
interface CircleChoice {
  sense: number;
  dipIn: number;
  dipOut: number;
  rule: string;
  text: string;
}

function chooseCircle(prev: StrokeForm | undefined, prevExit: number, next: StrokeForm | undefined, nextEntry: number): CircleChoice {
  const pk = kindOf(prev);
  const nk = kindOf(next);
  const curveLike = (k: Kind) => k === "curve" || k === "hook";
  const ps = prev ? senseOf(prev) : 0;
  const ns = next ? senseOf(next) : 0;
  const tiny = (f: StrokeForm | undefined) => !!f && f.family === "curve" && (f.size ?? 1) < JOIN.tinySize;
  const tIn = tiny(prev) ? JOIN.tinyCurveEntry : 0;
  const tOut = tiny(next) ? JOIN.tinyCurveEntry : 0;

  if (curveLike(pk) && curveLike(nk)) {
    if (ps === ns) return { sense: ps, dipIn: tIn, dipOut: tOut, rule: "circle-inside-curve", text: "Circle written inside the curves." };
    // Reverse curves (manual pp. 3–5: fail, fare, care, gale): the circle turns with the second curve,
    // i.e. it sits on the back of the first curve and inside the second. The first curve runs into the
    // circle at an angle; the second leaves it smoothly.
    return {
      sense: ns,
      dipIn: tIn || JOIN.reverseEntry,
      dipOut: tOut,
      rule: "circle-reverse-curves",
      text: "Circle between reverse curves: on the back of the first curve, inside the second.",
    };
  }
  if (curveLike(pk)) {
    // After a tiny curve (s), a straight stroke leaves from the side of the circle so the s stays visible.
    return {
      sense: ps,
      dipIn: tIn,
      dipOut: tIn && nk === "straight" ? JOIN.tinyCurveExit : 0,
      rule: "circle-inside-curve",
      text: `Circle written inside the ${prev!.symbol} curve.`,
    };
  }
  if (curveLike(nk)) {
    return {
      sense: ns,
      dipIn: pk === "straight" ? (tOut ? 0 : JOIN.straightDip) : 0,
      dipOut: tOut,
      rule: "circle-inside-curve",
      text: `Circle written inside the ${next!.symbol} curve.`,
    };
  }
  const dip = JOIN.straightDip;
  if (pk === "straight" && nk === "straight") {
    const bend = norm180(nextEntry - prevExit);
    if (Math.abs(bend) > JOIN.angleThreshold) {
      return { sense: bend > 0 ? -1 : 1, dipIn: dip, dipOut: dip, rule: "circle-outside-angle", text: "Circle written outside the angle." };
    }
    return { sense: -1, dipIn: dip, dipOut: dip, rule: "circle-straight", text: "Circle between strokes in the same direction: clockwise." };
  }
  if (pk === "straight" || nk === "straight") {
    return {
      sense: -1,
      dipIn: pk === "straight" ? JOIN.straightEntry : 0,
      dipOut: nk === "straight" ? JOIN.straightEntry : 0,
      rule: "circle-straight",
      text: "Circle on a straight stroke: clockwise.",
    };
  }
  // circle next to a circle, or alone
  return { sense: 1, dipIn: 0, dipOut: 0, rule: "circle-straight", text: "Circle written alone." };
}

export interface LayoutResult {
  elements: PlacedElement[];
  notes: RuleNote[];
  bbox: { minX: number; minY: number; maxX: number; maxY: number };
}

export function layoutUnits(units: SoundUnit[]): LayoutResult {
  const elements: PlacedElement[] = [];
  const notes: RuleNote[] = [];
  let pen: Point = { x: 0, y: 0 };
  let prevForm: StrokeForm | undefined;
  let prevExit = 0;
  let order = 0;

  const geo = units.map((u, i) => ({ u, i, f: getForm(u.form ?? u.sym) })).filter((g) => g.f.family !== "dot");

  for (let gi = 0; gi < geo.length; gi++) {
    const { u, i, f } = geo[gi];
    if (f.family === "circle") {
      const nextF = geo[gi + 1]?.f;
      const nextIsCircle = nextF?.family === "circle";
      const nf = nextIsCircle ? undefined : nextF;
      const nextEntry = nf ? shapeOf(nf).entry : 0;
      const pf = prevForm?.family === "circle" ? undefined : prevForm;
      const ch = chooseCircle(pf, prevExit, nf, nextEntry);
      const r = f.radius ?? 0.1;
      let h0: number;
      let amount: number;
      if (pf) {
        h0 = prevExit + ch.sense * ch.dipIn;
        if (nf) {
          const h1 = nextEntry - ch.sense * ch.dipOut;
          amount = mod360(ch.sense * (h1 - h0));
          if (amount < JOIN.minCircleTurn) amount += 360;
          // Next to a straight stroke, close the circle and let the stroke leave at an angle.
          if (nf.family === "straight" && amount < JOIN.minCircleTurnStraight) amount = JOIN.minCircleTurnStraight;
        } else amount = JOIN.freeCircleTurn;
      } else if (nf) {
        amount = JOIN.freeCircleTurn;
        const h1 = nextEntry - ch.sense * ch.dipOut;
        h0 = h1 - ch.sense * amount;
      } else {
        amount = 350;
        h0 = ch.sense > 0 ? 180 : 0;
        if (prevForm?.family === "circle") h0 = prevExit;
      }
      const pts = circleArc(pen, h0, ch.sense, amount, r, !!f.broken);
      // center: to the left of the start heading for ccw, right for cw
      const nAng = (h0 + ch.sense * 90) * DEG;
      const center = { x: pen.x + r * Math.cos(nAng), y: pen.y + r * Math.sin(nAng) };
      elements.push({ unit: i, form: f.id, family: "circle", points: pts, order: order++, length: pathLength(pts), rule: ch.rule, lesson: f.lesson, center });
      notes.push({ rule: ch.rule, text: ch.text, unit: i });
      pen = pts[pts.length - 1];
      prevExit = h0 + ch.sense * amount;
      prevForm = f;
      continue;
    }
    let sh = shapeOf(f);
    if (prevForm && prevForm.family !== "circle" && elements.length) {
      // Never double back along the previous stroke: keep a visible angle (to be, to pay).
      const back = prevExit + 180;
      const gap = norm180(sh.entry - back);
      if (Math.abs(gap) < JOIN.minJoinAngle && f.id !== "o_side") {
        // Turn a curve the way it bends (b and p get steeper after t); a straight stroke the short way.
        const dir = senseOf(f) || (gap >= 0 ? 1 : -1);
        const turn = dir * JOIN.minJoinAngle - gap;
        sh = rotateShape(sh, turn);
        notes.push({ rule: "join-angle", text: `${f.symbol} turned ${Math.round(Math.abs(turn))}° so it doesn't double back on ${prevForm.symbol}.`, unit: i });
      }
    }
    if (f.id === "o_side" && prevForm && prevForm.family !== "circle" && elements.length) {
      // The side hook fits between its neighbours: it leaves the previous stroke at an angle,
      // dips into a small c, and comes out already heading the way r/l/n/m start.
      const nextF = geo[gi + 1]?.f;
      const entry = prevExit + 180 + JOIN.sideHookOffset;
      const exit = nextF && nextF.family !== "circle" ? shapeOf(nextF).entry : entry + (f.curvature ?? 160);
      let turn = mod360(exit - entry);
      if (turn < 40) turn += 360;
      let start = entry;
      if (turn > JOIN.sideHookMaxTurn) {
        // e.g. after s (soul, sore): a full c would loop; dip down into the next stroke instead.
        turn = JOIN.sideHookDip;
        start = exit - turn;
      }
      sh = headingShape(start, turn, f.size ?? 0.1, f.flat ?? 0.5, f.skew ?? 0);
    }
    let lead: Point[] = [];
    if (prevForm && prevForm.family === "curve" && (f.family === "curve") && elements.length) {
      // Round off the joint between two curves when the bend goes the way one of them turns.
      const bend = norm180(sh.entry - prevExit);
      const sgn = Math.sign(bend);
      if (Math.abs(bend) > 8 && Math.abs(bend) < JOIN.connectMaxBend && (sgn === senseOf(f) || sgn === senseOf(prevForm))) {
        const R = Math.min(0.12, Math.max(0.03, JOIN.connectFactor * Math.min(f.size ?? 0.3, prevForm.size ?? 0.3)));
        lead = circleArc(pen, prevExit, sgn, Math.abs(bend), R, false);
        pen = lead[lead.length - 1];
      }
    }
    const pts = [...lead.slice(0, -1), ...sh.pts.map((p) => ({ x: p.x + pen.x, y: p.y + pen.y }))];
    elements.push({ unit: i, form: f.id, family: f.family, points: pts, order: order++, length: pathLength(pts), rule: u.rule, lesson: f.lesson });
    pen = pts[pts.length - 1];
    prevExit = sh.exit;
    prevForm = f;
  }

  // Dots: h above the following vowel; -ing after the end; brief-form dot alone.
  for (let i = 0; i < units.length; i++) {
    const u = units[i];
    const f = getForm(u.form ?? u.sym);
    if (f.family !== "dot") continue;
    let at: Point;
    if (u.sym === "h") {
      const nextEl = elements.find((e) => e.unit > i);
      if (nextEl && (nextEl.family === "circle" || nextEl.family === "hook")) {
        const top = Math.max(...nextEl.points.map((p) => p.y));
        const cx = nextEl.center?.x ?? nextEl.points.reduce((s, p) => s + p.x, 0) / nextEl.points.length;
        at = { x: cx, y: top + JOIN.hDotGap };
      } else if (nextEl) {
        at = { x: nextEl.points[0].x, y: Math.max(...nextEl.points.map((p) => p.y)) + JOIN.hDotGap };
      } else at = { x: 0, y: 0.25 };
    } else if (u.sym === "ing") {
      const last = elements.filter((e) => e.unit < i).pop();
      const end = last ? last.points[last.points.length - 1] : { x: 0, y: 0 };
      at = { x: end.x + JOIN.ingGap, y: end.y };
    } else {
      at = { x: 0, y: 0.12 };
    }
    elements.push({ unit: i, form: f.id, family: "dot", points: [at], radius: f.radius, order: 0, length: 0.05, rule: u.rule, lesson: f.lesson });
  }

  // Writing order: strokes in order; the h dot is written after the outline, the ing dot last.
  let o = 0;
  for (const e of elements) if (e.family !== "dot") e.order = o++;
  for (const e of elements) if (e.family === "dot" && units[e.unit].sym !== "ing") e.order = o++;
  for (const e of elements) if (e.family === "dot" && units[e.unit].sym === "ing") e.order = o++;
  elements.sort((a, b) => a.order - b.order);

  // Baseline: first downstroke (other than s) ends on the line; otherwise the first consonant starts on it.
  const strokes = elements.filter((e) => e.family === "straight" || e.family === "curve" || e.family === "hook");
  let anchorY = 0;
  if (strokes.length) {
    let anchor = strokes[0];
    let useEnd = isDownstroke(getForm(anchor.form));
    const first = getForm(anchor.form);
    if (first.symbol === "s" || first.symbol === "x") {
      const second = strokes[1];
      if (second && isDownstroke(getForm(second.form)) && getForm(second.form).symbol !== "s") {
        anchor = second;
        useEnd = true;
      }
    }
    const p = useEnd ? anchor.points[anchor.points.length - 1] : anchor.points[0];
    anchorY = p.y;
  } else if (elements.length) {
    const ys = elements.flatMap((e) => e.points.map((p) => p.y));
    anchorY = Math.min(...ys);
  }
  const all = elements.flatMap((e) => e.points);
  const minX0 = all.length ? Math.min(...all.map((p) => p.x)) : 0;
  for (const e of elements) {
    e.points = e.points.map((p) => ({ x: p.x - minX0, y: p.y - anchorY }));
    if (e.center) e.center = { x: e.center.x - minX0, y: e.center.y - anchorY };
  }
  const pts = elements.flatMap((e) => e.points.map((p) => ({ p, r: e.radius ?? 0 })));
  const bbox = pts.length
    ? {
        minX: Math.min(...pts.map((q) => q.p.x - q.r)),
        minY: Math.min(...pts.map((q) => q.p.y - q.r)),
        maxX: Math.max(...pts.map((q) => q.p.x + q.r)),
        maxY: Math.max(...pts.map((q) => q.p.y + q.r)),
      }
    : { minX: 0, minY: 0, maxX: 0, maxY: 0 };
  return { elements, notes, bbox };
}
