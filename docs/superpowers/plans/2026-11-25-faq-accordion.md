# FAQ Accordion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the three static FAQ cards with an accessible ten-question buyer-support accordion and a contact call to action.

**Architecture:** Keep the shared `InformationPage` for Forum and News unchanged, but route `/faq` to a focused `FaqPage` component. Store the approved English FAQ content next to that component, render native buttons with `aria-expanded` and controlled answer regions, and reuse the existing `navigate('/contact')` flow.

**Tech Stack:** React 19, CSS, Vitest, Testing Library, Vite.

**Spec:** `docs/superpowers/specs/2026-11-25-faq-page-design.md`

## Global Constraints

- Use the approved ten English question-and-answer pairs verbatim.
- Desktop layout uses two columns; mobile layout uses one column.
- Preserve the existing dark-blue, orange, and light-gray visual system.
- Do not add a CMS or change Forum, News, or unrelated pages.
- The contact action must navigate to `/contact`.

## Review Focus

- Keyboard users can focus and toggle every question through a native button.
- Each button reports the correct `aria-expanded` value before and after activation.
- Each answer is associated with its question and hidden when collapsed.
- Long question and answer copy wraps without overflowing at mobile width.
- Navigating away from and back to FAQ restores a valid collapsed initial state.

---

### Task 1: Accessible FAQ page component

**Files:**
- Create: `src/components/FaqPage.jsx`
- Create: `src/components/FaqPage.test.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `navigate(path: string)` and the existing `t(key: string)` translator callback.
- Produces: `FaqPage({ navigate, t })`, rendered only for `/faq`.

- [ ] **Step 1: Write failing component tests**

Assert that the page renders the buyer-support heading, all ten approved questions, collapsed answer regions, native toggle buttons, correct `aria-expanded` transitions, only the activated answer opening, and the contact button calling `navigate('/contact')`.

- [ ] **Step 2: Run the focused test and verify failure**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx`
Expected: FAIL because `FaqPage` does not exist.

- [ ] **Step 3: Implement `FaqPage({ navigate, t })`**

Create the approved question data and a React state set keyed by item ID. Each question uses a native `button`, `aria-expanded`, `aria-controls`, and an answer region with a matching ID. Render the confirmed hero copy and bottom `STILL HAVE QUESTIONS?` contact module.

- [ ] **Step 4: Route `/faq` to the focused component**

Import `FaqPage` in `src/App.jsx`, remove the `/faq` entry from `informationPages`, and add a dedicated `/faq` route before the generic information-page branch.

- [ ] **Step 5: Run focused tests**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx src/App.test.jsx`
Expected: PASS.

### Task 2: Responsive FAQ presentation

**Files:**
- Modify: `src/styles.css`
- Modify: `src/components/FaqPage.test.jsx`

**Interfaces:**
- Consumes: the class names and accessible state emitted by `FaqPage`.
- Produces: a responsive two-column/one-column accordion presentation with visible focus and open states.

- [ ] **Step 1: Extend the component test with structural style hooks**

Assert stable page, grid, item, toggle, answer, open-state, and contact-module class names so the required layout cannot silently lose its styling contract.

- [ ] **Step 2: Run the focused test and verify the new assertions fail**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx`
Expected: FAIL until all required style hooks exist.

- [ ] **Step 3: Add FAQ styles**

Add a two-column grid, bordered cards, orange plus/minus state, answer reveal styling, `:focus-visible` treatment, long-copy wrapping, and a dark contact module. In the existing mobile media query, switch the grid to one column and reduce hero/card spacing without lowering normal text below 16px.

- [ ] **Step 4: Run focused tests**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx`
Expected: PASS.

### Task 3: Full regression and production build

**Files:**
- Modify only if a regression exposes an FAQ-specific defect.

**Interfaces:**
- Consumes: the completed FAQ component and styles.
- Produces: a tested production bundle ready for the existing preview workflow.

- [ ] **Step 1: Run the full test suite**

Run: `pnpm test -- --run`
Expected: all tests PASS.

- [ ] **Step 2: Build the site**

Run: `pnpm build`
Expected: Vite exits successfully and writes `dist/`.

- [ ] **Step 3: Verify the production output contains the FAQ copy**

Run: `rg -n "STILL HAVE QUESTIONS|CAN SAFETY FOOTWEAR BE CUSTOMIZED" dist`
Expected: both approved strings appear in the built assets.

- [ ] **Step 4: Refresh the existing local preview and open `/faq`**

Confirm that the preview serves the rebuilt page, all ten questions toggle independently, the layout is two columns on desktop and one column on mobile, and the contact button reaches `/contact`.

## Self-review

- Spec coverage: all hero, FAQ, interaction, contact, visual, responsive, accessibility, test, and build requirements map to Tasks 1–3.
- Type consistency: `FaqPage({ navigate, t })` matches the existing route component conventions.
- Proportion: implementation details are limited to interfaces and observable behavior; component bodies and CSS declarations remain for execution.
- Repository note: this workspace has no Git metadata, so the plan intentionally omits commit steps.
