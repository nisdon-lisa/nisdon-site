# Marketing Images Localization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the homepage and section-page marketing posters switch with the site's eight supported languages while excluding product-detail and evidentiary photography.

**Architecture:** A focused marketing-image registry owns poster keys, localized static imports, English fallback, localized alt text, and language-neutral hero handling. Text-free masters are created once, then deterministic browser-rendered typography produces the seven additional language variants without AI-generated lettering; React resolves only the active language URL and uses the same URL for thumbnails and full-size links.

**Tech Stack:** React, Vite static assets, Vitest/Testing Library, HTML/CSS/SVG-based raster composition, optimized PNG/WebP.

**Spec:** `docs/superpowers/specs/2026-12-03-marketing-images-localization-design.md`

## Global Constraints

- Supported language codes are exactly `en`, `zh`, `ar`, `vi`, `de`, `pl`, `km`, and `it`.
- Scope is the homepage hero, global-supply poster, two footwear posters, and five capability posters; product-detail images and real evidence photography remain unchanged.
- Existing English posters remain the English versions; missing localized variants fall back to English without a broken image.
- The hero default poster is language-neutral; a CMS hero override remains higher priority and is treated as language-neutral.
- Arabic copy uses RTL layout; brand names and OEM/ODM remain correctly directed.
- Final raster text must be deterministic and reviewable, not model-generated small lettering.
- Poster dimensions, aspect ratios, product positions, icon positions, colours, and backgrounds stay stable across languages.
- Only the active language asset is requested by the browser; capability thumbnail `src` and full-size link `href` must match.
- The repository has no Git metadata, so plan execution records verification results instead of commit steps.

## Review Focus

- Unsupported or missing language input returns the English URL and English alt text rather than `undefined`.
- Switching to Arabic changes poster assets and alt text in the same render without changing route or scroll position.
- Capability links open the same localized file shown in their nested image.
- CMS hero overrides continue to win over the language-neutral bundled hero poster.
- Product catalogue and detail-gallery assets never enter the marketing-image registry or acquire language suffixes.

---

### Task 1: Localized Marketing Image Registry

**Files:**
- Create: `src/i18n/marketingImages.js`
- Test: `src/i18n/marketingImages.test.js`

**Interfaces:**
- Consumes: `SUPPORTED_LANGUAGES` and `DEFAULT_LANGUAGE` from `src/i18n/languages.js`; final static files under `src/assets/localized-marketing/`.
- Produces: `MARKETING_IMAGE_KEYS`, `getMarketingImage(key, language) -> { src, altKey }`, and `getHeroPoster(language) -> string`.

- [ ] **Step 1: Write failing registry tests**

  Assert all nine scoped keys resolve for all eight languages, unknown languages fall back to English, missing keys return `null`, and catalogue paths never appear in registry values.

- [ ] **Step 2: Run the focused test and verify failure**

  Run: `pnpm vitest run src/i18n/marketingImages.test.js`
  Expected: FAIL because `marketingImages.js` does not exist.

- [ ] **Step 3: Implement the static registry**

  Use explicit static imports so Vite hashes the files, with each language selected by property access at render time. Keep the hero as one language-neutral import and store dedicated `altKey` values per poster.

- [ ] **Step 4: Run the focused test**

  Run: `pnpm vitest run src/i18n/marketingImages.test.js`
  Expected: PASS.

### Task 2: Poster Copy and Deterministic Rendering Pipeline

**Files:**
- Create: `scripts/marketing-posters/copy.js`
- Create: `scripts/marketing-posters/render.mjs`
- Create: `scripts/marketing-posters/README.md`
- Create: `src/assets/localized-marketing/<key>/<key>.<language>.png` for eight complex poster keys and eight languages.
- Create: `src/assets/localized-marketing/hero/hero.language-neutral.png`.

**Interfaces:**
- Consumes: the approved English posters, the site's existing translation vocabulary, and fixed language codes.
- Produces: stable raster paths imported by Task 1; `renderPoster(key, language, outputPath)` for repeatable regeneration.

- [ ] **Step 1: Inventory exact source copy and define translations**

  Record every headline, subheading, label, and feature caption for the eight complex posters in `copy.js`; draft semantically equivalent copy for the seven additional languages, preserving NISDON, OEM/ODM, numbers, standards, and claims.

- [ ] **Step 2: Create text-free poster masters**

  Remove only marketing copy from each source while preserving shoes, factory/map imagery, icons, lines, and branding geometry. Create one language-neutral hero by removing baked English copy from the default hero poster.

