# Global Footwear Supply Partner Banner Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add one medium-height landscape infographic that presents NISDON as a professional global footwear sourcing, consolidation, quality-coordination and delivery partner.

**Architecture:** Generate one self-contained landscape PNG based on the approved map-led design, store it under `src/assets/`, and render it in a dedicated semantic homepage section between the factory story and the existing dual portrait posters. Preserve the current component structure and use intrinsic image sizing so the artwork is never cropped.

**Tech Stack:** React, Vite, CSS, Vitest/Testing Library, built-in image generation.

**Spec:** `docs/superpowers/specs/2026-11-14-global-footwear-supply-partner-banner-design.md`

## Global Constraints

- Do not modify or remove the two existing portrait posters.
- Use the exact approved headline, subtitle and four capability labels.
- The world map and supply routes are the primary visual; footwear appears only as small technical line art.
- No large photorealistic shoe and no repeated protection-function copy.
- Insert the module after `.factory-story` and before `.dual-poster-showcase`.
- Render the complete image with `width: 100%`, `height: auto` and no cropping.

## Review Focus

- Generated English must be correctly spelled and readable at content-column width.
- The banner must communicate global supply coordination rather than a single product advertisement.
- The small footwear blueprint must remain secondary to the map and routes.
- The new section must remain in the approved order on desktop and mobile.
- Existing portrait-poster assertions and all unrelated homepage behavior must continue to pass.

---

### Task 1: Generate and inspect the approved banner asset

**Files:**
- Create: `src/assets/global-footwear-supply-partner-banner.png`

**Interfaces:**
- Consumes: approved design spec and user-provided map/blueprint references.
- Produces: one landscape PNG imported by `src/App.jsx`.

- [ ] Generate a high-resolution landscape infographic using the exact approved English copy and visual hierarchy.
- [ ] Inspect text spelling, map-led composition, secondary shoe blueprint, absence of a large product shoe, and absence of unrelated brands or watermarks.

### Task 2: Add a failing homepage placement test

**Files:**
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `global-footwear-supply-partner-banner.png` from Task 1.
- Produces: regression coverage for image source and position between factory story and dual poster module.

- [ ] Add assertions for the new accessible image name, asset filename and DOM placement.
- [ ] Run `src/App.test.jsx` and verify it fails because the section is not yet rendered.

### Task 3: Render the independent responsive banner module

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: the banner asset and Task 2 assertions.
- Produces: `.global-supply-partner-banner` section in the approved position.

- [ ] Import the asset and add one semantic section after `.factory-story` and before `.dual-poster-showcase`.
- [ ] Add medium-height presentation styling with a subtle orange border and shadow; use intrinsic image ratio without cropping.
- [ ] Run the focused test and verify all assertions pass.

### Task 4: Verify the finished site

**Files:**
- Verify: `src/App.jsx`
- Verify: `src/styles.css`
- Verify: `src/assets/global-footwear-supply-partner-banner.png`

**Interfaces:**
- Consumes: completed responsive module.
- Produces: full regression, production build and local preview evidence.

- [ ] Run the complete Vitest suite and require zero failures.
- [ ] Run the Vite production build and require exit code 0 with the new asset included.
- [ ] Confirm `http://localhost:5176/` returns HTTP 200 and that old portrait posters remain referenced.
