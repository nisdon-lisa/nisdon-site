# Product Gallery Image Localization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every editorial caption in product-detail gallery artwork switch completely with the website's eight-language selector.

**Architecture:** Keep original product rasters unchanged and attach deterministic, percentage-positioned mask/text regions from a validated localization registry. A reusable React artwork component renders the same localized composition in the primary image, zoom lens, and thumbnails.

**Tech Stack:** React, Vite asset URLs, CSS responsive overlays, Vitest, Testing Library, Node inventory scripts

**Spec:** `docs/superpowers/specs/2026-12-03-product-gallery-image-localization-design.md`

## Global Constraints

- Supported languages are exactly `en`, `zh`, `ar`, `vi`, `de`, `pl`, `km`, and `it`.
- Translate editorial image copy only; preserve physical brand, model, certification, packaging, and incidental scene text.
- Original raster assets must not be regenerated or modified.
- Pure photos must not receive unnecessary overlays.
- A localized region may never fall back to another visible language.
- Arabic artwork uses RTL; physical tokens and model numbers remain LTR.
- The workspace has no Git repository; replace commit steps with progress-ledger checkpoints in `.superpowers/sdd/2026-12-03-product-gallery-image-localization/progress.md`.

## Review Focus

- Source artwork may be Chinese or English: tests must prove English also overlays Chinese sources instead of treating English as passthrough.
- Long German, Polish, Khmer, and Vietnamese strings: component tests must prove region classes constrain wrapping without overflow markers.
- Broken images: tests must prove fallback replacement also hides localization layers.
- Gallery changes and product navigation: tests must prove selection resets and no old product/language overlay remains.
- Zoom and thumbnails: tests must prove all representations receive the same language and direction.

---

### Task 1: Exhaustive Gallery Inventory

**Files:**
- Create: `scripts/product-gallery-localization/inventory.mjs`
- Create: `src/data/productGalleryInventory.js`
- Create: `src/data/productGalleryInventory.test.js`
- Create: `.superpowers/sdd/2026-12-03-product-gallery-image-localization/progress.md`

**Interfaces:**
- Consumes: catalogue records from `src/data/catalogue.js` and enhancements from `src/data/catalogueEnhancements.js`.
- Produces: `PRODUCT_GALLERY_INVENTORY: Record<string, 'photo' | 'localized' | 'physical-text-only'>` and `collectReferencedGalleryFiles(): string[]`.

- [ ] **Step 1: Write the failing inventory coverage test**

Assert that every gallery filename referenced by the catalogue has exactly one valid classification, there are no stale inventory keys, and at least one asset exists in each classification used by the project.

- [ ] **Step 2: Run the focused test and verify failure**

Run: `npm test -- --run src/data/productGalleryInventory.test.js`
Expected: FAIL because the inventory module does not exist.

- [ ] **Step 3: Implement the inventory script and checked-in classification map**

The script prints missing, stale, and duplicate entries and exits non-zero on mismatch. Visually review contact sheets and full-size ambiguous assets before assigning each entry.

- [ ] **Step 4: Run inventory verification**

Run: `node scripts/product-gallery-localization/inventory.mjs`
Expected: exit 0 and report every referenced gallery asset classified.

- [ ] **Step 5: Run the focused test and record the checkpoint**

Run: `npm test -- --run src/data/productGalleryInventory.test.js`
Expected: PASS. Record counts by classification in the progress ledger.

### Task 2: Localized Copy and Region Registry

**Files:**
- Create: `src/i18n/productGalleryArtwork.js`
- Create: `src/i18n/productGalleryArtwork.test.js`
- Create: `src/i18n/productGalleryCopy.js`

**Interfaces:**
- Consumes: `PRODUCT_GALLERY_INVENTORY` and `SUPPORTED_LANGUAGES`.
- Produces: `getProductGalleryArtwork(filename: string, language: string): { direction: 'ltr' | 'rtl', regions: ArtworkRegion[] } | null`, where each `ArtworkRegion` contains percentage `x`, `y`, `width`, `height`, `tone`, `align`, `size`, and resolved `text` lines.

- [ ] **Step 1: Write failing resolver and completeness tests**

Test all eight languages for every `localized` asset, Chinese-source-to-English resolution, unsupported-language normalization, photo passthrough, legal percentage bounds, and neutral-mask behavior for an injected missing string.

- [ ] **Step 2: Run the focused test and verify failure**

Run: `npm test -- --run src/i18n/productGalleryArtwork.test.js`
Expected: FAIL because the registry and resolver do not exist.

- [ ] **Step 3: Implement copy and region schemas**

Store translations by semantic region, not by JSX. Use concise product-safe wording, retain technical values such as `6KV`, `10KV`, `6000V`, `PU`, and `OEM/ODM`, and mark those spans LTR when embedded in Arabic.

- [ ] **Step 4: Populate regions for every `localized` inventory entry**

Inspect each asset at full resolution; position opaque or near-opaque masks so the source editorial language is completely hidden without covering the product or test demonstration.

- [ ] **Step 5: Run completeness tests and record the checkpoint**

