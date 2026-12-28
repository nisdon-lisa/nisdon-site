# Home Capability Stories Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage selected-work cards with three horizontal, image-grounded B2B capability stories.

**Architecture:** Add six supplied poster assets to the existing Vite asset pipeline, model three paired stories inside `HomePage`, and render them as responsive editorial panels. Existing routes and catalogue behavior remain unchanged.

**Tech Stack:** React, Vite, CSS, Vitest, Testing Library.

**Spec:** `docs/superpowers/specs/2026-11-13-home-capability-stories-design.md`

## Global Constraints

- Only change the homepage capability section.
- Preserve the six original poster images without cropping their content.
- Do not add unsupported business or certification claims.
- Preserve mobile support at 980px and 650px breakpoints.

## Review Focus

- Duplicate input images must not create duplicate stories.
- Every supplied unique theme must appear once.
- Poster links must expose the full-resolution source.
- Long English headings must wrap without covering poster images.
- Mobile layout must avoid horizontal overflow.

---

### Task 1: Add capability story data and assets

**Files:**
- Create: `src/assets/capabilities/*.png`
- Modify: `src/App.jsx`
- Test: `src/App.test.jsx`

- [ ] Write a failing test for three grouped stories and their buyer-facing headings.
- [ ] Run `pnpm test -- --run src/App.test.jsx` and confirm the new test fails.
- [ ] Copy the six unique supplied posters and implement the three story groups.
- [ ] Run the focused test and confirm it passes.

### Task 2: Implement responsive editorial layout

**Files:**
- Modify: `src/styles.css`

- [ ] Implement alternating horizontal desktop panels and stacked responsive behavior.
- [ ] Run `pnpm test -- --run`.
- [ ] Run `pnpm run build`.
- [ ] Confirm `http://localhost:5176/` returns HTTP 200.
