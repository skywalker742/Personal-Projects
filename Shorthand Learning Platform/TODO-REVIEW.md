# Needs review

## Phase 1: engine and Playground

- No `/reference/tuc/` images were provided, so the TU Clausthal second opinion was not used.
- Tuning: three rounds of comparing `/dev/gallery` screenshots with manual pages 1–15, adjusting `strokes.ts` and the `JOIN` constants in `layout.ts`.
- All reference words give the expected **metaform** (tests). The list below is about **shape**: outlines that still look wrong next to the manual.

### Fixed in the shape pass (Phase 1b)
All fixed with general rules or stroke numbers; **no overrides were added**. Check them at `/dev/gallery?w=seat,seed,steam,miss,mix,so,snow,to say,to be,to pay,to buy,store,tore,mole,coal,goal,fail,fare,vague,with,the,my,mile,fine,man,made`.

| Issue | Words | Fix |
|---|---|---|
| s too small / swallowed | seat, seed, steam, miss, mix, so, snow, to say | s size 0.17 → 0.23. Circles next to s are entered at an angle. After t/d, s takes the left form (to say → `t-s2-a`). |
| Stroke doubling back | to be, to pay, to buy | New `join-angle` rule: at least 22° between a stroke and the one before it. |
| Side o hook | store, tore, mole, coal, goal | The hook fits its neighbours: a small c or dip flowing into r/l, no crossing. |
| Reverse-curve circles | fail, fare, vague | Rule worked out from pp. 3–5 (see DECISIONS.md). vague is same-direction (v, g both clockwise), so it stays "inside the curves". |
| with | with, with the | Own form `th_with` (`with` → `th_with`). |
| Long i dent | my, mile, price, high | V-shaped inward dent. |
| Detached circles | fine, man, made | Straight strokes meet circles at an angle; circles next to straights close to ≥ 290°. |

### Words that still look wrong

| Word / phrase | Metaform (resolved forms) | Problem |
|---|---|---|
| skates | `s1-k-a-t-s2` | the s–k join turns k downward (join-angle rule) and the circle is large; messy compared with the manual. |
| to change | `t-ch-a-n-j` | crowded: the a circle overlaps the t/ch apex. |
| steam, stay, stain | `s1-t-e-m`, `s1-t-a`, `s1-t-a-n` | s before t reads as a narrow leaf; the manual's s is rounder. |
| strange, oblige | `s1-t-r-a-n-j`, `o-b-l-i-j` | still awkward loops. |
| so | `s1-o` | the hook is small under the bigger s; readable but not as in the manual. |
| fail, fare | `f-a-l`, `f-a-r` | the rule is right now; the manual's circle is a slightly flatter ellipse. Circles are always round in this engine. |

### Overrides in use (`src/engine/overrides.ts`)
- `says` → `s1-s2`: CMU stresses the vowel; manual writes joined s-s.
- `tear` → `t-a-r`: two senses; the manual shows both (large and small circle).
- `read`, `lead` → `r-e-d`, `l-e-d`: CMU lists the past tense / metal first (EH, Lesson 3); the outline is the same either way.

### Other things to check
- Circles are perfect circles; the manual's loops are often narrow ellipses (fade, seed). An "aspect" parameter could be added later.
- Vowel mapping heuristics (see DECISIONS.md), especially AH0 handling and AA→o by spelling.
- Circle direction on a lone straight stroke is clockwise (knee, me, day); check against later lessons.
- Commas, colons, quotes and "!" are not written (no mark in Lessons 1–5).
