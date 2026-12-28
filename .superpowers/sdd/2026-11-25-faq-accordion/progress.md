# SDD ledger — plan: docs/superpowers/plans/2026-11-25-faq-accordion.md

Setup ruling: workspace is not a Git repository, so worktree creation, commits, task helper commit ranges, and branch review packaging are unavailable; execute in place and retain test/build evidence here.
Baseline: `pnpm test -- --run` → 14 files, 113 tests passed.
Pre-flight: Task 1 produces `FaqPage` class/state hooks consumed by Task 2; names will be fixed by the Task 1 tests before CSS is added. Task 3 consumes the completed component and styles without introducing a new interface.
Task 1: complete (`pnpm exec vitest run src/components/FaqPage.test.jsx src/App.test.jsx` → 2 files, 28 tests passed).
Task 2 ruling: the planned style-hook RED duplicated Task 1's required class contract and already passed after Task 1; adding a source-text or computed-CSS assertion would test implementation/framework rather than user behavior. Retain the existing structural contract test and verify CSS through the focused suite, production build, and preview.
Task 2: complete (`pnpm exec vitest run src/components/FaqPage.test.jsx` → 1 file, 3 tests passed).
Task 3: complete (`pnpm test -- --run` → 15 files, 118 tests passed; `pnpm build` → Vite build succeeded; FAQ copy present in `dist`).
Final review: fresh reviewer found two Important issues and one Minor issue.
Final: fixed production CTA copy mismatch — `provides stable styling hooks and sends buyers to contact` RED→GREEN using the real English translator, suite 118/118.
Final: fixed collapsed controls pointing to absent answer nodes — FAQ association tests RED→GREEN with persistent hidden regions, suite 118/118.
Final: minor (deferred): the button contains an `h2`; reviewer recommends moving heading semantics outside the button or using a phrasing-content span.
Final environment: no Git repository, so changes remain in place without merge/PR options; retained this ledger because no commit history exists.
