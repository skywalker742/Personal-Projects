# CLAUDE.md

Gregg Shorthand **Simplified (1949)** learning platform. `SPEC.md` is the source of truth; read it first.
Never mix in rules from Anniversary, Diamond Jubilee, Series 90 or Centennial.

## Working rules
- **One phase at a time, commit after each** (`Phase N: <summary>`).
- Before committing: `npm run typecheck`, `npm run lint`, `npm test`, `npm run test:e2e`.
- Log decisions in `DECISIONS.md` (phase, decision, why) and open issues in `TODO-REVIEW.md`.

## Copyright rule
The manual is copyrighted (McGraw-Hill); the *system* is not.
- Use the manual for rules, stroke shapes, proportions and lesson order.
- Never copy its paragraphs, practice sentences or scans into the site. Write all prose and sentences fresh. Single English words in word lists are fine.

## Reference sources (never served, never committed)
- `/reference/manual-page-01.png … 15.png`: manual pages 1–15 (Lessons 1–5). Ground truth.
- `/reference/tuc/`: TU Clausthal converter outlines. Second opinion only; the manual wins. Never call, scrape or embed that site from the app or tests.
- `/reference` is git-ignored.

## Stack
Next.js 16 (App Router) + TypeScript + Tailwind v4 · SVG rendering (no images/fonts) · Zod-validated lesson JSON ·
`ProgressStore` over localStorage · CMU Pronouncing Dictionary · Vitest (engine) · Playwright (screenshots).

## Folder structure
```
content/lessons/NN-slug.json   lesson data (pure data, Zod-validated)
src/app/                       routes: /playground, /lessons, /lessons/[id], /practice/*, /dev/gallery
src/engine/                    the shorthand engine (pure TS, no React)
  strokes.ts                   stroke primitives as DATA (tune shapes by editing numbers)
  rules.ts                     rule registry (id, lesson, description)
  briefForms.ts                brief forms & phrases (metaform strings)
  overrides.ts                 hand-tuned outlines for words the rules get wrong
  metaform.ts                  plain-text stroke notation, e.g. "s-a-f"
  tokenize / phonemes / align / sounds / forms / layout / svg   pipeline steps
src/lessons/                   lesson schema, loader, section registry
src/components/                React components (OutlineSvg, etc.)
tests/e2e/                     Playwright tests + screenshot baselines
docs/                          guides
```

## Engine pipeline
text → tokenize → brief forms & phrases → overrides → phonemes (CMU, fallback) → Gregg sounds (rules)
→ stroke forms (joining choices) → layout → SVG. Every stroke carries metadata (letters, sound, rule, lesson).
`maxLesson` limits strokes/rules/brief forms; anything later is flagged "not learned yet".
