# Eight-Language Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current EN/中文 toggle with an accessible eight-language dropdown that translates the public website, remembers the visitor’s choice, and supports Arabic RTL layout.

**Architecture:** Add a small dependency-free i18n layer with curated dictionaries, English fallback, interpolation, and language metadata. The root `App` owns the selected language and supplies one `t(key, params?)` function to public pages and components; a dedicated selector handles dropdown behavior. Product model data remains unchanged while shared catalogue and product-detail interface copy is translated.

**Tech Stack:** React 18, Vite, Vitest, Testing Library, CSS, browser `localStorage` and document language/direction attributes.

**Spec:** `docs/superpowers/specs/2026-11-14-eight-language-website-design.md`

## Global Constraints

- Supported languages are exactly English (`en`), 中文 (`zh`), العربية (`ar`), Tiếng Việt (`vi`), Deutsch (`de`), Polski (`pl`), ភាសាខ្មែរ (`km`), and Italiano (`it`).
- Use curated static translations; do not add a paid or runtime machine-translation API.
- Missing translations fall back to English and must never expose raw translation keys to visitors.
- Selecting Arabic sets the document to `lang="ar"` and `dir="rtl"`; all other supported languages use `dir="ltr"`.
- Store the selection in `localStorage`; malformed or unsupported stored values fall back to English.
- Keep product model IDs, brand names, email addresses, phone numbers, URLs, and user-edited product data unchanged.
- Keep images with embedded English artwork unchanged; translate their HTML alternative text only.
- Keep the CMS editor route in English and isolated from the public-site language preference.
- Preserve the current route, catalogue filters, search state, and page position when changing language.
- Add no new runtime dependency.
- The workspace is not a Git repository, so the commit steps below are checkpoints only and must be skipped unless Git becomes available.

## Review Focus

- A corrupted or obsolete `localStorage` language value must render English without crashing.
- A missing nested translation key must resolve to English, and a key missing in English must resolve to a safe empty string rather than the key itself.
- Opening and closing the selector by keyboard, Escape, and outside click must not trap focus or trigger navigation.
- Arabic RTL must not reverse model IDs, phone numbers, email addresses, or product-image presentation.
- Switching language on a filtered catalogue or product detail URL must not reset route, search, pagination, or filters.

---

## File Structure

**Create**

- `src/i18n/languages.js` — supported-language metadata, storage key, validation, and text-direction helpers.
- `src/i18n/translations.js` — curated English source dictionary and seven complete locale dictionaries.
- `src/i18n/index.js` — nested-key lookup, English fallback, and placeholder interpolation.
- `src/i18n/i18n.test.js` — unit coverage for metadata, fallback, interpolation, and RTL.
- `src/components/LanguageSelector.jsx` — accessible dropdown interaction and language selection.
- `src/components/LanguageSelector.test.jsx` — dropdown behavior and accessibility tests.

**Modify**

- `src/App.jsx` — language state persistence, document attributes, selector integration, and translated public-page copy.
- `src/App.test.jsx` — end-to-end public-site language, persistence, routing, and RTL tests.
- `src/components/CatalogueBrowser.jsx` — accept `t` and translate generic catalogue controls and statuses.
- `src/components/CatalogueBrowser.test.jsx` — verify translated catalogue UI without changing search/filter behavior.
- `src/components/ProductDetail.jsx` — accept `t` and translate generic detail-page labels and actions.
- `src/components/ProductDetail.test.jsx` — verify translated labels while product data remains unchanged.
- `src/styles.css` — dropdown styling, mobile behavior, RTL layout corrections, and fixed LTR treatment for identifiers.

### Task 1: Translation Core and Language Metadata

**Files:**
- Create: `src/i18n/languages.js`
- Create: `src/i18n/translations.js`
- Create: `src/i18n/index.js`
- Create: `src/i18n/i18n.test.js`

**Interfaces:**
- Produces: `SUPPORTED_LANGUAGES`, `DEFAULT_LANGUAGE`, `LANGUAGE_STORAGE_KEY`, `isSupportedLanguage(value)`, `getTextDirection(language)`, and `createTranslator(language)` returning `t(key, params = {}) -> string`.
- Translation keys use stable semantic paths such as `header.nav.home`, `catalogue.searchPlaceholder`, `product.backToCatalogue`, and `footer.rights`.

- [ ] **Step 1: Write failing i18n unit tests**

Add tests asserting exactly eight language codes in the required order; Arabic direction is `rtl`; unsupported values are rejected; `createTranslator('de')` returns German text; missing German keys fall back to English; `{count}` interpolation works; and a key missing from English resolves to `''`.

- [ ] **Step 2: Run the focused test and verify failure**

Run: `& 'C:\Users\shadi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vitest\vitest.mjs' run src/i18n/i18n.test.js`

Expected: FAIL because the i18n modules do not exist.

