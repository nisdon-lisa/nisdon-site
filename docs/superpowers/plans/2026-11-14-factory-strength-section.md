# Factory Strength Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the cropped side-by-side factory block with a full-width 16:9 panorama and a more detailed, verified company-strength introduction.

**Architecture:** Keep the existing homepage section and imported factory asset, but restructure its markup into a panorama, a two-column information band, and a translated three-item proof row. CSS will preserve the source image with `height: auto` and stack content cleanly at tablet and mobile widths.

**Tech Stack:** React 19, Vite, CSS, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-14-factory-strength-section-design.md`

## Global Constraints

- Preserve the supplied 1672 × 941 factory image without cropping or altering its content.
- Do not invent factory size, output, employee count, certifications, customer names, or other unverified claims.
- Preserve all eight languages, Arabic RTL behavior, existing navigation, and responsive behavior.
- Reuse the current component and stylesheet structure; add no dependency.
- This workspace has no Git repository, so commit steps are not applicable.

## Review Focus

- The factory image must render at its intrinsic 16:9 ratio and must not use `object-fit: cover` or a forced height.
- Expanded copy must remain readable in long-text locales and must not overlap the image or location badge.
- Every new English translation key must exist in all eight locale dictionaries.
- Arabic content must preserve RTL layout while the location label remains visually stable.
- Mobile layout must keep the full image visible and stack the introduction and proof items without horizontal overflow.

---

### Task 1: Pin the full-panorama company-strength contract

**Files:**
- Modify: `src/App.test.jsx`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: current `.factory-story` homepage section
- Produces: test contract for `.factory-panorama`, `.factory-details`, two copy paragraphs, and three translated proof items

- [ ] **Step 1: Write the failing homepage test**

Add a test named `shows the complete factory panorama with expanded company strengths` that asserts the factory section contains a `.factory-panorama` image, `.factory-details`, two `.factory-description` paragraphs, three `.factory-proof` items, and the verified English phrases `international importers, distributors, industrial buyers and OEM brands` and `shipment preparation`.

- [ ] **Step 2: Run the focused test and verify it fails**

Run: `node node_modules/vitest/vitest.mjs run src/App.test.jsx -t "shows the complete factory panorama" --reporter=verbose --maxWorkers=1`

Expected: FAIL because the new structure and second paragraph do not yet exist.

---

### Task 2: Implement the panorama, expanded copy, and localization

**Files:**
- Modify: `src/App.jsx:186`
- Modify: `src/i18n/translations.js`
- Modify: `src/styles.css:72-95, 307-308, 353-357`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: `factoryImage`, `t(key)`, existing `/about` navigation action
- Produces: `.factory-panorama`, `.factory-details`, `.factory-description`, and localized `home.factoryCopy2` plus `home.factoryProof1`, `home.factoryProof2`, `home.factoryProof3`

- [ ] **Step 1: Restructure the factory section markup**

Make the panorama the first full-width child, move the heading/CTA and two translated paragraphs into `.factory-details`, and render the three proof items from translation keys rather than hard-coded English labels.

- [ ] **Step 2: Add verified company copy in all eight locales**

Use two paragraphs. The English meaning must cover: NISDON is based in Gaomi, Shandong and serves international importers, distributors, industrial buyers, and OEM brands; support runs from catalogue selection and requirement review through sample approval, production and quality coordination, packaging, and shipment preparation. Add equivalent professional translations for Chinese, Arabic, Vietnamese, German, Polish, Khmer, and Italian.

- [ ] **Step 3: Implement the full-panorama layout**

Set the image to `display: block; width: 100%; height: auto; aspect-ratio: 1672 / 941; object-fit: contain`. Remove forced `.factory-media` minimum heights. Place the dark two-column details band below the image, retain the orange location badge, and retain the navy/orange brand treatment.

- [ ] **Step 4: Implement responsive and RTL behavior**

At tablet widths, stack the details columns. At mobile widths, reduce padding, keep the image uncropped, stack the three proof items, and prevent the location badge from covering key image content. Ensure RTL details align correctly without mirroring the location text.

- [ ] **Step 5: Run the focused test**

Run: `node node_modules/vitest/vitest.mjs run src/App.test.jsx -t "shows the complete factory panorama" --reporter=verbose --maxWorkers=1`

Expected: PASS.

- [ ] **Step 6: Run localization coverage tests**

Run: `node node_modules/vitest/vitest.mjs run src/i18n/i18n.test.js --reporter=verbose --maxWorkers=1`

Expected: PASS with every English key present in all eight locales.

---

### Task 3: Full regression and production verification

**Files:**
- Verify: `src/App.jsx`
- Verify: `src/styles.css`
- Verify: `src/i18n/translations.js`

**Interfaces:**
- Consumes: completed factory-strength section
- Produces: verified production build and working local preview

- [ ] **Step 1: Run the full test suite**

Run: `node node_modules/vitest/vitest.mjs run --reporter=dot --maxWorkers=1`

Expected: all test files and tests pass.

- [ ] **Step 2: Build the production site**

Run: `node node_modules/vite/bin/vite.js build`

Expected: Vite exits successfully and writes `dist/`.

- [ ] **Step 3: Verify the local preview response**

Request `http://localhost:5176/` and expect HTTP 200.

- [ ] **Step 4: Inspect implementation against the design**

Confirm the full factory, loading area, and logistics vehicles remain visible; copy is substantially more detailed; no unsupported numerical claims were introduced; and the section remains coherent with the following global-supply module.
