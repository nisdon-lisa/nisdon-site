# FAQ Redesign and Message Form Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a professional eight-language FAQ support center with 15 searchable questions and a secure message form that emails `lisa@nisdon.com` through a Vercel Function.

**Architecture:** Keep the Vite/React frontend and Vercel deployment. Add a dedicated FAQ translation bundle merged into the existing translator, a focused FAQ content/filter model, a redesigned `FaqPage`, and a client form that posts JSON to `/api/faq-question`. A small Vercel adapter delegates validation and Resend delivery to testable server modules; all recipient and service credentials remain server-side.

**Tech Stack:** React 19, Vite 8, Vitest, Testing Library, Vercel Node.js Functions, Resend HTTP API.

**Spec:** `docs/superpowers/specs/2026-11-25-faq-redesign-message-form-design.md`

## Global Constraints

- Support exactly `en`, `zh`, `ar`, `vi`, `de`, `pl`, `km`, and `it` in the first release.
- Render 15 FAQ items in every locale: the approved ten buyer questions plus five professional safety-footwear questions.
- Do not add safety, certification, or performance claims beyond the approved English source meaning.
- Preserve the NISDON navy, orange, and light-gray visual system and the existing site header/footer.
- Send only to the server-configured `FAQ_TO_EMAIL`; never accept a recipient from the browser.
- Do not expose API keys, SMTP credentials, or Resend credentials to Vite client code.
- Do not add a public question wall, customer login, database, file upload, or visible CAPTCHA.
- The workspace has no Git metadata; preserve progress in the plan ledger and omit commit steps.

## Review Focus

- A locale switch during an active search must recompute results from the new locale rather than retaining stale matches.
- Arabic RTL must not reverse email addresses, product numbers, standards, or numbering that should remain left-to-right.
- A slow or failed form request must retain user input, prevent duplicate submission, and restore a usable submit button.
- Malicious strings in message fields must be escaped in HTML email while remaining readable in the plain-text email.
- Missing, malformed, or oversized request bodies must receive bounded 4xx JSON responses without calling Resend or logging personal data.

---

### Task 1: Eight-language FAQ content model

**Files:**
- Create: `src/i18n/faqTranslations.js`
- Create: `src/data/faqModel.js`
- Create: `src/data/faqModel.test.js`
- Modify: `src/i18n/translations.js`
- Modify: `src/i18n/i18n.test.js`

**Interfaces:**
- Produces: `FAQ_ITEM_IDS: string[]`, `FAQ_TOPIC_IDS: string[]`, `FAQ_ITEM_TOPICS: Record<string, string[]>`, `getFaqItems(t): Array<{ id, topics, question, answer }>`, and `getFaqTopics(t): Array<{ id, label }>`.
- Produces translation keys under `faq.page.*`, `faq.topic.*`, `faq.item.<id>.question`, `faq.item.<id>.answer`, `faq.form.*`, `faq.validation.*`, and `faq.status.*` for all eight locales.

- [ ] **Step 1: Write failing locale-completeness and content-model tests**

Assert exactly 15 unique FAQ IDs, six topic IDs including `all` and `professional`, every item assigned at least one non-`all` topic, and every supported locale returning non-empty localized page, topic, item, form, validation, and status strings without falling back to the English literal for representative Chinese, Arabic, German, and Khmer keys. Assert the five professional English answers retain the approved distinctions and cautions.

- [ ] **Step 2: Run tests to verify RED**

Run: `pnpm exec vitest run src/data/faqModel.test.js src/i18n/i18n.test.js`
Expected: FAIL because the FAQ bundle/model and new keys do not exist.

- [ ] **Step 3: Implement the FAQ model and English source bundle**

Create stable IDs for all 15 items and topic assignments. Implement `getFaqItems(t)` and `getFaqTopics(t)` using translation keys only; do not embed localized prose in the React component.

- [ ] **Step 4: Add the seven non-English FAQ bundles and merge all bundles into the existing translator**

Translate meaning from the approved English source into `zh`, `ar`, `vi`, `de`, `pl`, `km`, and `it`. Merge `faqTranslations.en` into `english` and `faqTranslations[code]` into `complete(code, values)` so `createTranslator(language)` remains the only UI translation interface.

- [ ] **Step 5: Run Task 1 tests**

Run: `pnpm exec vitest run src/data/faqModel.test.js src/i18n/i18n.test.js`
Expected: PASS with all eight locales and all 15 items covered.

### Task 2: Searchable professional FAQ layout

**Files:**
- Modify: `src/components/FaqPage.jsx`
- Modify: `src/components/FaqPage.test.jsx`
- Modify: `src/App.jsx`

**Interfaces:**
- Consumes: `FaqPage({ navigate, t, language })`, `getFaqItems(t)`, and `getFaqTopics(t)`.
- Produces: current-locale search/filter results, multi-open accordion state, empty-state reset, and semantic style hooks consumed by Task 5.

- [ ] **Step 1: Replace the current tests with failing user-behavior tests**

