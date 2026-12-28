# Core Capability Navigation Implementation Plan

**Goal:** Restyle the existing capability summary as a compact dark, icon-led navigation module.

**Architecture:** Keep the current translated capability data, add stable IDs to the detailed stories, and render the four summary cards as anchor links with inline SVG icons. Update only the homepage markup, CSS, and focused tests.

**Spec:** `docs/superpowers/specs/2026-11-14-core-capability-navigation-design.md`

1. Add failing homepage tests for the dark module, four accessible links, unique icons, and target story IDs.
2. Add story IDs and a dependency-free `CapabilityIcon` renderer in `src/App.jsx`.
3. Replace summary articles with semantic anchor cards.
4. Restyle `.capability-section` and `.capability-grid` for the navy/orange compact design and mobile behavior.
5. Run focused tests, full suite, production build, and localhost availability check.
