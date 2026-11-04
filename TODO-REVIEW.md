# Needs review

## Phase 1: engine and Playground

- No `/reference/tuc/` images were provided, so the TU Clausthal second opinion was not used.
- Tuning: three rounds of comparing `/dev/gallery` screenshots with manual pages 1–15, adjusting `strokes.ts` and the `JOIN` constants in `layout.ts`.
- All reference words give the expected **metaform** (tests). The list below is about **shape**: outlines that still look wrong next to the manual.

### Words that still look wrong

| Word / phrase | Metaform (resolved forms) | Problem |
|---|---|---|
| to be, to pay, to buy | `t-b`, `t-p-a`, `t-b-i` | b/p start almost back along the t, so the t is hidden. |
| to say | `t-s1-a` | the s disappears into the large circle. |
| so, snow | `s1-o`, `s1-n-o` | s and o hook merge into a blob; the manual's "2"-shaped s is clearer. |
| seat, seed, steam | `s1-e-t`, `s1-e-d`, `s1-t-e-m` | the initial s is very small next to the circle/t. |
| store, tore | `s1-t-o_side-r`, `t-o_side-r` | side o hook on top of t makes a crossing; the manual shows a clean little hook. |
| mole, coal, goal | `m-o_side-l`, `k-o_side-l`, `g-o_side-l` | after the side hook, l starts lower than in the manual. |
| fail, fare | `f-a-l`, `f-a-r` | circle between reverse curves is a big crossing loop; the manual's circle is neater. |
| vague, strange, oblige | `v-a-g`, `s1-t-r-a-n-j`, `o-b-l-i-j` | awkward loops and crossings. |
| miss, mix | `m-e-s1`, `m-e-x1` | tiny circle crowded by the s. |
| skates | `s1-k-a-t-s1` | s–k angle looks odd. |
| with | `th1` | same as "the"; the manual's "with" has a tighter curl. Is a separate form wanted? |
| I, mile, price (long i) | `i` | the "broken circle" dent is subtle. |

### Overrides in use (`src/engine/overrides.ts`)
- `says` → `s1-s2`: CMU stresses the vowel; manual writes joined s-s.
- `tear` → `t-a-r`: two senses; the manual shows both (large and small circle).
- `read`, `lead` → `r-e-d`, `l-e-d`: CMU lists the past tense / metal first (EH, Lesson 3); the outline is the same either way.

### Other things to check
- Vowel mapping heuristics (see DECISIONS.md), especially AH0 handling and AA→o by spelling.
- Circle direction on a lone straight stroke is clockwise (knee, me, day); check against later lessons.
- Commas, colons, quotes and "!" are not written (no mark in Lessons 1–5).
