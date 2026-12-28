# NISHIDUN B2B Website — Design Specification

## Purpose

Create a responsive English marketing website for NISHIDUN Safety Shoes. The first release gives overseas B2B buyers a clear view of the brand, product directions, manufacturing presence, and an easy path to make contact. It is a local React + Vite preview; no publishing or form submission workflow is included in this release.

## Evidence and content boundaries

- Use the user-provided NISHIDUN logo, factory/warehouse photos, and exhibition photograph as supplied brand evidence.
- Use copy grounded in the knowledge base: safety footwear, product categories, application-led selection, and configurable/OEM-ODM discussion.
- Do not claim confirmed certifications, factory capacity, years in business, specific delivery times, physical address, email, phone number, or test performance unless the user later supplies the underlying facts.
- Render the supplied contact values as clearly marked replacement placeholders until the user confirms they are approved for public use.

## Audience and narrative

The audience is overseas distributors, workwear/PPE buyers, and companies sourcing safety footwear. The experience is a narrative sales surface: a strong industrial first impression, followed by proof of factory presence, categories and application needs, then a direct request-for-catalogue call to action.

## Visual direction

The page uses NISHIDUN blue with signal orange accents, black-blue panels, large editorial typography, and full-bleed operational imagery. Photo crops, oversized numbers, thin technical rules, and a dark contact ending create a more distinctive industrial editorial feel than a generic B2B template. The interface remains calm and legible, with motion kept to subtle reveal and hover treatments.

## Information architecture

One scrollable route contains:

1. **Hero / Home** — full viewport, atmospheric video-like background treatment using supplied imagery until a real video is provided; fixed brand navigation; left-aligned headline; primary “Get a Quote” and secondary “Explore Capabilities” CTAs.
2. **About / Manufacturing presence** — company story, supporting factory image, a clearly marked placeholder data strip, and an open invitation to discuss requirements.
3. **Solutions / Application Scenarios** — concise cards for industrial, logistics, electrical/static-sensitive, demanding outdoor/heat, and winter environments. These are selection conversations, not product compliance claims.
4. **Selected Projects** — large visual cards describing export-ready presentation, exhibition conversations, and shipment preparation without claiming named customers or completed projects.
5. **Product strengths** — cards for product direction, configuration dialogue, quality-focused workflow, and buyer communication. Wording stays within the verified material.
6. **News** — a compact editorial area indicating product and exhibition updates; starter items clearly read as content placeholders for future real news.
7. **Contact** — full-screen closing panel with CTA, supplied-but-unverified replacement placeholders for email, phone/WhatsApp, and address, plus navigation back to key anchors.

## Interaction and responsive behavior

- A fixed desktop navigation exposes Home, About Us, Products, Application Scenarios, Contact Us, and News; anchors scroll to the matching section. The primary CTA scrolls to contact.
- Desktop uses a horizontal navigation and multi-column grid.
- Mobile converts navigation to a menu trigger, stacks card layouts, preserves readable type and touch targets, and avoids horizontal overflow.
- Images are locally copied into the project and have descriptive alt text. Decorative layers are ignored by assistive technology.

## Technical architecture

- React + Vite with a single `App` component split into small presentational sections and a CSS stylesheet.
- Local assets stored under `src/assets`.
- No API, data store, authentication, analytics, contact-form transmission, or third-party dependency beyond the Vite/React base.
- A semantic HTML structure, mobile menu state, and `prefers-reduced-motion` handling provide the relevant accessibility baseline.

## Verification

- Run the Vite production build.
- Run the local development server and verify the served route has a successful HTTP response.
- Open the local preview and inspect desktop and mobile layouts before handoff.

## Deferred items

- Real background video.
- Verified contact details, certifications, factory figures, trade terms, product SKUs, and published news content.
- Additional routes such as product listings or individual product-detail pages.
