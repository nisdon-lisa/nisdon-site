# NISDON Catalogue CMS Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current product library with all 207 catalogue-ordered products and add an in-browser editor for products, categories, site copy, and images.

**Architecture:** Extract PowerPoint media into stable numbered assets and generate a JSON default catalogue. Add a local CMS repository that validates and overlays browser-stored edits on those defaults. Refactor the React application into public catalogue/detail views and a separate editor route that consumes the same content API.

**Tech Stack:** React, Vite, Vitest, Testing Library, browser localStorage/FileReader, PowerShell Open XML extraction.

**Spec:** `docs/superpowers/specs/2026-11-11-catalogue-cms-redesign.md`

## Global Constraints

- Preserve exact catalogue order `001` through `207` from product slides 9–31.
- Keep open slots `135`, `144`, and `153` visible and editable.
- Present protection text as catalogue-listed configuration, not certification.
- The public site and editor must work as a static Vite build without a backend.
- Existing user changes outside the files listed below must remain untouched.

## Review Focus

- A malformed imported backup must be rejected without destroying the current content; covered in Task 2 validation tests.
- Browser storage may be empty or unavailable; covered in Task 2 fallback tests.
- Replacement images may be large or unsupported; covered in Task 4 upload validation tests.
- Open catalogue slots must remain searchable and editable; covered in Task 3 catalogue tests and Task 4 editor tests.
- Direct navigation to product and editor routes must render correctly in the SPA; covered in Task 5 routing tests and production build verification.

---

### Task 1: Catalogue extraction and canonical data

**Files:**
- Create: `scripts/extract-pptx-catalogue.ps1`
- Create: `src/data/catalogue.json`
- Create: `src/assets/catalogue/products/*`
- Create: `src/assets/catalogue/pages/*`
- Test: `src/data/catalogue.test.js`

**Interfaces:**
- Produces: ordered catalogue records with `id`, `model`, `function`, `material`, `size`, `image`, `isPlaceholder`, and derived `tags`.

- [ ] Write tests asserting 207 sequential IDs, unique image keys, required fields, and placeholder IDs 135/144/153.
- [ ] Run the focused test and confirm it fails before generated data exists.
- [ ] Implement the Open XML extractor that maps each slide picture by position to the corresponding product number and emits numbered assets plus JSON.
- [ ] Run extraction, inspect first/middle/last records, and run the focused test to green.

### Task 2: Local CMS repository and validation

**Files:**
- Create: `src/data/siteContent.js`
- Create: `src/cms/contentStore.js`
- Test: `src/cms/contentStore.test.js`

**Interfaces:**
- Consumes: canonical records from `src/data/catalogue.json`.
- Produces: `loadContent()`, `saveContent(content)`, `resetContent()`, `exportContent(content)`, `importContent(json)`, and `mergeContent(defaults, overrides)`.

- [ ] Write failing tests for empty storage, overlay merge, malformed import rejection, schema version, and storage failure fallback.
- [ ] Implement the minimal versioned local content repository and validators.
- [ ] Run focused tests and confirm all repository cases pass.

### Task 3: Public catalogue and product detail experience

**Files:**
- Create: `src/components/CatalogueBrowser.jsx`
- Create: `src/components/ProductDetail.jsx`
- Create: `src/components/catalogue.css`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Test: `src/components/CatalogueBrowser.test.jsx`

**Interfaces:**
- Consumes: merged content and numbered catalogue assets.
- Produces: searchable/filterable/paginated catalogue cards and direct product detail routes.

- [ ] Write failing tests for catalogue order, search, filters, pagination, placeholder visibility, and product detail specifications.
- [ ] Implement the public product finder and details with catalogue provenance copy.
- [ ] Update homepage product sections and navigation to use the new catalogue taxonomy and professional visual hierarchy.
- [ ] Run component and existing application tests.

### Task 4: Browser editor

**Files:**
- Create: `src/editor/EditorApp.jsx`
- Create: `src/editor/editor.css`
- Create: `src/editor/editorModel.js`
- Test: `src/editor/EditorApp.test.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: CMS repository functions and merged content.
- Produces: `/editor` route with local passphrase gate, product/category/site editors, image replacement, autosave, JSON export/import, and reset controls.

- [ ] Write failing tests for first-use passphrase, unlock, product edits, category edits, copy edits, placeholder replacement, image validation, import/export, and reset confirmation.
- [ ] Implement the editor model and passphrase gate using Web Crypto where available with a test-safe fallback.
- [ ] Implement editor tabs and autosave interactions without exposing editor controls on public routes.
- [ ] Run focused editor tests and verify the content changes appear in the public catalogue in the same browser.

### Task 5: Integration, responsive polish, and delivery verification

**Files:**
- Modify: `src/App.test.jsx`
- Modify: `src/styles.css`
- Modify: `README.md` if present, otherwise create `docs/website-editor-guide.md`

**Interfaces:**
- Consumes: all prior tasks.
- Produces: a tested production build and owner instructions for editing, backup, restore, and replacing open slots.

- [ ] Add integration tests for `/products`, `/products/001`, `/editor`, and browser-storage reload behavior.
- [ ] Verify responsive states, keyboard focus, missing-image fallback, and direct route rendering.
- [ ] Run the full Vitest suite and `vite build` with zero failures.
- [ ] Restart the local preview and verify HTTP 200 for the homepage, catalogue, product detail, and editor routes.

