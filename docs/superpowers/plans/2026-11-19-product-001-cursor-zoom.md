# Product 001 Cursor Zoom Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add cursor-position local magnification to Product 001 gallery images 2–6 while keeping image 1 and touch interactions unchanged.

**Architecture:** `ProductDetail` determines zoom eligibility from the selected gallery index and writes cursor-relative `--zoom-x` and `--zoom-y` CSS custom properties onto the main image frame. CSS clips the scaled image inside the existing frame and activates the transform only inside a fine-pointer hover media query.

**Tech Stack:** React, CSS custom properties and media queries, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-19-product-001-cursor-zoom-design.md`

## Global Constraints

- Apply zoom only to the five added scene/detail images, never the original clean image.
- Use approximately 1.8× scale and cursor-following transform origin.
- Reset to 50% / 50% when the pointer leaves.
- Disable the visual zoom on touch/coarse-pointer devices.
- Preserve thumbnails, keyboard navigation, copy, specifications, sizes, and enquiry behavior.
- Add no dependencies, modal, fullscreen view, or formal deployment.

## Review Focus

- Image 1 must never receive the zoomable class or cursor-origin updates.
- Images 2–6 must all use the same zoom behavior after thumbnail selection.
- Pointer coordinates at frame edges must remain clamped between 0% and 100%.
- Pointer exit must restore a centered origin rather than retaining the last inspected area.
- The CSS transform must be guarded by both hover support and a fine pointer so touch scrolling remains unaffected.

---

### Task 1: Cursor-following local zoom

**Files:**
- Modify: `src/components/ProductDetail.jsx`
- Modify: `src/components/ProductDetail.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: existing `selectedImageIndex` and `.product-detail-image` main-image frame.
- Produces: `is-zoomable` eligibility class, clamped `--zoom-x` / `--zoom-y` values, centered leave reset, and hover-only 1.8× CSS transform.

- [ ] **Step 1: Write failing interaction tests**

Assert that image 1 is not zoomable; selecting a scene image adds `is-zoomable`; a pointer move at 75% / 25% writes those CSS variables; out-of-frame coordinates clamp to 0% / 100%; pointer leave resets both variables to `50%`.

- [ ] **Step 2: Run the focused test to verify RED**

Run: `pnpm exec vitest run src/components/ProductDetail.test.jsx`

Expected: FAIL because the main image has no zoom eligibility or pointer-origin behavior.

- [ ] **Step 3: Implement pointer-origin behavior in `ProductDetail`**

Add local event handlers that run only when `selectedImageIndex > 0`, calculate clamped percentages from `getBoundingClientRect()`, and reset the frame variables on pointer exit and thumbnail change.

- [ ] **Step 4: Add guarded CSS magnification**

Set `overflow: hidden` on zoomable frames and, inside `@media (hover: hover) and (pointer: fine)`, apply `cursor: zoom-in`, pointer-relative `transform-origin`, and `transform: scale(1.8)` while hovered. Keep non-hover and touch views at `scale(1)`.

- [ ] **Step 5: Verify GREEN and the full application**

Run: `pnpm exec vitest run src/components/ProductDetail.test.jsx`

Expected: all ProductDetail tests PASS.

Run: `pnpm test -- --run`

Expected: all tests PASS.

Run: `pnpm run build`

Expected: Vite build exits with code 0.

- [ ] **Step 6: Review the local Product 001 page**

Open `http://127.0.0.1:5176/products/001`, verify image 1 remains static and images 2–6 magnify around the cursor without moving the page layout. Keep the formal site unchanged.

