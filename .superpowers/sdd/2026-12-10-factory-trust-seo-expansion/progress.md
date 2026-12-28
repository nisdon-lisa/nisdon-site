# SDD ledger — plan: docs/superpowers/plans/2026-12-10-factory-trust-seo-expansion.md

Ruling: The project is not a Git repository, so worktree creation, commit ranges, and Git review packages are unavailable — execute in the user-provided workspace with the same RED/GREEN gates, task ledger, full verification, and fresh final reviewer — cost if wrong: there is no Git rollback or commit-by-task history.
Pre-flight: Tasks 2–5 consume Task 1 SEO route metadata; Tasks 3–4 consume the catalogue selector and page registry from Task 3; Task 5 consumes all route paths. Interfaces are consistent with the spec.

Task 1: complete (no Git range; tests: `pnpm test -- --run src/seo/siteSeo.test.js src/App.test.jsx` → 34 files, 289 tests passed)

Task 2: complete (no Git range; tests: `pnpm test -- --run src/components/FactoryTourPage.test.jsx src/App.test.jsx` → 35 files, 291 tests passed)

Task 3: complete (no Git range; tests: `pnpm test -- --run src/data/seoLandingPages.test.js src/components/SeoLandingPage.test.jsx src/App.test.jsx` → 37 files, 296 tests passed)

Task 4: complete (no Git range; tests: `pnpm test -- --run src/App.test.jsx src/components/ProductDetail.test.jsx src/components/QualityPage.test.jsx src/components/NewsPage.test.jsx` → 37 files, 298 tests passed)

Task 5: complete (no Git range; full verification: `pnpm test -- --run` → 38 files, 301 tests passed; `pnpm run build` → exit 0)

Ruling: sitemap and robots use `https://www.nisdon.com` as the static production origin because the site's existing email/domain identity is nisdon.com and XML sitemap URLs must be absolute — cost if wrong: replace this origin before publishing.

Deferred minor: the production build reports an existing large JavaScript chunk and large localized SVG assets; the enhancement is functional, but a later performance pass should add route-level code splitting and optimize those legacy assets.

Final reviewer: completed read-only review. Critical/Important findings were re-graded as valid and handled in one fix pass: affirmative protection matching with negation tests; normalized routes; one apex production origin; static per-route/product SEO HTML; corrected quality evidence image; native product/inquiry links; missing Factory Tour/Quality/inquiry journey links; assembly/finishing stage; Chinese product/evidence/footer copy; English fallback language direction; responsive hero image heights; built sitemap now includes product detail URLs.

Ruling: the apex `https://nisdon.com` is the canonical production origin because an existing deployment plan explicitly names that origin — cost if wrong: update `src/seo/siteConfig.js` and rebuild before deployment.

Deferred minor: route-specific descriptions for Products, Quality, FAQ and Contact can be made more distinct in a later editorial SEO pass; this does not block the four requested landing pages.

Deferred minor: `src/data/seoLandingPages.js` remains densely formatted legacy-style data and should be prettified in a later maintainability pass; functional selection and page behavior are covered by tests.

Post-review verification: `pnpm test -- --run` → 38 files, 305 tests passed; `pnpm run build` → exit 0; generated route HTML inspected for canonical, Open Graph, JSON-LD and noscript content; generated sitemap includes `/products/207`.



