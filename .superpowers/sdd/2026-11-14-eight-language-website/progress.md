# SDD ledger — plan: docs/superpowers/plans/2026-11-14-eight-language-website.md

Ruling: Current workspace is not a Git repository, so worktree, task-start/task-done Git ranges, commits, and branch finishing are unavailable — use focused RED/GREEN tests plus the full suite/build as equivalent gates — cost if wrong: no commit-level rollback history for this feature.
Pre-flight: Tasks 1→2 share SUPPORTED_LANGUAGES; interfaces match.
Pre-flight: Tasks 1→3 share createTranslator and language metadata; interfaces match.
Pre-flight: Tasks 3→4 share t(key, params); interfaces match.
Pre-flight: Tasks 3→5 share t(key, params) and stable category IDs; interfaces match.
Pre-flight: Tasks 1–5→6 feed full regression/build; interfaces match.
Task 1: complete (tests: src/i18n/i18n.test.js → 3 passed)
Task 2: complete (tests: src/components/LanguageSelector.test.jsx → 3 passed)
Task 3: complete (tests: src/App.test.jsx language persistence/RTL/routes/editor → passed)
Task 4: complete (homepage and public page shell translated; App regression tests passed)
Task 5: complete (catalogue/product component tests → 10 passed)
Task 6: complete (full suite 10 files/56 tests passed; Vite production build passed; localhost:5176 HTTP 200)
Final: fixed incomplete prominent translation coverage — Chinese capability assertions and complete locale-key coverage RED→GREEN, suite 58/58.
Final: fixed Arabic dedicated-contact identifier direction — contact LTR regression test RED→GREEN, suite 58/58.
Final: fixed sparse locale dictionaries — every locale now exposes the full public interface key set and translated story/capability/page summaries, suite 58/58.
Final: minor (deferred): Some CMS-managed service/card copy and several image alt texts still use English fallback; embedded image artwork intentionally remains English per spec.
Final verification: Vite production build passed; localhost:5176 returned HTTP 200.
