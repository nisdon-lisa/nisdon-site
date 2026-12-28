# NISDON Home Page B2B Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a premium, responsive, English B2B Home page for NISDON without changing navigation behavior or any product/catalogue functionality.

**Architecture:** Retain the existing React/Vite shell, routing, content store and product components. Replace only Home-page markup and add scoped Home styles; reuse existing project assets and a replaceable video element with poster fallback.

**Tech Stack:** React, Vite, CSS, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-12-home-b2b-redesign-design.md`

## Global Constraints

- Modify only Home-page presentation and Home-specific styles.
- Preserve all navigation labels/routes and all product data, order, filters and detail behavior.
- Do not introduce unsupported business claims.
- No new runtime dependency.
- Desktop and mobile must both remain usable.

## Review Focus

- Missing or unsupported video must fall back to the Hero poster without hiding copy.
- Home CTA links must use existing application navigation.
- Product cards used as selected work must not mutate catalogue data or order.
- Long contact details must wrap on narrow mobile screens.
- Existing `/products`, `/about`, `/editor` and product-detail routes must keep passing their tests.

---

### Task 1: Home information architecture and regression contract

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: existing `HomePage({ content, navigate })`, content-store data and product-image resolver.
- Produces: Home sections with stable classes and accessible headings/links while preserving all other routes.

- [ ] Add failing tests for the Hero heading, factory section, selected-work heading, sourcing-capability heading and contact close.
- [ ] Run `pnpm test -- --run src/App.test.jsx` and confirm the new Home assertions fail while existing product/navigation tests remain meaningful.
- [ ] Implement the five Home sections and existing-route CTA handlers in `HomePage`.
- [ ] Run the focused test and confirm it passes.

### Task 2: Premium visual system and responsive behavior

**Files:**
- Modify: `src/styles.css`
- Test: `src/App.test.jsx`

**Interfaces:**
- Consumes: Home classes from Task 1 and existing CSS variables/assets.
- Produces: full-screen Hero, editorial factory layout, large selected-work cards, capability grid and full-screen contact close.

- [ ] Add assertions for the video element poster/fallback semantics and section landmark labels.
- [ ] Run the focused test and confirm these assertions fail.
- [ ] Add scoped Home styles for desktop, tablet and mobile without changing catalogue/product selectors.
- [ ] Run focused tests to green.

### Task 3: Verification and preview

**Files:**
- Verify: `src/App.jsx`, `src/styles.css`, existing routes

**Interfaces:**
- Consumes: completed Home page.
- Produces: tested production bundle and local preview URL.

- [ ] Run `pnpm test -- --run` and require zero failures.
- [ ] Run `pnpm run build` and require a successful Vite production build.
- [ ] Start the local preview, open Home in the browser panel and verify the Hero, five sections, navigation and mobile-safe layout.
