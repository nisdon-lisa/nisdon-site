# HOME Inquiry Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current HOME closing CTA with a responsive NISDON-branded inquiry form that emails qualified buyer requests to `sales@nisdon.com`.

**Architecture:** Add a focused React form component and a dedicated Vercel API endpoint backed by a small server validation/email module. Reuse the project's Resend delivery pattern and existing NISDON assets, while keeping HOME presentation styles scoped to the new section.

**Tech Stack:** React, Vite, Vitest, Testing Library, Vercel Functions, Resend HTTP API, CSS

**Spec:** `docs/superpowers/specs/2026-12-02-home-inquiry-section-design.md`

## Global Constraints

- Public email is `sales@nisdon.com`.
- WhatsApp and telephone are both `+86 15653688833`.
- Address remains `No. 5, 2603, Shuguang Road (North), Gaomi City, Shandong, China`.
- Preserve the existing Contact route and the rest of the homepage.
- Use existing NISDON logo/company identity and existing factory photography.
- Failed submission retains entered values and exposes email/WhatsApp fallbacks.
- No CRM integration, file uploads, or new dependency.

## Review Focus

- Empty or invalid required fields must be rejected without a network request.
- Bot-like submissions (honeypot filled or submitted too quickly) must be rejected server-side.
- Oversized or unknown payload fields must not reach the email provider.
- A delivery failure must retain form values and expose clickable fallback contacts.
- Mobile and RTL languages must keep identifiers readable and the form usable.

---

### Task 1: HOME inquiry validation and email delivery

**Files:**
- Create: `server/homeInquiry.js`
- Create: `server/homeInquiry.test.js`
- Create: `api/home-inquiry.js`
- Create: `api/home-inquiry.test.js`

**Interfaces:**
- Produces: `validateHomeInquiry(payload, now)`, `buildHomeInquiryEmail(data)`, and `sendHomeInquiryEmail(data, dependencies)`.
- Produces: `POST /api/home-inquiry`, returning `{ ok: true }` or a bounded error response.

- [ ] **Step 1: Write failing server tests** for required fields, email format, allow-list/size bounds, honeypot, minimum completion time, escaped email content, and delivery to `sales@nisdon.com`.
- [ ] **Step 2: Run `pnpm vitest run server/homeInquiry.test.js`** and verify failure because the module does not exist.
- [ ] **Step 3: Implement `server/homeInquiry.js`** with fields `email`, `productInterest`, `market`, `quantity`, `requirements`, `privacyAccepted`, `website`, `startedAt`, and `language`; use the existing Resend request shape.
- [ ] **Step 4: Write failing API tests** for method/content-type/payload guards, validation errors, successful delivery, and provider failure.
- [ ] **Step 5: Implement `api/home-inquiry.js`** with default recipient `sales@nisdon.com` and environment overrides `RESEND_API_KEY`, `HOME_INQUIRY_FROM_EMAIL`, and `HOME_INQUIRY_TO_EMAIL`.
- [ ] **Step 6: Run `pnpm vitest run server/homeInquiry.test.js api/home-inquiry.test.js`** and verify all new tests pass.

### Task 2: Responsive NISDON HOME inquiry component

**Files:**
- Create: `src/components/HomeInquirySection.jsx`
- Create: `src/components/HomeInquirySection.test.jsx`
- Modify: `src/App.jsx`
- Modify: `src/styles.css`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `POST /api/home-inquiry` from Task 1.
- Produces: `HomeInquirySection({ language, logo, factoryImage })` rendered as `.home-inquiry`.

- [ ] **Step 1: Write failing component tests** asserting NISDON identity, exact email/WhatsApp/phone/address, required fields, product options, client validation, successful reset, failure retention, fallback links, and duplicate-submit prevention.
- [ ] **Step 2: Run `pnpm vitest run src/components/HomeInquirySection.test.jsx src/App.test.jsx`** and verify failure because the component is not integrated.
- [ ] **Step 3: Implement `HomeInquirySection.jsx`** with controlled fields, accessible labels/status messages, privacy consent, honeypot/timing fields, and direct submission to `/api/home-inquiry`.
- [ ] **Step 4: Replace the old `.home-contact` markup in `src/App.jsx`** with the new component using existing `logo` and `warehouseImage` imports.
- [ ] **Step 5: Replace old `.home-contact` styles in `src/styles.css`** with the navy two-column reference layout, white form card, orange action button, inline contact icons, and stacked tablet/mobile rules.
- [ ] **Step 6: Update homepage assertions in `src/App.test.jsx`** to require the new heading, `sales@nisdon.com`, WhatsApp, telephone, address, and inquiry form.
- [ ] **Step 7: Run `pnpm vitest run src/components/HomeInquirySection.test.jsx src/App.test.jsx`** and verify the new UI tests pass.

### Task 3: Normalize public contact identity

**Files:**
- Modify: `src/data/siteContent.js`
- Modify: `src/components/FaqQuestionForm.jsx`
- Modify: `src/i18n/faqTranslations.js`
- Modify: affected tests under `src/`

**Interfaces:**
- Consumes: exact contact values from Global Constraints.
- Produces: consistent public email and phone links across HOME, Contact, FAQ fallbacks, and structured content.

- [ ] **Step 1: Write or update failing tests** that reject legacy `lisa@nisdon.com` and `lisa.nisdon@gmail.com` identifiers in public UI.
- [ ] **Step 2: Update default site content and FAQ fallback copy** to `sales@nisdon.com`, `+86 15653688833`, and the preserved full address.
- [ ] **Step 3: Run the affected test files** and verify they pass with no legacy public identifier assertions.

### Task 4: Full verification and production release

**Files:**
- Verify: all changed source and test files

**Interfaces:**
- Consumes: completed Tasks 1–3.
- Produces: tested production deployment at `https://nisdon.com`.

- [ ] **Step 1: Run `pnpm test -- --run`** and verify zero failing tests.
- [ ] **Step 2: Run `pnpm build`** and verify Vite exits successfully and emits the HOME inquiry component bundle.
- [ ] **Step 3: Deploy with `pnpm dlx vercel@latest deploy --prod --yes`** to the existing `nisdon` project.
- [ ] **Step 4: Verify the deployment reports `READY` and aliases `https://nisdon.com`**.

