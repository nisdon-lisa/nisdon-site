# HOME Visual Audit

Audit date: 2026-12-22

## Scope

- Current HOME at `http://localhost:5192/`
- Desktop viewport: 1440 × 900
- Mobile viewport: 390 × 844
- Review focus: hierarchy, image proportions, section rhythm, responsive layout, floating controls, and visible accessibility risks

## Overall verdict

The HOME page has a convincing industrial B2B identity, strong navy/orange branding, and credible real-world factory/logistics imagery. The desktop hero is the strongest part of the page. The main weaknesses are mobile layout breakage in the factory section, excessive page length, oversized mobile headings, and persistent translation/WhatsApp controls covering content.

## Findings

### 1. Desktop hero — healthy

- Strong product focus, clear contrast, and a credible manufacturing tone.
- The headline, supporting copy, and two calls to action have a clear order.
- Keep the overall composition.
- Reduce or disable the large auto-open translation prompt because it obscures the product and catalogue counter.

### 2. Mobile hero — needs refinement

- The headline is too large for 390 px and parts of long words are visually cramped or clipped.
- Reduce the mobile heading size and slightly loosen the content width.
- Keep both CTA buttons full width, but reduce the vertical hero height so the first screen reaches the next section sooner.

### 3. Standards section — good content, too long on mobile

- Strong trust-building content and clear certification theme.
- The stacked standards cards create a long reading block before users reach company proof.
- Show the three most important standards first and place secondary standards behind “View all standards,” or use a compact two-column mobile grid where text still fits.

### 4. Factory section — critical mobile responsive issue

- The factory copy appears squeezed into a narrow right-side column with a large blank area on the left.
- On mobile, force the factory image and copy into a single full-width column.
- Preserve the entire factory image; do not crop it. Use natural aspect ratio and put the text immediately underneath.

### 5. Global supply and logistics — visually credible, needs tighter mobile rhythm

- The map graphic plus three real logistics photos communicates the supply story well.
- Captions are clear and there are no obvious black image bars in the accepted mobile screenshots.
- On mobile, keep the map full width, then make the three logistics photos a horizontal swipe row (about 78–84vw per card) instead of three full-width cards stacked vertically.

### 6. Product posters — keep, but reduce mobile height

- The two posters clearly distinguish lightweight and heavy-duty product directions.
- They are worth keeping because they create a direct product entry point.
- On mobile, present them as a horizontal two-card carousel rather than a long vertical stack. Keep the full image visible and retain the category CTA below each poster.

### 7. Capabilities story — strong assets, excessive total length

- The manufacturing, quality, customization, and exhibition assets are strong and credible.
- Six large narrative cards make the HOME page feel like several pages joined together.
- Keep three core HOME stages: Manufacturing, Quality Control, and Customization/Export. Move the remaining detailed stories to Factory Tour or About.
- On mobile, use compact cards or an accordion so users can scan before expanding.

### 8. Floating controls — needs correction

- Translation controls and WhatsApp repeatedly overlap headings, cards, and photos.
- Do not auto-open the translation prompt.
- Keep one WhatsApp control only, use a smaller 48–52 px button on mobile, and add safe spacing from the bottom/right edges.

## Priority order

1. Fix the mobile factory section responsive layout.
2. Stop the translation prompt from auto-opening and prevent floating controls from covering content.
3. Reduce mobile headline sizes and section spacing.
4. Convert logistics photos and product posters to mobile horizontal swipe rows.
5. Shorten the HOME capabilities narrative from six large stages to three summaries.

## Accessibility limits

The screenshots confirm contrast and visible overlap risks, but do not prove keyboard access, focus styling, semantic heading order, alternative text quality, or screen-reader behavior. Those require DOM and interaction testing.