Assert 15 questions render for English, a topic filter and case-insensitive search combine correctly, answers participate in search, a locale rerender recomputes results, clearing filters restores all items, no-results state is accessible, multiple questions can stay open, each toggle controls a persistent hidden answer region, and `FaqPage` receives the current `language` from `App`.

- [ ] **Step 2: Run tests to verify RED**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx src/App.test.jsx`
Expected: FAIL because the current page has ten static items and no search, topics, or language prop.

- [ ] **Step 3: Implement localized search, filters, and accordion behavior**

Add `query`, `activeTopic`, and `openItems` state. Normalize current-locale question/answer text with `toLocaleLowerCase(language)` and trimmed whitespace. Reset stale topic/search-derived output naturally on language rerender and expose a translated clear action when results are empty.

- [ ] **Step 4: Implement the approved page structure**

Render the buyer-support hero, summary panel, sticky topic navigation, search control, numbered FAQ rows, three trust statements, and the bottom form slot using semantic headings, labels, native buttons, `aria-expanded`, `aria-controls`, visible result count, and LTR wrappers for standards/product tokens when present.

- [ ] **Step 5: Pass the active locale from `App` and run Task 2 tests**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx src/App.test.jsx`
Expected: PASS.

### Task 3: Localized customer question form

**Files:**
- Create: `src/components/FaqQuestionForm.jsx`
- Create: `src/components/FaqQuestionForm.test.jsx`
- Modify: `src/components/FaqPage.jsx`

**Interfaces:**
- Consumes: `FaqQuestionForm({ t, language, endpoint = '/api/faq-question', fetchImpl = fetch })` and FAQ topic translations.
- Sends: `{ name, company, email, market, topic, product, quantity, message, privacyAccepted, website, startedAt, language }` as JSON.
- Produces: localized field errors and `idle | submitting | success | error` UI states.

- [ ] **Step 1: Write failing form tests**

Assert translated labels and topic options, required client validation, invalid email rejection, privacy enforcement, hidden honeypot and numeric `startedAt`, one request during repeated clicks, disabled submitting state, JSON payload shape, success reset, server-error field retention, network-error recovery, and fallback `mailto:lisa@nisdon.com` visibility on failure.

- [ ] **Step 2: Run tests to verify RED**

Run: `pnpm exec vitest run src/components/FaqQuestionForm.test.jsx`
Expected: FAIL because the component does not exist.

- [ ] **Step 3: Implement form validation and submission state**

Use controlled fields and a single `handleSubmit(event)` path. Client validation is user guidance only; the API remains authoritative. Keep the privacy checkbox explicit, mark errors with `aria-describedby`, use an `aria-live` status region, and omit no specified payload fields.

- [ ] **Step 4: Mount the form in the approved bottom module and run Task 3 tests**

Run: `pnpm exec vitest run src/components/FaqQuestionForm.test.jsx src/components/FaqPage.test.jsx`
Expected: PASS.

### Task 4: Secure Vercel email endpoint

**Files:**
- Create: `server/faqQuestion.js`
- Create: `server/faqQuestion.test.js`
- Create: `api/faq-question.js`
- Create: `api/faq-question.test.js`

**Interfaces:**
- Produces: `validateFaqSubmission(payload, now): { ok: true, data } | { ok: false, status, errors }`.
- Produces: `buildFaqEmail(data): { subject, text, html, replyTo }` with escaped HTML and fixed subject fields.
- Produces: `sendFaqEmail(data, { fetchImpl, apiKey, fromEmail, toEmail }): Promise<{ id: string }>` posting to `https://api.resend.com/emails`.
- Produces: Vercel default handler `(request, response) => Promise<void>` supporting only `POST application/json`.

- [ ] **Step 1: Write failing validation and email-composition tests**

Cover missing body, invalid email, unsupported language/topic, false privacy consent, non-empty honeypot, submission faster than two seconds, every defined length boundary, trimmed valid output, HTML escaping, readable plain text, customer `Reply-To`, and absence of a client-controlled recipient.

- [ ] **Step 2: Run server tests to verify RED**

Run: `pnpm exec vitest run server/faqQuestion.test.js`
Expected: FAIL because the server module does not exist.

- [ ] **Step 3: Implement pure validation and email functions**

Use explicit maximum lengths: name 100, company 150, email 254, market 100, topic 40, product 100, quantity 100, message 5000, language 5, honeypot 0. Accept only Task 1 topic/language IDs, require `startedAt <= now - 2000`, and escape `& < > " '` in HTML output.

- [ ] **Step 4: Write failing Resend and adapter tests**

Assert the Resend request URL, bearer authorization, fixed environment recipient, verified sender, reply-to value, text/html bodies, upstream non-2xx handling, request method/content-type rejection, 400 validation response, 201 success response, 502 delivery failure, and zero Resend calls for rejected input.

- [ ] **Step 5: Implement Resend delivery and the Vercel adapter**

