# NISDON News Center Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the static News cards with a polished, responsive safety-footwear editorial center containing six evergreen articles and working detail routes.

**Architecture:** Store all editorial content in a focused `newsArticles.js` module, render the index and detail experiences from a dedicated `NewsPage.jsx` component, and let the existing pathname router select index or slug detail views. Reuse repository photography and the existing navigation function; add page-specific SEO metadata in the existing metadata effect.

**Tech Stack:** React, Vite, plain CSS, Vitest, Testing Library

**Spec:** `docs/superpowers/specs/2026-11-26-news-center-design.md`

## Global Constraints

- Do not invent customers, orders, partnerships, exhibitions, certifications, test outcomes, or dated company achievements.
- Initial article content is English; global website navigation keeps its existing language behavior.
- Reuse real images already stored in `src/assets`.
- Use the existing React/Vite application and lightweight pathname router; add no CMS or new runtime dependency.
- Technical guidance must require confirmation of exact construction, test basis, standard, and destination-market requirements.
- Preserve keyboard focus, semantic headings, useful alternative text, and responsive behavior.

## Review Focus

- An unknown `/news/:slug` must show the News index without crashing or leaving a blank page.
- Filtering to any category must show only matching cards while keeping the featured story stable.
- Direct-loading a valid article URL must render the full article and correct document metadata.
- Switching between index, detail, related article, and contact actions must use the existing client navigation behavior.
- Long titles and mobile widths must not overflow, crop photography badly, or make controls inaccessible.

---

## File Structure

- Create `src/data/newsArticles.js`: six article records, category definitions, and lookup helpers.
- Create `src/components/NewsPage.jsx`: News index, category filter, article detail, related articles, and contact banner.
- Modify `src/App.jsx`: import assets/component, resolve `/news` and `/news/:slug`, and set News SEO metadata.
- Modify `src/styles.css`: all News index/detail responsive presentation.
- Modify `src/App.test.jsx`: user-visible routing, filtering, detail, fallback, and metadata regression coverage.

### Task 1: Editorial data model and first six articles

**Files:**
- Create: `src/data/newsArticles.js`
- Test: `src/data/newsArticles.test.js`

**Interfaces:**
- Produces: `newsCategories: Array<{ id: string, label: string }>`
- Produces: `newsArticles: Array<NewsArticle>` where each article has `slug`, `category`, `categoryLabel`, `date`, `readTime`, `title`, `summary`, `imageKey`, `imageAlt`, `sections`, `takeaways`, `seoTitle`, and `seoDescription`.
- Produces: `getNewsArticle(slug: string): NewsArticle | undefined`.
- Produces: `getRelatedNewsArticles(article: NewsArticle, limit?: number): NewsArticle[]`.

- [ ] **Step 1: Write failing data tests**

Assert exactly six unique slugs, all required fields are non-empty, every category exists in `newsCategories`, every article has at least two sections and three takeaways, lookup returns the expected article, and related results exclude the current article while preferring its category.

- [ ] **Step 2: Run the data test and verify RED**

Run: `pnpm test -- --run src/data/newsArticles.test.js`

Expected: FAIL because `newsArticles.js` does not exist.

- [ ] **Step 3: Implement the editorial data**

Use publication date `2026-11-26`, reasonable reading times, and the six approved subjects from the spec. Keep claims general, practical, and qualified.

- [ ] **Step 4: Run the data test and verify GREEN**

Run: `pnpm test -- --run src/data/newsArticles.test.js`

Expected: PASS.

### Task 2: News index, filtering, and article detail behavior

**Files:**
- Create: `src/components/NewsPage.jsx`
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: Task 1 exports and an `images: Record<string, string>` map supplied by `App.jsx`.
- Produces: `NewsPage({ slug, images, navigate })` rendering index when `slug` is absent/unknown and detail when it matches.

- [ ] **Step 1: Write failing index tests**

Test `/news` for the featured title, six total article links across featured/grid content, category buttons with `aria-pressed`, removal of the old `Catalogue updates` static-card treatment, and filtering that hides nonmatching grid cards while the featured story remains visible.

- [ ] **Step 2: Run index tests and verify RED**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: FAIL on the new News expectations.

- [ ] **Step 3: Implement minimal index routing and component behavior**

Match `/news/:slug` in `App.jsx`; pass `undefined` for `/news`. Use real buttons for filters and existing `navigate()` for article links and contact action.

- [ ] **Step 4: Run index tests and verify GREEN**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: index/filter tests PASS.

- [ ] **Step 5: Write failing detail and fallback tests**

Test a direct valid slug for title, metadata row, at least two section headings, buyer checklist, related article links, back action, and contact action. Test an unknown slug for the News index heading and no crash.

- [ ] **Step 6: Run detail tests and verify RED**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: FAIL on missing detail behavior.

- [ ] **Step 7: Implement detail and related-article rendering**

Use semantic `<article>`, ordered heading levels, a highlighted checklist, and related links from `getRelatedNewsArticles`.

- [ ] **Step 8: Run detail tests and verify GREEN**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: index, filter, detail, and fallback tests PASS.

### Task 3: Editorial photography and professional responsive styling

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `imageKey` values from Task 1.
- Produces: `newsImages` map using existing imports for product, manufacturing, customization, configuration-review, production-check, and pre-shipment subjects.

- [ ] **Step 1: Write failing image/accessibility assertions**

Assert featured and detail images resolve to repository assets with their approved meaningful alt text, filter buttons remain reachable, and article links have descriptive accessible names.

- [ ] **Step 2: Run and verify RED**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: FAIL on missing image presentation/accessibility hooks.

- [ ] **Step 3: Connect the image map and implement News styles**

Create an editorial hero, asymmetric featured split, filter rail, responsive card grid, readable detail measure, checklist panel, related grid, and dark contact banner. Add breakpoints at the project's existing `980px` and `650px`; use existing CSS variables and typography.

- [ ] **Step 4: Run and verify GREEN**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: PASS.

### Task 4: News metadata and final regression verification

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `seoTitle` and `seoDescription` from Task 1.
- Produces: route-aware `document.title` and `<meta name="description">` for News index and valid article routes.

- [ ] **Step 1: Write failing SEO tests**

Assert `/news` has a News-specific title/description and a valid detail route uses its article `seoTitle`/`seoDescription`; navigating away restores the existing site metadata behavior.

- [ ] **Step 2: Run and verify RED**

Run: `pnpm test -- --run src/App.test.jsx`

Expected: FAIL because metadata currently handles only products/default content.

- [ ] **Step 3: Extend the existing metadata effect**

Resolve the active News article before the effect and choose metadata in priority order: product, valid News article, News index/unknown slug, site default.

- [ ] **Step 4: Run complete tests**

Run: `pnpm test -- --run`

Expected: all tests PASS with zero failures.

- [ ] **Step 5: Run production build**

Run: `pnpm build`

Expected: exit code 0 and Vite reports a successful production build.

- [ ] **Step 6: Inspect the final diff**

Run: `git diff --check` and review only the intended News/spec/plan/test changes, preserving unrelated user work.