- [ ] **Step 3: Implement language metadata and translator functions**

Define all eight display labels and native labels in `languages.js`. Implement dot-path lookup, English fallback, and `{name}`-style interpolation in `index.js` without external libraries.

- [ ] **Step 4: Add curated dictionaries for all shared public-site copy**

Cover header navigation, homepage sections and calls to action, About, Quality, FAQ, Forum, News, Contact, footer, catalogue controls, category labels, product-detail interface, image alt text, accessibility labels, and common status messages. Preserve the existing meaning and concise B2B tone in every locale.

- [ ] **Step 5: Run i18n tests**

Run the focused command from Step 2.

Expected: PASS.

- [ ] **Step 6: Checkpoint**

Review the dictionaries for duplicate Khmer, missing Polish, placeholder mismatches, and accidental translation of `NISDON`, model IDs, email, or phone values.

### Task 2: Accessible Language Dropdown

**Files:**
- Create: `src/components/LanguageSelector.jsx`
- Create: `src/components/LanguageSelector.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `SUPPORTED_LANGUAGES` from Task 1.
- Produces: `<LanguageSelector language={string} onChange={(code: string) => void} />`.

- [ ] **Step 1: Write failing selector tests**

Test that the closed control shows the current native label; click opens eight choices; selecting Arabic calls `onChange('ar')` and closes; Escape closes and returns focus to the trigger; outside pointer interaction closes; and the trigger exposes `aria-expanded` plus an associated menu/listbox.

- [ ] **Step 2: Run the focused selector test and verify failure**

Run: `& 'C:\Users\shadi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vitest\vitest.mjs' run src/components/LanguageSelector.test.jsx`

Expected: FAIL because the component does not exist.

- [ ] **Step 3: Implement the dropdown component**

Use component-local open state, a wrapper ref, document-level outside-pointer handling only while open, Escape handling, current-language indication, and focus restoration. Do not navigate or reload on selection.

- [ ] **Step 4: Add desktop and mobile styles**

Match the current navy/orange header: compact bordered trigger, orange active/check state, readable floating panel, adequate touch targets, and a viewport-safe panel on narrow screens. Add RTL-safe alignment with logical CSS properties.

- [ ] **Step 5: Run selector tests**

Run the focused command from Step 2.

Expected: PASS.

- [ ] **Step 6: Checkpoint**

Manually inspect focus outlines, long `Tiếng Việt`/`ភាសាខ្មែរ` labels, and panel overflow at mobile width.

### Task 3: App-Level Persistence, Header, Navigation, Footer, and RTL

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`
- Modify: `src/styles.css`

**Interfaces:**
- Consumes: `createTranslator(language)`, language validation/direction helpers, and `LanguageSelector`.
- Produces: one app-owned `language` state and one memoized `t(key, params?)` passed through the public component tree.

- [ ] **Step 1: Write failing application tests for state and document behavior**

Add tests for default English, restoration from a valid saved code, fallback from `xx`/malformed saved data, persistence after choosing Vietnamese, Arabic `document.documentElement.lang/dir`, return to LTR after choosing German, and unchanged current route after switching.

- [ ] **Step 2: Write failing header/footer translation tests**

Assert a representative navigation item and footer label in Chinese and Arabic, while `NISDON`, the email address, and phone number remain byte-for-byte unchanged.

- [ ] **Step 3: Run App tests and verify the new assertions fail**

Run: `& 'C:\Users\shadi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vitest\vitest.mjs' run src/App.test.jsx`

Expected: FAIL on the new language assertions.

- [ ] **Step 4: Integrate language initialization and side effects**

Initialize once from `localStorage` after validating the code. On changes, persist the code and set root `lang` and `dir`. Bypass public language handling for the editor route so the CMS remains English.

- [ ] **Step 5: Replace the pill toggle and translate shared shell copy**

Render `LanguageSelector` in `Header`; replace hardcoded header navigation, submenu labels, contact call to action, footer headings, legal copy, and accessibility text with `t(...)` calls.

- [ ] **Step 6: Add global RTL protections**

Use logical spacing/alignment and targeted `[dir='rtl']` rules. Apply a reusable `.force-ltr` treatment to model identifiers, email, phone, URLs, and other directional tokens; do not mirror product imagery.

- [ ] **Step 7: Run App tests**

Run the focused command from Step 3.

Expected: PASS.

- [ ] **Step 8: Checkpoint**

Confirm changing language does not call `navigate`, reload the page, or alter current hash/path/filter state.

### Task 4: Homepage and Public Information Pages

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `t(key, params?)` from Task 3.
- Produces: translated `HomePage`, `AboutPage`, `InformationPage`, `ContactSection`, capability cards, section labels, buttons, and image alt text.

- [ ] **Step 1: Write failing representative page tests**

