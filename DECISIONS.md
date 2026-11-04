# Decisions

| Phase | Decision | Why |
|---|---|---|
| 0 | Repo was empty, so Phase 0 (scaffold) was done before Phase 1. | Phase 1 needs the app shell. |
| 0 | Next.js 16.4 (create-next-app default), Tailwind v4 via `@tailwindcss/turbopack`. Removed the template's `cacheComponents`/`partialPrefetching` flags. | Latest stable; the experimental caching flags add constraints this mostly client-side app doesn't need. |
| 0 | No Google fonts; system font stack. | Builds without network; spec says no fonts for shorthand anyway. |
| 0 | Theme = `data-theme` on `<html>` set by an inline script before paint; "Auto" follows the OS. | Avoids a flash of the wrong theme. |
| 0 | Lesson schema includes a `briefForms` section type besides the §7 examples. | Phase 3 asks for a brief-form section in Lessons 3 and 4. |
| 0 | `@playwright/test` pinned to 1.63.0. | Matches the pre-installed Chromium. |
| 1 | Geometry in "line units" (1 = ruled-line spacing), y up; SVG flips y and sizes by px-per-unit. | Proportions in the manual are stated relative to the line space (f = half, v = full). |
| 1 | Strokes are shaped by heading integration: `angle` (chord), `size`, `curvature` (total turn, sign = direction), `skew`, `flat`. | Every shape is a handful of tunable numbers in `strokes.ts`; joins use real entry/exit tangents. |
| 1 | Circles are constant-curvature loops; turning direction from the joining rules (inside curve / back of first reverse curve / outside angle / clockwise on a lone straight). Loops turn 190–550°, so they may cross themselves as in the manual (seat, need). | General rule first, overrides for exceptions (SPEC §4). |
| 1 | Curve-to-curve joints are rounded with a small arc when the bend goes the way one of the curves turns. | Manual writes fr, fl, pl, bl as one smooth sweep (free, flame, plain). |
| 1 | Metaform: sound-level symbols joined by `-` (`s-a-f`); form ids (`s1`, `s2`, `th1`, `th2`, `o_side`, `x1`, `x2`) may pin a variant. Results expose both `metaform` and `formMetaform`. | Tests assert sounds; the resolved form string shows joining choices. |
| 1 | s/th choice: match the direction of an adjacent consonant curve (next first, then previous); default comma s / clockwise th. -ses uses the opposite form for the second s. | Matches spare, pairs, saves; the manual says the choice "becomes clear later", so this is a heuristic. |
| 1 | o hook turned on its side before n, m, r, l unless a downstroke (not s) precedes it; tagged Lesson 1. | The manual's Lesson 1 outlines (home, mole, roll, stone) already show it. |
| 1 | Vowel mapping: EY→a (L1), AE/AA→a (L3), AA spelled o/au/aw→o (L4), AO→o (L4, or L1 before r), EH before r spelled with a→a (L1, dare/pair), IH/EH→e (L3, but IH before r is L1), ER1→e-r (L3), ER0→r (vowel omitted), AH0 omitted unless spelled i/y/e (not -en) or word-initial, AY→i (L2). Later sounds (oo, short u, ow, oi, w, y, ng) are drawn approximately and flagged as Lesson 6+. | Derived from the manual's word lists; all 160+ reference words produce the expected metaform. |
| 1 | x is used only when the spelling has x (makes = k-s, mix = x). | CMU gives K S for both. |
| 1 | Phrases are concatenated brief forms; the phrase table is a whitelist. "to" + word starting with a downstroke is phrased by rule (Lesson 5). Added manual Lesson 4 phrases not in the spec list (for their, with the, I could …) and brief form "cannot". | Spec: system facts, not copied text. |
| 1 | "with" = clockwise th (th1), same as "the". | Manual's "with" is a clockwise curve; differs from "their" (th2). See TODO-REVIEW. |
| 1 | The CMU dictionary (4.7 MB) is dynamically imported on the client (own chunk); the gallery renders on the server. | Keeps the first page load light; gallery screenshots are deterministic. |
| 1 | Letter↔sound alignment by a small DP over common spellings; overrides get a greedy guess. | Needed for hover highlighting (SPEC §6.1). |
| 1 | `/dev/gallery` is a normal route (also in production builds). | Simple; it exposes nothing private. Gate it later if needed. |
| 1 | `/reference/tuc/` was not in the provided zip, so only the manual was used. | — |
| 1b | Circle joins use one angle convention (`dipIn`/`dipOut`): 0 = tangent, + = stroke meets the circle at an angle with the circle on the joint, − = head-on. Between two straights the dip is 38°. | Manual p. 6 (man, made, name): the line runs across the top of the circle. A tangent join made circles look detached. |
| 1b | Next to a straight stroke a circle goes at least 290° round; the straight leaves at an angle. | fine, fame, vain: the circle reads as closed and the stroke crosses out of it, as in the manual. |
| 1b | Reverse curves: the circle turns with the second curve (back of the first, inside the second). The first curve enters it 30° head-on and the second leaves it smoothly. | Manual pp. 3–5: fail, fare, fear show the circle in the corner below the f, with l/r leaving from its bottom; care, gale show an "e"-shaped loop on top of the joint. Same-direction curves (vague: v-a-g) still use "inside the curves". |
| 1b | General "visible angle" rule (`join-angle`): if a stroke would start within 22° of doubling back along the previous one, it is turned away. Curves turn the way they bend, straights the short way. | to be / to pay / to buy hid the t. The manual shows a sharp apex (p. 13). 22° keeps the manual's acute s–n angle in snow. |
| 1b | Side o hook adapts to its neighbours: it leaves the previous stroke 50° from doubling back and turns until it heads the way the next stroke starts. After s (where a full c would loop) it becomes a short 75° dip. | Manual coal, goal, mole, door, tore: a small c or dip that runs into r/l with no crossing. |
| 1b | s is bigger (0.23, was 0.17). After an upstroke (t, d) with no curve to match, s takes the counter-clockwise form so it doesn't curl back over the upstroke. | seat, seed, miss were too small. In "to say" the manual draws a "6" with the circle away from the t. |
| 1b | New stroke form `th_with` (Lesson 4): a clockwise th that starts with a curl. Used for "with" and "with the". | Manual p. 10: "with" is a clockwise curve with a small curl ("σ"), not the same as "the". |
| 1b | Long i is drawn with a V-shaped dent pointing to the centre, half-way round (opposite the joint), 60% of the radius deep. | The old dent was invisible. |
| 1b | `/dev/gallery?w=word,word` renders chosen words large for close comparison. | Faster tuning loop. |