Run: `npm test -- --run src/i18n/productGalleryArtwork.test.js src/data/productGalleryInventory.test.js`
Expected: PASS for all assets and languages. Record localized asset and region totals.

### Task 3: Reusable Localized Artwork Renderer

**Files:**
- Create: `src/components/LocalizedGalleryArtwork.jsx`
- Create: `src/components/LocalizedGalleryArtwork.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: an image object `{ src, alt, artwork }` from the gallery resolver.
- Produces: `LocalizedGalleryArtwork({ image, className, decorative, onLoadError, compact }): JSX.Element` with `.localized-gallery-region` layers.

- [ ] **Step 1: Write failing renderer tests**

Assert eight-language text rendering, Arabic `dir="rtl"`, LTR technical tokens, compact thumbnail mode, constrained long-copy classes, `pointer-events: none`, and overlay suppression after source-image failure.

- [ ] **Step 2: Run the focused test and verify failure**

Run: `npm test -- --run src/components/LocalizedGalleryArtwork.test.jsx`
Expected: FAIL because the component does not exist.

- [ ] **Step 3: Implement the component**

Render the original `img` and absolute percentage-positioned overlay regions in one intrinsic-size wrapper; expose the existing image error callback and set an internal failed state before invoking it.

- [ ] **Step 4: Add responsive visual rules**

Add tone variables, line clamping, language-specific font sizing, thumbnail simplification, Arabic alignment, and zoom-safe scaling without changing the gallery frame dimensions.

- [ ] **Step 5: Run renderer tests and record the checkpoint**

Run: `npm test -- --run src/components/LocalizedGalleryArtwork.test.jsx`
Expected: PASS.

### Task 4: Product Gallery Integration

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`
- Modify: `src/components/ProductDetail.jsx`
- Modify: `src/components/ProductDetail.test.jsx`

**Interfaces:**
- Consumes: `getProductGalleryArtwork(filename, language)` and `LocalizedGalleryArtwork`.
- Produces: `productGalleryImages(product, language)` returning image objects with `filename` and optional `artwork`; `ProductDetail` renders those objects consistently.

- [ ] **Step 1: Write failing integration tests**

Assert the resolver receives the active language, changing language updates visible artwork without navigation, selection resets on product change, and unsupported language uses English artwork.

- [ ] **Step 2: Add failing ProductDetail representation tests**

Assert primary view, zoom lens, and thumbnails contain the same resolved language/direction; pure photos have no regions; broken sources use the catalogue fallback without stale overlays.

- [ ] **Step 3: Run focused tests and verify failure**

Run: `npm test -- --run src/App.test.jsx src/components/ProductDetail.test.jsx`
Expected: FAIL because gallery items are not language-aware and still render bare `img` elements.

- [ ] **Step 4: Thread language through gallery resolution**

Change the exported signature to `productGalleryImages(product, language)` and pass active `language` from `App` to both the resolver and `ProductDetail` where required for reset behavior.

- [ ] **Step 5: Replace bare gallery images with the reusable renderer**

Use it for the primary image, lens, and thumbnail while preserving existing insulation, impact, antistatic, cursor-zoom, lazy-loading, alt text, and fallback behavior.

- [ ] **Step 6: Run integration tests and record the checkpoint**

Run: `npm test -- --run src/App.test.jsx src/components/ProductDetail.test.jsx src/components/LocalizedGalleryArtwork.test.jsx`
Expected: PASS.

### Task 5: Full Verification and Production Release

**Files:**
- Create: `scripts/product-gallery-localization/audit.mjs`
- Modify: `package.json`
- Modify: `.superpowers/sdd/2026-12-03-product-gallery-image-localization/progress.md`

**Interfaces:**
- Consumes: checked-in inventory, localization registry, built Vite output.
- Produces: `npm run audit:product-gallery-localization` with a non-zero exit code for missing classifications, languages, invalid regions, or stale keys.

- [ ] **Step 1: Write the audit command around the existing validators**

Add `audit:product-gallery-localization` to `package.json`; print totals by product, asset classification, language, and region.

- [ ] **Step 2: Run the complete automated suite**

Run: `npm test -- --run`
Expected: all existing and new tests PASS.

- [ ] **Step 3: Run inventory audit and production build**

Run: `npm run audit:product-gallery-localization`
Expected: exit 0 with all referenced assets and eight languages covered.

Run: `npm run build`
Expected: Vite production build succeeds without unresolved assets.

- [ ] **Step 4: Perform the visual matrix audit**

At desktop and mobile widths, visit every product with a gallery in all eight languages. Confirm no mixed editorial languages, no covered shoe/test detail, no clipping, correct Arabic direction, and synchronized primary/zoom/thumbnail artwork. Record exceptions and fixes in the progress ledger.

- [ ] **Step 5: Deploy and verify production**

Deploy through the project's existing Vercel workflow, then verify on `https://nisdon.com` that language changes update product gallery artwork without reload and that pure photos remain unchanged.

- [ ] **Step 6: Record final evidence**

Add test, audit, build, deployment URL, and representative eight-language screenshot evidence to the progress ledger.