Test at least one heading, supporting sentence, and call to action from Home in German; About in Italian; Quality in Polish; FAQ in Vietnamese; Contact in Khmer; and News in Chinese. Assert embedded-English banner assets remain the same `src` while their `alt` changes.

- [ ] **Step 2: Run App tests and verify failure**

Use the Task 3 App-test command.

Expected: FAIL because page copy is still hardcoded English.

- [ ] **Step 3: Replace homepage hardcoded strings with semantic keys**

Pass `t` into `HomePage` and build capability/story arrays from translation keys at render time. Translate headings, descriptions, stat labels, actions, alt text, and screen-reader-only labels without changing image sources or section order.

- [ ] **Step 4: Translate About and information-page definitions**

Replace hardcoded `informationPages` display copy with key references or functions that resolve using `t`. Translate About, Quality, FAQ, Forum, News, and Contact while leaving business identifiers unchanged.

- [ ] **Step 5: Run App tests**

Use the Task 3 App-test command.

Expected: PASS.

- [ ] **Step 6: Checkpoint**

Inspect every public route in one LTR non-English language and Arabic to ensure no default English interface copy remains except approved embedded artwork and product-specific source data.

### Task 5: Catalogue, Categories, and Product Detail Interface

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/components/CatalogueBrowser.jsx`
- Modify: `src/components/CatalogueBrowser.test.jsx`
- Modify: `src/components/ProductDetail.jsx`
- Modify: `src/components/ProductDetail.test.jsx`

**Interfaces:**
- Consumes: `t(key, params?)` and category IDs.
- Produces: `<CatalogueBrowser ... t={t} />`, `<ProductDetail ... t={t} />`, and translated category display labels derived from `categories.<id>` keys.

- [ ] **Step 1: Write failing catalogue tests**

Assert translated search placeholder, filter/category label, result count with interpolation, product action, pagination/empty state, and aria-labels. Also assert a pre-existing search and selected category continue filtering the same products when only `t` changes.

- [ ] **Step 2: Write failing product-detail tests**

Assert translated Back, Product, specification headings, Enquire action, and image alt text while product model, name, stored description, and specification values remain unchanged.

- [ ] **Step 3: Run component tests and verify failure**

Run: `& 'C:\Users\shadi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vitest\vitest.mjs' run src/components/CatalogueBrowser.test.jsx src/components/ProductDetail.test.jsx`

Expected: FAIL because both components still use hardcoded English.

- [ ] **Step 4: Inject `t` into catalogue rendering**

Translate generic controls, states, counts, actions, accessibility labels, and category labels. Derive labels from stable category IDs rather than mutating `siteContent.js`, and keep filtering keyed by category ID.

- [ ] **Step 5: Inject `t` into product detail rendering**

Translate only the shared interface and known specification-label keys. Retain product-specific user data as authored, with English fallback only for shared labels.

- [ ] **Step 6: Wire translated categories and `t` from App**

Pass `t` to catalogue and product detail routes. Ensure the header product menu uses the same translated category labels while navigation URLs continue using category IDs/slugs.

- [ ] **Step 7: Run component and App tests**

Run the component command from Step 3, then the App command from Task 3.

Expected: PASS for both.

- [ ] **Step 8: Checkpoint**

Verify catalogue search matches the same product source fields in every language and language switching does not clear filters, pagination, or product route.

### Task 6: Full Regression, Responsive/RTL Review, and Production Build

**Files:**
- Modify if needed: `src/styles.css`
- Modify if needed: tests owned by Tasks 1–5

**Interfaces:**
- Consumes: all prior tasks.
- Produces: a verified production-ready eight-language public website.

- [ ] **Step 1: Run the entire test suite**

Run: `& 'C:\Users\shadi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vitest\vitest.mjs' run`

Expected: all test files and tests PASS with no unhandled React warnings.

- [ ] **Step 2: Build production assets**

Run: `& 'C:\Users\shadi\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vite\bin\vite.js' build`

Expected: successful Vite build with no missing imports or translation-module errors.

- [ ] **Step 3: Verify the local preview responds**

Open/check `http://localhost:5176/` and confirm HTTP 200. If the existing server is not running, start the established Vite preview command without changing ports used by other processes.

- [ ] **Step 4: Perform the eight-language visual matrix**

At desktop and mobile widths, select each language and check: selector fit, header navigation, homepage, catalogue, one product detail, Contact, and footer. For Arabic additionally verify RTL reading order, LTR identifiers, unmirrored images, and no horizontal overflow.

- [ ] **Step 5: Verify persistence and editor isolation**

Reload after choosing Khmer and confirm it remains selected; open the editor route and confirm it remains English; return to the public site and confirm the saved public language remains Khmer.

- [ ] **Step 6: Final checkpoint**

Record test count, build result, pages visually checked, and any intentionally untranslated product-specific copy or embedded image text in the handoff.
