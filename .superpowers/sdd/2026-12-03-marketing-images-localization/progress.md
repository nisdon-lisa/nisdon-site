# SDD ledger — plan: docs/superpowers/plans/2026-12-03-marketing-images-localization.md

Setup: no Git repository is present, so worktree creation, commit ranges, and Git-backed task scripts are unavailable; executing in the user-approved workspace and recording command evidence here.
Pre-flight: Task 1 produces `getMarketingImage` and `getHeroPoster`; Task 3 consumes the same signatures — consistent.
Pre-flight: Task 2 produces `<key>.<language>.png` assets; Task 1 consumes those exact paths — consistent.
Pre-flight: Task 3 produces localized React rendering; Tasks 4 and 5 consume that built behavior — consistent.
Task 2: Ruling: use deterministic SVG text overlays over shared, exact original poster bases instead of AI-cleaned duplicate rasters — this preserves every real shoe/photo/icon pixel, gives browser-native Arabic/Khmer shaping, and avoids roughly 140 MB of duplicate PNGs; cost if wrong: a browser that blocks same-origin SVG image references would show the overlay without its photographic base, so production build and live smoke tests must verify it.
Task 1: complete (no Git range, tests: `pnpm vitest run src/i18n/marketingImages.test.js` → 4 passed)
Task 2: complete (no Git range, tests: `pnpm vitest run scripts/marketing-posters/render.test.js` → 5 passed; generated 57 SVG files and 9 shared bases, 0 zero-byte files)
Task 3: complete (no Git range, tests: `pnpm vitest run src/App.test.jsx src/i18n/marketingImages.test.js` → 39 passed)
Task 4: complete (no Git range, tests: `pnpm vitest run` → 25 files / 225 tests passed; `pnpm build` → success; 57 SVGs parsed with 0 XML errors and 0 missing variants)
Independent review: found a release-blocking SVG subresource risk plus fallback, wrapping, and visual-verification gaps.
Review fix: every localized SVG now embeds its photographic PNG base as a data URI, so the poster remains self-contained when loaded through `<img>`; regression test added and passed.
Review fix: supported-language assets now fall back to English if a generated variant is absent; regression test added and passed.
Review fix: poster copy now auto-sizes/wraps, masks old English at full opacity, keeps Arabic text inside the right edge, and covers the full warehousing label/footer regions.
Browser verification: headless Chrome screenshots inspected for Chinese, Arabic, German, Polish, and Khmer variants. Arabic clipping and Khmer residual English were found visually and corrected.
Final verification: `pnpm vitest run` → 25 files / 227 tests passed; `pnpm build` → success. The only build notice is Vite's existing large-chunk advisory.
Ruling: retain this ledger because the workspace has no Git history and it is the only durable execution/review record.
Production deployment: Vercel build completed and `https://nisdon.com` was aliased to deployment `https://nisdon-kqiyomkby-lisanisdon-3936s-projects.vercel.app`.
Live smoke test: homepage 200; production JS bundle 200; hashed Chinese global poster SVG 200 with `Content-Type: image/svg+xml`.
Follow-up root cause: capability-story eyebrows and bullet points were hard-coded in English, while missing homepage locale fields silently inherited English from the fallback dictionary.
Follow-up TDD: added regression coverage requiring every homepage marketing field plus all 6 story eyebrows and 18 story bullets to differ from English in every non-English locale; confirmed RED before implementation and GREEN after localization.
Follow-up implementation: all homepage marketing labels, proof strips, story metadata, section copy, and CTAs now have explicit translations in zh/ar/vi/de/pl/km/it. Non-English story headings use a language class, smaller responsive type, and `overflow-wrap:anywhere`.
Follow-up verification: `pnpm vitest run` → 25 files / 230 tests passed; `pnpm build` → success; production deployed to `https://nisdon-1ra9mp6uu-lisanisdon-3936s-projects.vercel.app` and aliased to `https://nisdon.com`.
Live Vietnamese CDP check: `lang=vi`; Vietnamese work heading, warehousing label, and bullet present; old `COMPONENT PREPARATION` and `WHAT WE DO` absent; no capability-story heading exceeded its copy-column boundary.
Contact-page follow-up root cause: `HomeInquirySection` bypassed the translator entirely, hard-coded all copy/errors/options in English, and forced `lang="en" dir="ltr"`.
Contact-page TDD: added failing Vietnamese UI/validation, Arabic direction, and all-locale no-English-fallback tests before implementation; focused suite → 14/14 passed after the fix.
Contact-page implementation: localized 31 interface strings across all 8 languages, including heading/copy, fields, product options, placeholders, privacy, validation, submit states, status messages, image alt text, and call label. Arabic uses RTL while email remains LTR; stable form values and API payload language are unchanged.
Contact-page verification: `pnpm vitest run` → 25 files / 232 tests passed; `pnpm build` → success; deployed to `https://nisdon-1t4yy73qe-lisanisdon-3936s-projects.vercel.app` and aliased to `https://nisdon.com`.
Live Contact CDP check: Vietnamese title, work-email label and privacy text present with no old English form labels; Arabic page reports `lang=ar`, section `dir=rtl`, email input `dir=ltr`, and Arabic title/email label present.
