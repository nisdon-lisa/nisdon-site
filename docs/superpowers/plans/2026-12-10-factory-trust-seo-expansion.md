# Factory Trust and Core SEO Landing Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the existing real factory photography into a coherent buyer-trust system and add four truthful, conversion-oriented safety-footwear SEO landing pages.

**Architecture:** Keep the current React/Vite history-routing model. Add focused content/data modules for the new pages, reusable SEO metadata/schema helpers, and focused presentation components; integrate them through `App.jsx` without replacing the CMS, catalogue, language state, or existing page components.

**Tech Stack:** React, Vite, Vitest, Testing Library, static XML/text assets.

**Spec:** `docs/superpowers/specs/2026-12-07-factory-trust-seo-expansion-design.md`

## Global Constraints

- Use only verified catalogue fields and already-published capabilities; do not invent certifications, standards, capacity, dates, customer identities, destinations, or order quantities.
- Electrical-insulation copy must require model, configuration, documentation, market, and workplace confirmation.
- English and Chinese receive complete content; other selected languages receive controlled English fallback.
- Preserve the existing React/Vite app, editor, catalogue, language selector, inquiry routes, and real-photo WebP assets.
- One crawlable canonical path per page; no speculative `hreflang` for local-storage language states.
- New public routes must be included in sitemap and internal linking; `/editor` must not be indexed.

## Review Focus

- Unknown or unsupported routes still fall back safely without leaking stale SEO metadata.
- Product collections are derived from explicit catalogue facts, never visual inference.
- Switching English/Chinese updates visible copy and metadata without changing canonical URL.
- Repeated navigation replaces old JSON-LD and social metadata rather than accumulating duplicates.
- Mobile layout preserves readable text and meaningful image crops across all new page types.

---

### Task 1: SEO metadata and structured-data foundation

**Files:**
- Create: `src/seo/siteSeo.js`
- Create: `src/seo/siteSeo.test.js`
- Modify: `src/App.jsx`

**Interfaces:**
- Produces: `getSeoPage(path, language, context)`, `applySeoDocument(page, origin)`, and stable schema script IDs.

- [ ] Write failing tests for canonical URL, Open Graph, robots, locale-aware title/description, schema replacement, and safe fallback.
- [ ] Run `pnpm test -- --run src/seo/siteSeo.test.js` and confirm failure.
- [ ] Implement the SEO registry/document updater and replace the current ad-hoc metadata effect.
- [ ] Run the focused tests and confirm pass.

### Task 2: Factory Tour and reusable evidence components

**Files:**
- Create: `src/components/FactoryTourPage.jsx`
- Create: `src/components/FactoryTourPage.test.jsx`
- Create: `src/components/TrustEvidence.jsx`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: existing `src/assets/factory-real/*.webp`, `navigate`, `language`.
- Produces: `/factory-tour` and reusable evidence gallery/CTA sections.

- [ ] Write failing component tests for the nine-stage flow, truthful captions, navigation links, bilingual copy, and lazy image behavior.
- [ ] Run the focused test and confirm failure.
- [ ] Implement the page, route, header/footer/internal links, and responsive styles.
- [ ] Run focused tests and confirm pass.

### Task 3: Four SEO landing pages and verified catalogue selection

**Files:**
- Create: `src/data/seoLandingPages.js`
- Create: `src/data/seoLandingPages.test.js`
- Create: `src/components/SeoLandingPage.jsx`
- Create: `src/components/SeoLandingPage.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Produces: `/safety-shoes-manufacturer`, `/steel-toe-safety-shoes`, `/electrical-insulation-safety-shoes`, `/safety-footwear-oem-odm`; `selectLandingProducts(products, pageId)` based on explicit catalogue text fields.

- [ ] Write failing data tests proving steel-toe/electrical inclusion and exclusion from explicit fields only, plus bilingual/fallback content.
- [ ] Write failing component tests for unique H1, proof sections, FAQs, product links, safety caveats, and inquiry CTAs.
- [ ] Run focused tests and confirm failure.
- [ ] Implement the data registry, selector, reusable landing template, routes, navigation links, and responsive styles.
- [ ] Run focused tests and confirm pass.

### Task 4: Existing-page trust integration

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/components/QualityPage.jsx`
- Modify: `src/components/NewsPage.jsx`
- Modify: `src/components/ProductDetail.jsx`
- Modify: `src/styles.css`
- Modify/Test: relevant existing `*.test.jsx` files.

**Interfaces:**
- Consumes: new routes and trust evidence components.
- Produces: semantic links from Home, About, Quality, News, and product detail pages.

- [ ] Add failing tests for the five homepage proof categories, Factory Tour links, evergreen visit/shipment evidence, and product-detail supporting links.
- [ ] Run affected tests and confirm failure.
- [ ] Implement restrained evidence sections and internal links without duplicating galleries or mismatching product imagery.
- [ ] Run affected tests and confirm pass.

### Task 5: Crawl assets and whole-site verification

**Files:**
- Create: `public/sitemap.xml`
- Create: `public/robots.txt`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: all public route paths from Tasks 2–3.
- Produces: discoverable public routes and regression coverage.

- [ ] Add failing assertions for every new route, canonical metadata, schema, sitemap entries, and editor exclusion.
- [ ] Add sitemap and robots files using the configured production origin convention.
- [ ] Run `pnpm test -- --run` and fix only regressions caused by this feature.
- [ ] Run `pnpm run build` and require exit code 0.
- [ ] Inspect key pages at desktop/tablet/mobile widths and correct crop, overflow, hierarchy, and CTA issues.

## Self-review result

- Spec coverage: homepage trust, Factory Tour, About/Quality/News/product links, four landing pages, metadata, JSON-LD, sitemap/robots, bilingual content, image loading, responsive layout, tests, and build are all assigned.
- Step/type consistency: page registry, SEO registry, product selector, and navigation interfaces have one owner each.
- Scope remains one cohesive release because every page relies on the same route, SEO, catalogue, and evidence primitives.
