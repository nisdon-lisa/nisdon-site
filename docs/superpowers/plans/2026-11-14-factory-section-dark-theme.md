# Factory Section Dark Theme Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the homepage factory-strength section from a white surface to a professional navy, white/blue-grey and restrained orange palette that matches the rest of the site.

**Architecture:** Keep the existing React markup and content unchanged, add a stable theme hook to the section, and implement the visual treatment entirely in `src/styles.css`. A focused DOM test pins the theme hook before CSS changes, while full tests/build protect unrelated behavior.

**Tech Stack:** React, CSS, Vitest/Testing Library, Vite.

**Spec:** `docs/superpowers/specs/2026-11-14-factory-section-dark-theme-design.md`

## Global Constraints

- Change only the factory section theme; preserve its content, image, data, position and layout.
- Use approximately 70% deep navy, 20% white/blue-grey and 10% orange.
- Preserve desktop two-column and mobile one-column behavior.
- Do not modify the following global supply banner or dual portrait posters.

## Review Focus

- Text contrast must remain strong on the dark background.
- Orange must remain an accent rather than become the dominant surface.
- The factory photo must stay readable and retain its existing crop behavior.
- Data cards must retain three columns on desktop and one column on mobile.
- Existing homepage content and asset assertions must remain green.

---

### Task 1: Pin the dark factory theme hook

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `.factory-story--dark` hook consumed by Task 2 CSS.

- [ ] Add a failing assertion that the factory section has class `factory-story--dark`.
- [ ] Run the focused test and verify it fails before markup changes.
- [ ] Add only the class to the existing section and verify the focused test passes.

### Task 2: Apply the approved color system

**Files:**
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `.factory-story--dark` from Task 1.
- Produces: navy section background, high-contrast copy, framed factory media and blue-black proof cards.

- [ ] Scope all new visual declarations to `.factory-story--dark` and its descendants.
- [ ] Use a navy gradient surface, white heading, blue-grey body, orange action accent, cool photo treatment, restrained orange image border, and blue-black proof cards.
- [ ] Preserve existing grid and mobile layout declarations.

### Task 3: Verify the site

**Files:**
- Verify: `src/App.jsx`
- Verify: `src/styles.css`
- Verify: `src/App.test.jsx`

**Interfaces:**
- Consumes: completed factory theme.
- Produces: regression, production build and local preview evidence.

- [ ] Run the complete Vitest suite and require zero failures.
- [ ] Run the Vite production build and require exit code 0.
- [ ] Confirm `http://localhost:5176/` returns HTTP 200 and the global supply and dual poster modules remain referenced.
