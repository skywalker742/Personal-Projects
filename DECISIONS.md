# Decisions

| Phase | Decision | Why |
|---|---|---|
| 0 | Repo was empty, so Phase 0 (scaffold) was done before Phase 1. | Phase 1 needs the app shell. |
| 0 | Next.js 16.4 (create-next-app default), Tailwind v4 via `@tailwindcss/turbopack`. Removed the template's `cacheComponents`/`partialPrefetching` flags. | Latest stable; the experimental caching flags add constraints this mostly client-side app doesn't need. |
| 0 | No Google fonts; system font stack. | Builds without network; spec says no fonts for shorthand anyway. |
| 0 | Theme = `data-theme` on `<html>` set by an inline script before paint; "Auto" follows the OS. | Avoids a flash of the wrong theme. |
| 0 | Lesson schema includes a `briefForms` section type besides the §7 examples. | Phase 3 asks for a brief-form section in Lessons 3 and 4. |
| 0 | `@playwright/test` pinned to 1.63.0. | Matches the pre-installed Chromium. |
