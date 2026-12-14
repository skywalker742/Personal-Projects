# Winter Break Study Break Lab

Gus's winter-break (Dec 2026 – Jan 2027) self-study platform: daily reading schedule and quizzes for six macro/finance books, Macro Musings episode quizzes, a Government & Economics section, and a to-do list.

Originally built as a Claude artifact ("Winter Break Study Lab"). This folder is an export of artifact version `1797211184-d87f` (exported 2026-12-14).

## Files

| File | What it holds |
|---|---|
| `index.html` | The whole app (layout, styles, logic) |
| `content.js` | Book schedules, daily quizzes, comprehensive quizzes, answer keys |
| `podcasts.js` | Macro Musings episode list and quizzes |
| `gov.js` | Government & Economics lessons, videos and quizzes |
| `covers/*.jpg` | Book cover images |

## Running it

Open `index.html` in a browser, or serve the folder (for example `python3 -m http.server`) and visit it. No build step.

## What only works inside Claude

The page asks Claude's artifact runtime (`window.claude.use(...)`) for three capabilities. Outside Claude they aren't there, and the page falls back as follows:

- **db + user (progress sync):** inside Claude, quiz answers and to-dos sync to your Claude account. Outside, progress is saved only in that browser's `localStorage`, so it won't carry over from the Claude version or between devices.
- **sample ("Mark with Claude"):** the button that grades written responses with Claude is hidden outside Claude. The rubric boxes still show, so you can mark yourself.

Everything else (schedules, quizzes, answer checking, covers, to-dos) works as a plain static page.
