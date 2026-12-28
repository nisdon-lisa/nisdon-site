# NISDON Home Page B2B Redesign

## Intent

Redesign only the public Home page into a premium English B2B safety-footwear presentation for overseas distributors, industrial buyers and OEM customers. The page should establish factory trust, explain sourcing capabilities and lead buyers toward an enquiry.

## Goals

- Deliver a full-screen video-led Hero with dark overlay, left-aligned positioning copy and two calls to action.
- Present factory strength, export solutions, selected work, sourcing capabilities and a full-screen contact close.
- Use NISDON navy, white and safety orange with restrained industrial typography and asymmetrical editorial layouts.
- Reuse verified product, factory, warehouse and exhibition assets from the supplied catalogue and project.
- Support desktop and mobile layouts, including the existing mobile navigation.

## Non-goals

- Do not alter navigation labels, routes, product order, product data, catalogue filters, product details or editor behavior.
- Do not add unsupported certification, capacity, export-country or customer-count claims. Unverified metrics remain visibly bracketed placeholders or use qualitative wording.
- Do not redesign non-Home routes.

## Chosen approach

Keep the existing React and Vite application and replace only `HomePage` presentation markup plus Home-specific CSS. Continue using existing navigation and content-store interfaces. The Hero uses a replaceable HTML video layer with an industrial image poster and graceful image fallback, allowing a real factory video to be dropped in later without changing the layout.

## Content structure

1. Full-screen Hero with procurement-focused headline and quote/capability actions.
2. Factory and solutions spread with company imagery, contact entry and non-invented proof points.
3. Selected work in large image-led cards using catalogue products and facility imagery.
4. Core sourcing capabilities covering OEM/ODM, quality control, lead-time planning and export support.
5. Full-screen contact close using the supplied email, WhatsApp and Gaomi address.

## Constraints

- React + Vite only; no new runtime dependency.
- Existing products and navigation remain functionally and visually intact outside Home-specific responsive adjustments.
- English-first copy with the existing language selector preserved.
- The first delivery must run locally and build successfully.
