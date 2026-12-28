# NISHIDUN B2B Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive English React and Vite presentation website that introduces NISHIDUN safety footwear to overseas B2B buyers.

**Architecture:** A single React page supplies semantic, anchored sections for the buyer journey. Presentation data lives alongside the page; CSS defines the industrial editorial system, responsive grid changes, reduced-motion support, and the mobile navigation state is held in React.

**Tech Stack:** React, Vite, CSS, supplied PNG assets, Vitest and Testing Library.

**Spec:** `docs/superpowers/specs/2026-09-20-nishidun-b2b-site-design.md`

## Global Constraints

- Use supplied NISHIDUN identity and photography; never claim unverified certificates, capacity, timing, address, phone, or email.
- Build exactly one responsive route with a functional anchor navigation and mobile menu.
- Use React plus Vite with local assets under `src/assets`.
- Make the first release local-preview ready; do not add a submission workflow, API, storage, authentication, or analytics.
- Provide a hero video treatment with a supplied-image fallback until the client provides a video asset.

## Review Focus

- At 375px wide, the navigation must not create horizontal scrolling and the menu must expose all links.
- Every primary navigation link must point to a matching existing section ID.
- Placeholder contact content must remain visibly marked as placeholder text.
- All supplied photography must have non-empty, meaningful alt text.
- Reduced-motion users must not receive decorative continuous animation.

### Task 1: Bootstrap the Vite application and brand assets

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles.css`, `src/assets/*`, `src/test/setup.js`, `src/App.test.jsx`

**Interfaces:**
- Produces: `App`, a default React component rendered by `src/main.jsx`.

- [ ] **Step 1: Write a failing page-shell test**

```jsx
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the NISHIDUN brand and buyer navigation', () => {
  render(<App />);
  expect(screen.getByRole('navigation')).toBeInTheDocument();
  expect(screen.getByText('NISHIDUN')).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the application source does not yet exist.

- [ ] **Step 3: Add the Vite and test configuration, then implement the smallest page shell**

```jsx
export default function App() {
  return <nav aria-label="Primary"><span>NISHIDUN</span></nav>;
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- --run`
Expected: PASS.

### Task 2: Implement the full buyer narrative and navigation

**Files:**
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: `App` from Task 1.
- Produces: anchors with IDs `home`, `about`, `products`, `applications`, `projects`, `news`, and `contact`.

- [ ] **Step 1: Write a failing content-and-navigation test**

```jsx
test('links the primary menu to all main sections', () => {
  render(<App />);
  ['Home', 'About Us', 'Products', 'Application Scenarios', 'Contact Us', 'News']
    .forEach((name) => expect(screen.getByRole('link', { name })).toBeInTheDocument());
  expect(document.getElementById('contact')).not.toBeNull();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the main buyer sections have not been authored.

- [ ] **Step 3: Implement semantic sections and accurate provisional copy**

```jsx
<section id="applications" aria-labelledby="applications-title">
  <p className="eyebrow">Application scenarios</p>
  <h2 id="applications-title">Choose protection around the work environment.</h2>
</section>
```

Include hero, about/factory proof, application scenarios, selected projects, product strengths, news, and full-height contact closing section. Mark all contact values `To be confirmed`.

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- --run`
Expected: PASS.

### Task 3: Apply industrial art direction and responsive behavior

**Files:**
- Modify: `src/styles.css`
- Modify: `src/App.jsx`
- Modify: `src/App.test.jsx`

**Interfaces:**
- Consumes: section IDs and content from Task 2.
- Produces: desktop and mobile layout rules, a mobile menu control, accessible image descriptions.

- [ ] **Step 1: Write a failing mobile-menu accessibility test**

```jsx
test('opens the mobile navigation when its button is activated', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: /open menu/i }));
  expect(screen.getByRole('link', { name: 'Application Scenarios' })).toBeVisible();
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test -- --run`
Expected: FAIL because the menu control does not exist.

- [ ] **Step 3: Add the responsive visual system and menu state**

```jsx
const [menuOpen, setMenuOpen] = useState(false);
<button aria-expanded={menuOpen} aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)} />
```

Use NISHIDUN blue and signal orange, image overlays, technical dividers, clear 16px-plus body copy, 44px touch targets, and a `prefers-reduced-motion` CSS rule.

- [ ] **Step 4: Run the test to verify it passes**

Run: `npm test -- --run`
Expected: PASS.

### Task 4: Build and browser-verify the site

**Files:**
- Verify: production output only; no source edits expected.

- [ ] **Step 1: Run the complete test suite**

Run: `npm test -- --run`
Expected: PASS with no failed tests.

- [ ] **Step 2: Build production assets**

Run: `npm run build`
Expected: Vite completes and writes `dist/`.

- [ ] **Step 3: Start the local preview and inspect desktop and mobile renderings**

Run: `npm run dev -- --host 127.0.0.1`
Expected: the home page loads without an error overlay; navigation, hero CTA, cards, and contact section are visible.

- [ ] **Step 4: Confirm responsive and accessibility baselines**

Check 1440px and 375px widths, anchor navigation, menu operation, readable image alt text, and reduced-motion styles.
