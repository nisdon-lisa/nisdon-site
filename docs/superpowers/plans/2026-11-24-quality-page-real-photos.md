# Quality Page Real Photos Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the placeholder quality cards with an accessible three-card real-photo experience using only verified factory images.

**Architecture:** Add a focused `QualityPage` component instead of adding quality-only behavior to the generic information page. The component owns its card expansion state and image metadata, while existing routing and translation utilities supply navigation and localized copy. Existing global CSS provides the desktop three-column and mobile single-column presentation.

**Tech Stack:** React, Vite, Vitest, Testing Library, CSS

**Spec:** `docs/superpowers/specs/2026-11-24-quality-page-real-photos-design.md`

## Global Constraints

- Use real supplied photos only; do not generate imagery or invent quality claims.
- Preserve the existing `/quality` route, heading, contact action, and three-card information architecture.
- Desktop uses three columns; mobile uses one column without overflow.
- Expansion must work with mouse, keyboard, and touch and expose state with `aria-expanded`.
- At minimum, English and Chinese copy must be complete; other supported locales may use the existing English fallback.
- Images need accurate alt text and `loading="lazy"`.

## Review Focus

- Multiple cards opened at once: each card keeps independent expanded state; covered by `QualityPage.test.jsx`.
- Keyboard activation: native buttons toggle cards and expose `aria-expanded`; covered by `QualityPage.test.jsx`.
- Missing auxiliary image: cards with one photo render without a broken secondary slot; covered by `QualityPage.test.jsx`.
- Non-English locale: Chinese card titles, descriptions, and control labels render through `t`; covered by `App.test.jsx`.
- Narrow viewport: cards stack and images remain cropped inside their containers; covered by CSS assertions plus production build verification.

---

### Task 1: Quality card component and verified image assets

**Files:**
- Create: `src/components/QualityPage.jsx`
- Create: `src/components/QualityPage.test.jsx`
- Create: `src/assets/quality-control/configuration-review-sample.jpg`
- Existing: `src/assets/quality-control/production-inline-every-pair-inspection-main.jpg`
- Existing: `src/assets/quality-control/production-inline-every-pair-inspection-support.jpg`
- Create: `src/assets/quality-control/pre-shipment-packed-cartons.jpg`

**Interfaces:**
- Consumes: `navigate(path: string): void` and `t(key: string): string`.
- Produces: `QualityPage({ navigate, t })` React component.

- [ ] **Step 1: Write failing component tests**

Add tests named `renders_three_verified_quality_cards`, `toggles_each_card_independently`, `uses_native_accessible_buttons`, and `omits_secondary_media_when_a_card_has_none`. Assert three main images, exact translated card headings, `loading="lazy"`, accurate alt text, initial `aria-expanded="false"`, and independent expansion.

- [ ] **Step 2: Run the focused test and verify failure**

Run: `pnpm test -- --run src/components/QualityPage.test.jsx`

Expected: FAIL because `QualityPage.jsx` does not exist.

- [ ] **Step 3: Copy the two approved source photos without modifying originals**

Copy `网站资料图/7a082171746166c0c08b58e04a8b3897.jpg` to `configuration-review-sample.jpg` and `网站资料图/d65695235128ca539fb82a594e7be9be.jpg` to `pre-shipment-packed-cartons.jpg`.

- [ ] **Step 4: Implement `QualityPage({ navigate, t })`**

Define three card records with stable IDs `configuration`, `production`, and `pre-shipment`. Render a native button per card, main image, heading, body copy, and conditional expanded region. Only `production` receives the approved auxiliary image. Track an independent `Set<string>` or object map of expanded IDs.

- [ ] **Step 5: Run the focused test and verify pass**

Run: `pnpm test -- --run src/components/QualityPage.test.jsx`

Expected: all QualityPage tests PASS.

### Task 2: Localized copy and route integration

**Files:**
- Modify: `src/i18n/translations.js`
- Modify: `src/App.jsx:275-283,334-340`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `QualityPage({ navigate, t })` from Task 1 and existing `createTranslator(language)` behavior.
- Produces: `/quality` routed to `QualityPage`; translation keys `quality.card.*` and `quality.toggle.*`.

- [ ] **Step 1: Write failing integration tests**

Add tests `quality_route_uses_real_photo_page` and `quality_cards_render_complete_chinese_copy`. Navigate to `/quality`, assert the specialized component and real-photo alt text, switch to Chinese using the established language-selector helper, and assert Chinese card headings and control labels.

- [ ] **Step 2: Run integration tests and verify failure**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: FAIL because `/quality` still renders the generic information page and card translation keys are absent.

- [ ] **Step 3: Add exact English and Chinese translation keys**

Add keys for all three titles, descriptions, expanded notes, image alt text, and expand/collapse labels. English wording must stay cautious; production copy may state that finished pairs receive line-side appearance checking and trimming. Chinese wording must make the same claim without adding standards, frequencies, certifications, or third-party claims.

- [ ] **Step 4: Route `/quality` to `QualityPage`**

Import `QualityPage`, remove the `/quality` entry from `informationPages`, and add an explicit route branch before the generic information-page branch.

- [ ] **Step 5: Run focused integration tests and verify pass**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: all App integration tests PASS.

### Task 3: Responsive presentation and full verification

**Files:**
- Modify: `src/styles.css:256-262,420-470`
- Modify: `src/components/QualityPage.test.jsx`

**Interfaces:**
- Consumes: stable class names from `QualityPage.jsx` such as `quality-grid`, `quality-card`, `quality-card-toggle`, `quality-card-media`, and `quality-card-details`.
- Produces: responsive three-column/one-column quality layout with visible focus and stable image cropping.

- [ ] **Step 1: Add structural style-contract assertions**

Assert the component exposes the agreed class names and that expanded details are connected to their buttons with `aria-controls` and matching IDs.

- [ ] **Step 2: Run the focused test and verify failure if contracts are missing**

Run: `pnpm test -- --run src/components/QualityPage.test.jsx`

Expected: FAIL for any missing class or ARIA connection.

- [ ] **Step 3: Implement responsive CSS**

Use a three-column grid above the existing mobile breakpoint and one column below it. Give main media a consistent aspect ratio with `object-fit: cover`, preserve the orange plus/minus control, add `:focus-visible`, and keep expanded auxiliary media inside the card boundary without horizontal overflow.

- [ ] **Step 4: Run the complete test suite**

Run: `pnpm test -- --run`

Expected: all tests PASS.

- [ ] **Step 5: Build the production bundle**

Run: `pnpm build`

Expected: Vite build exits 0 with no unresolved asset or import errors.

- [ ] **Step 6: Visually inspect `/quality` at desktop and mobile widths**

Confirm natural crops, readable copy, independent expand/collapse behavior, no overflow, no broken images, and no unsupported quality claims.

