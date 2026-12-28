# Product 001 Image Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an accessible, responsive six-image gallery to Product 001 while preserving the current product-detail content and layout.

**Architecture:** Product 001 stores five additional gallery asset descriptors in the catalogue data. `App.jsx` resolves those filenames through the existing Vite product-image glob and passes normalized `{ src, alt }` items to `ProductDetail`, which owns the selected-image state and thumbnail interaction. Existing products continue using the single `imageUrl` fallback.

**Tech Stack:** React, Vite asset globbing, CSS, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-19-product-001-gallery-design.md`

## Global Constraints

- Keep the existing clean Product 001 image as the default main image.
- Add only the five supplied Product 001 images; do not affect other products.
- Use `object-fit: contain` so important image content is not cropped.
- Do not add zoom, fullscreen lightbox, autoplay, or new dependencies.
- Preserve existing product copy, specifications, sizes, and enquiry behavior.
- Do not deploy to the formal website before user review.

## Review Focus

- A product without `gallery` data must still render its existing single image.
- A missing gallery asset must be filtered out instead of producing a broken thumbnail.
- Selecting a thumbnail must update both the main image source and meaningful alternative text.
- The selected thumbnail must expose an accessible current state and visible orange outline.
- The six thumbnails must remain usable on narrow screens without expanding the page width.

---

### Task 1: Gallery data and asset resolution

**Files:**
- Create: `src/assets/catalogue/products/001-gallery-water-splash.png`
- Create: `src/assets/catalogue/products/001-gallery-on-foot.png`
- Create: `src/assets/catalogue/products/001-gallery-protection.png`
- Create: `src/assets/catalogue/products/001-gallery-outsole.png`
- Create: `src/assets/catalogue/products/001-gallery-outdoor.png`
- Modify: `src/data/catalogue.json`
- Modify: `src/App.jsx`
- Test: `src/data/catalogue.test.js`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: existing `productImages` Vite glob and `productImage(product)` resolver in `src/App.jsx`.
- Produces: `productGalleryImages(product) -> Array<{ src: string, alt: string }>` and Product 001 `gallery: Array<{ image: string, alt: string }>` data.

- [ ] **Step 1: Write failing catalogue and application tests**

Assert that Product 001 declares exactly five gallery items, each referenced asset exists, the normalized gallery contains the clean product image first, and invalid/missing gallery assets are omitted.

- [ ] **Step 2: Run tests to verify they fail**

Run: `pnpm exec vitest run src/data/catalogue.test.js src/App.test.jsx`

Expected: FAIL because Product 001 has no `gallery` metadata and `App.jsx` does not pass a normalized gallery.

- [ ] **Step 3: Add the five supplied assets and Product 001 gallery metadata**

Copy the supplied source images in order and add concise English alt text: water-splash presentation, on-foot view, protective construction presentation, outsole/traction view, and outdoor-use view.

- [ ] **Step 4: Implement `productGalleryImages(product)` and pass `galleryImages` to `ProductDetail`**

Resolve gallery filenames through the existing Vite glob, prepend the existing clean image, and filter unresolved entries.

- [ ] **Step 5: Run focused tests**

Run: `pnpm exec vitest run src/data/catalogue.test.js src/App.test.jsx`

Expected: PASS.

### Task 2: Accessible thumbnail interaction and responsive layout

**Files:**
- Modify: `src/components/ProductDetail.jsx`
- Modify: `src/components/ProductDetail.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `galleryImages: Array<{ src: string, alt: string }>` from Task 1 and existing `imageUrl` fallback.
- Produces: main-image selection controlled by thumbnail buttons, `aria-current` state, and responsive thumbnail row.

- [ ] **Step 1: Write failing component tests**

Render three gallery items and assert: the first image is initially shown; selecting another thumbnail changes the main `src` and `alt`; only the selected thumbnail has `aria-current="true"`; a product without gallery data still uses `imageUrl`.

- [ ] **Step 2: Run the component test to verify it fails**

Run: `pnpm exec vitest run src/components/ProductDetail.test.jsx`

Expected: FAIL because `ProductDetail` has no thumbnail controls or selection state.

- [ ] **Step 3: Implement the gallery in `ProductDetail`**

Use React state for the selected index, reset the index when the product changes, render the selected main image with meaningful alt text, and render thumbnail buttons only when more than one image exists.

- [ ] **Step 4: Add gallery styles**

Keep the main image contained, use six compact columns on desktop, add an orange active outline, and switch to a horizontally scrollable single thumbnail row on narrow screens.

- [ ] **Step 5: Run component and full verification**

Run: `pnpm exec vitest run src/components/ProductDetail.test.jsx`

Expected: PASS.

Run: `pnpm test -- --run`

Expected: all tests PASS.

Run: `pnpm run build`

Expected: Vite build exits with code 0.

- [ ] **Step 6: Create a local Product 001 screenshot for user review**

Open `http://127.0.0.1:5176/products/001` at desktop width, verify all six thumbnails and uncropped main-image switching, and keep the formal deployment unchanged.