- [ ] **Step 3: Implement deterministic typography rendering**

  Render translated text onto each cleaned master with fixed per-poster regions, script-capable fonts, language-aware line wrapping, and RTL handling. Fail the script when text overflows a declared safe area or a translation is missing.

- [ ] **Step 4: Generate and optimize all variants**

  Generate 56 non-English/derived variants plus the eight English files and one neutral hero, preserving each source's pixel dimensions and optimizing without visible quality loss.

- [ ] **Step 5: Validate generated assets mechanically**

  Run the renderer in validation mode and assert: all expected files exist, dimensions match their English source, no output is zero bytes, and every language/key pair is present.

- [ ] **Step 6: Perform visual copy review**

  Create contact sheets by language and inspect text safety, font shaping, alignment, product preservation, and especially Arabic and Khmer joining/line breaks. Record draft wording for user review; do not label translations final before that review.

### Task 3: React Integration and Same-Render Language Switching

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`
- Modify: translation resources located through `src/i18n/index.js`

**Interfaces:**
- Consumes: `getMarketingImage(key, language)` and `getHeroPoster(language)` from Task 1.
- Produces: localized poster `src`, localized full-size `href`, and localized `alt` for all scoped homepage/capability placements.

- [ ] **Step 1: Add failing UI tests**

  Test English defaults, a switch to Chinese, a switch to Arabic, matching capability `href`/`src`, localized alt text, neutral hero fallback, CMS hero override priority, and unchanged product-detail/gallery URLs.

- [ ] **Step 2: Run the focused UI tests and verify failure**

  Run: `pnpm vitest run src/App.test.jsx`
  Expected: FAIL on localized poster assertions.

- [ ] **Step 3: Replace direct poster imports with registry resolution**

  Resolve the nine scoped visuals inside `HomePage` using its `language` prop; pass each capability poster key rather than a fixed imported URL, and assign the resolved URL to both `<img src>` and its wrapping `<a href>`.

- [ ] **Step 4: Add complete alt translations**

  Add dedicated poster alt keys to all eight locale resources and resolve them through the existing `t()` function. Keep alt wording descriptive rather than copying visible headline text.

- [ ] **Step 5: Preserve hero and loading behaviour**

  Use `hero.videoPoster || getHeroPoster(language)` so CMS data remains authoritative. Keep width/height/CSS layout hooks stable and do not preload all language variants.

- [ ] **Step 6: Run the focused tests**

  Run: `pnpm vitest run src/i18n/marketingImages.test.js src/App.test.jsx`
  Expected: PASS.

### Task 4: Full Verification and Production Build

**Files:**
- Modify if needed: implementation files from Tasks 1-3 only.

**Interfaces:**
- Consumes: completed registry, raster assets, and React integration.
- Produces: a build-ready site and verification record.

- [ ] **Step 1: Run the full automated suite**

  Run: `pnpm vitest run`
  Expected: all tests PASS.

- [ ] **Step 2: Run the production build**

  Run: `pnpm build`
  Expected: exit code 0; Vite emits hashed poster assets without missing-import warnings.

- [ ] **Step 3: Inspect build loading behaviour**

  Verify the initial HTML/JS does not insert eight poster `<img>` requests simultaneously and that changing language updates only scoped marketing poster URLs.

- [ ] **Step 4: Check all eight languages in the built site**

  Visit homepage/capability stories for each supported language; verify no broken images, overflow, layout jump, stale English marketing poster, or mismatched full-size link. Confirm product detail images remain untouched.

- [ ] **Step 5: Verify hero failure fallback**

  Simulate an unavailable homepage video and confirm the language-neutral hero poster remains visible; confirm a configured CMS poster still overrides it.

### Task 5: Production Deployment and Smoke Check

**Files:**
- No source changes expected unless smoke checks expose a defect.

**Interfaces:**
- Consumes: successful Task 4 build.
- Produces: deployed `nisdon.com` with eight-language marketing posters.

- [ ] **Step 1: Deploy the verified production bundle**

  Use the project's existing Vercel deployment workflow and preserve the current domain configuration.

- [ ] **Step 2: Smoke-test the live domain**

  Check English, Chinese, Arabic, and Khmer first, then the remaining languages. Confirm poster URL switching, matching large-image links, hero fallback, and unchanged product galleries.

- [ ] **Step 3: Report the translation review checkpoint**

  Provide the generated contact sheets and identify the seven drafted language sets as ready for user wording review; distinguish technical completion from final linguistic approval.