Read `RESEND_API_KEY`, `FAQ_FROM_EMAIL`, and `FAQ_TO_EMAIL` only inside the adapter/server call. Return bounded JSON `{ ok: boolean, errors?: Record<string,string>, message?: string }`; do not return upstream response bodies or log personal fields.

- [ ] **Step 6: Run Task 4 tests**

Run: `pnpm exec vitest run server/faqQuestion.test.js api/faq-question.test.js`
Expected: PASS.

### Task 5: Responsive, RTL-safe visual implementation

**Files:**
- Create: `src/components/faq.css`
- Modify: `src/components/FaqPage.jsx`
- Modify: `src/components/FaqQuestionForm.jsx`
- Modify: `src/styles.css`
- Modify: `src/components/FaqPage.test.jsx`
- Modify: `src/components/FaqQuestionForm.test.jsx`

**Interfaces:**
- Consumes: semantic classes and state attributes from Tasks 2–3.
- Produces: the approved desktop editorial layout, single-column mobile layout, visible focus/open/error/submitting states, and Arabic RTL behavior with explicit `.force-ltr` exceptions.

- [ ] **Step 1: Add failing structural accessibility tests for layout state**

Assert stable hero, summary, topic-navigation, result, trust, message-panel, field-error, submit-state, and RTL/LTR hook classes; assert headings are outside accordion buttons and the form status uses an accessible live region.

- [ ] **Step 2: Run focused tests to verify RED**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx src/components/FaqQuestionForm.test.jsx`
Expected: FAIL until the final structure and state hooks exist.

- [ ] **Step 3: Move FAQ-specific CSS into `faq.css` and implement the approved visual system**

Remove superseded `.faq-*` rules from `styles.css`. Implement the hero split, sticky sidebar, numbered rows, open-state wash, circular control, trust strip, dark/white message split, 16px minimum body/form text, long-word wrapping, desktop/tablet/mobile breakpoints, reduced-motion handling, and `[dir='rtl']` ordering/alignment rules.

- [ ] **Step 4: Run Task 5 tests**

Run: `pnpm exec vitest run src/components/FaqPage.test.jsx src/components/FaqQuestionForm.test.jsx`
Expected: PASS.

### Task 6: Configuration, regression, and deployment readiness

**Files:**
- Create: `.env.example`
- Create: `docs/faq-email-deployment.md`
- Modify: `.gitignore` if environment files are not already ignored.

**Interfaces:**
- Consumes: the Vercel Function and frontend built in Tasks 1–5.
- Produces: documented environment keys and an executable release checklist without any secret values.

- [ ] **Step 1: Add safe configuration examples and deployment instructions**

Document `RESEND_API_KEY`, `FAQ_FROM_EMAIL=website@nisdon.com`, and `FAQ_TO_EMAIL=lisa@nisdon.com`; Resend domain verification; preservation of Hostinger MX records; Vercel environment configuration; preview deployment; one end-to-end test to `lisa@nisdon.com`; and production redeployment after variables change.

- [ ] **Step 2: Run all tests**

Run: `pnpm test -- --run`
Expected: every test file passes with zero failures.

- [ ] **Step 3: Build the Vite client**

Run: `pnpm build`
Expected: Vite exits 0 and writes `dist/`.

- [ ] **Step 4: Verify the Vercel project shape**

Run the available Vercel build validation (`vercel build` when the CLI is installed); otherwise import the API adapter under Node and record that live Vercel packaging remains a deployment-time verification.
Expected: the API module loads without client-only globals and the frontend bundle contains the FAQ route.

- [ ] **Step 5: Perform local browser QA**

Check English, Chinese, Arabic, German, and Khmer at desktop/mobile widths; verify 15 items, search + topic combination, empty reset, multi-open accordion, RTL/LTR exceptions, all localized form states, and long-copy wrapping. The local form may use a mocked endpoint; do not claim email delivery before a Vercel preview with configured credentials.

- [ ] **Step 6: Stop before external configuration or deployment**

Report the exact remaining user actions: create/confirm the Resend account, provide or enter the API key in Vercel, add the required DNS verification records without changing Hostinger MX records, and authorize the preview/production deployment. These are external side effects and are not implied by code implementation approval.

## Self-review

- Spec coverage: Tasks 1–6 cover eight locales, 15 questions, search/filter/empty state, accordion accessibility, approved visual direction, form fields/states, security validation, fixed recipient, Resend integration, configuration, browser QA, and deployment boundaries.
- Interface consistency: Task 1 IDs feed Tasks 2–4; the form payload in Task 3 exactly matches Task 4 validation; Task 5 consumes class/state contracts from Tasks 2–3.
- Review Focus coverage: locale switching (Task 2), RTL/LTR (Task 5), request failure/duplication (Task 3), HTML injection (Task 4), and malformed/oversized requests (Task 4) each have explicit tests.
- Proportion: the plan fixes public interfaces, values, and observable behaviors while leaving function bodies and CSS declarations to execution.
- Repository note: no Git metadata exists, so commits and branch integration are unavailable; execution must keep a ledger in `.superpowers/sdd/2026-11-25-faq-redesign-message-form/`.
