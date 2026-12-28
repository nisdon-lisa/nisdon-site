# SDD ledger — plan: docs/superpowers/plans/2026-12-02-home-inquiry-section.md

Ruling: The workspace is not a Git repository, so isolated worktrees, task commits, and script-generated review ranges are unavailable — execute in the supplied workspace with per-task RED→GREEN evidence — cost if wrong: no Git-level rollback or commit-range review for this change.
Pre-flight: Task 1 produces POST /api/home-inquiry; Task 2 consumes that exact endpoint and payload fields — interfaces match.
Pre-flight: Task 2 and Task 3 share public contact identifiers — exact values match the spec.
Pre-flight: Task 4 consumes the tested outputs of Tasks 1–3 — commands match package scripts and existing Vercel project binding.

Task 1: complete (no Git range; tests: `pnpm test -- --run` → 22 files, 207 tests passed; RED confirmed missing modules, GREEN confirmed 18 focused tests passed).

Task 2: complete (no Git range; RED confirmed missing HomeInquirySection and legacy App expectations; GREEN: `pnpm vitest run src/components/HomeInquirySection.test.jsx src/App.test.jsx` → 2 files, 38 tests passed).

Task 3: complete (no Git range; RED confirmed legacy Contact/FAQ identity; GREEN: `pnpm vitest run src/App.test.jsx src/components/FaqQuestionForm.test.jsx api/faq-question.test.js server/faqQuestion.test.js` → 4 files, 55 tests passed).

Task 4 verification: `pnpm vitest run` → 23 files, 212 tests passed; `pnpm build` → production build succeeded (existing bundle-size advisory only).

Final review: self-review required because the user selected Native execution and no subagent was requested; no Git review package is available in this non-repository workspace.

Deployment: blocked after three safe strategies. Latest CLI rejects non-ASCII asset paths (`ByteString`), prebuilt mode is blocked by Windows symlink permissions, and CLI 39.4.2 reports an expired/invalid Vercel token. Local implementation, tests, and production build remain complete; deployment requires refreshing Vercel CLI authentication.

Deployment resumed after user authentication: production deployment `FU5MpxT76foWD6L4P9FzcF6bygMi` completed and was aliased to `https://nisdon.com`. Verification: homepage HTTP 200; live bundle `index-AmsSQfus.js` contains the new inquiry heading and `sales@nisdon.com`; `/api/home-inquiry` returns 405 for GET, confirming the deployed POST-only endpoint is active.

