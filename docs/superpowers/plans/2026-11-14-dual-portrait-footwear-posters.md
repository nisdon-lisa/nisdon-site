# Dual Portrait Footwear Posters Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace two repetitive homepage landscape infographics with one responsive module containing two differentiated portrait safety-footwear posters.

**Architecture:** Generate two separate project-bound raster assets, then render them through one semantic React section. CSS Grid provides a two-column desktop layout and a one-column mobile layout without cropping the image content.

**Tech Stack:** React, Vite, CSS Grid, Vitest/Testing Library, built-in image generation.

**Spec:** `docs/superpowers/specs/2026-11-14-dual-portrait-footwear-posters-design.md`

## Global Constraints

- Modify only the two existing global infographic placements and their related imports/styles/tests.
- Preserve the navy, white and orange NISDON visual system.
- Left poster: low-cut lightweight customizable safety shoe.
- Right poster: high-cut heavy industrial safety boot.
- Do not repeat world maps, global route lines, footwear silhouettes or feature copy across both posters.
- Desktop uses two columns; mobile uses one column; use `height: auto` so critical content is never cropped.

## Review Focus

- Asset failure: both image files must exist under `src/assets/` and resolve in the production build.
- Product differentiation: poster prompts and final inspection must verify visibly different shoe height, material, sole and scene.
- Text legibility: generated English headings and feature labels must remain readable at the rendered desktop size.
- Responsive layout: the module must be two columns above the existing mobile breakpoint and one column below it.
- Regression scope: existing navigation, product dropdown, product count and homepage sections must remain unchanged.

---

### Task 1: Generate and inspect differentiated portrait posters

**Files:**
- Create: `src/assets/lightweight-custom-safety-shoe-poster.png`
- Create: `src/assets/heavy-industrial-safety-boot-poster.png`

**Interfaces:**
- Consumes: approved content split and existing navy/orange brand direction.
- Produces: two portrait PNG assets consumed by `src/App.jsx`.

- [ ] **Step 1: Generate the lightweight poster**

Use the built-in image generator with exact headline `LIGHTWEIGHT SAFETY, BUILT YOUR WAY` and three concise features: `BREATHABLE`, `FLEXIBLE`, `OEM / ODM`. Use a low-cut athletic safety shoe in a modern logistics/light-industry setting. No map, globe, boot or repeated heavy-industry imagery.

- [ ] **Step 2: Generate the heavy-industry poster**

Use the built-in image generator with exact headline `PROTECTION FOR DEMANDING WORK` and four concise features: `IMPACT`, `PUNCTURE`, `SLIP`, `OIL`. Use a high-cut leather industrial boot with ankle support and a rugged sole in a machinery/heavy-industry setting. No map, globe, sneaker or repeated customization imagery.

- [ ] **Step 3: Inspect both outputs**

Verify portrait orientation, readable English, no watermark, no unrelated brand, full shoe visibility, and obvious differentiation in height, material, sole, angle and scene.

### Task 2: Pin the new module in the homepage test

**Files:**
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: the two asset filenames from Task 1.
- Produces: a regression test for both posters and removal of the old global-workplaces expectation.

- [ ] **Step 1: Write the failing test**

Assert that images with accessible names matching `lightweight customizable safety shoe` and `heavy industrial safety boot` use the two new filenames, and that the old `global-workplaces-safety-footwear.png` image is absent.

- [ ] **Step 2: Run the focused test and verify it fails**

Run the existing Vitest command for `src/App.test.jsx`; expect failure because `src/App.jsx` still renders the old landscape images.

### Task 3: Replace the two landscape sections with one responsive poster module

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: both portrait assets from Task 1 and assertions from Task 2.
- Produces: one `.dual-poster-showcase` section with two figure/image items.

- [ ] **Step 1: Update React imports and markup**

Remove the two old infographic imports and both old banner sections. Import the new assets and render them in one `section` using two `figure` elements with descriptive `img` alt text and lazy loading.

- [ ] **Step 2: Implement responsive CSS**

Create a two-column CSS Grid with balanced gap, navy surface, subtle orange borders and shadows. Set images to `display: block; width: 100%; height: auto; object-fit: contain`. At the existing mobile breakpoint, switch to one column and reduce spacing.

- [ ] **Step 3: Run the focused test and verify it passes**

Run the existing Vitest command for `src/App.test.jsx`; expect all assertions to pass.

### Task 4: Verify the finished homepage

**Files:**
- Verify: `src/App.jsx`
- Verify: `src/styles.css`
- Verify: `src/assets/lightweight-custom-safety-shoe-poster.png`
- Verify: `src/assets/heavy-industrial-safety-boot-poster.png`

**Interfaces:**
- Consumes: completed module from Task 3.
- Produces: tested production build and live local preview.

- [ ] **Step 1: Run the complete test suite**

Run the project test command; expect all test files and tests to pass.

- [ ] **Step 2: Run the production build**

Run the project build command; expect Vite to complete without errors and include both poster assets.

- [ ] **Step 3: Check local preview**

Confirm `http://localhost:5176/` returns HTTP 200 and visually verify desktop two-column and mobile one-column layouts without image cropping.

- [ ] **Step 4: Report deliverables**

Provide the preview URL, both saved asset paths, test/build results, and a concise summary of the two poster prompts.
