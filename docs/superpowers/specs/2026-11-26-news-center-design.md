# NISDON News Center Design

## Intent

Replace the current three static News cards with a credible, professional safety-footwear knowledge and company-update center. The first release should build buyer confidence and search visibility without inventing customer projects, certifications, exhibitions, order volumes, or company events.

## Goals

- Present NISDON as a knowledgeable safety-footwear sourcing partner.
- Give international buyers useful, evergreen guidance before they enquire.
- Support a featured story, category filtering, article cards, and full article reading pages.
- Make articles easy to replace or extend later from a central content file.
- Preserve the site's existing industrial visual language: dark navy, warm orange, off-white backgrounds, condensed display headings, strong borders, and real factory/product photography.
- Work responsively across desktop and mobile and retain the site's language selector and global navigation.

## Non-goals

- No public comments, customer accounts, subscriptions, or external CMS in this release.
- No fabricated customer case studies, named partnerships, test results, certifications, exhibitions, or dated company achievements.
- No claim that general educational guidance replaces order-specific technical confirmation.

## Content Approach

The first release uses six English evergreen articles:

1. How to choose safety footwear for different work environments.
2. Steel toe caps vs composite toe caps.
3. Choosing between PU, rubber, and EVA outsoles.
4. A practical OEM/ODM safety-footwear sampling workflow.
5. What buyers should review before pre-shipment inspection.
6. Information to prepare before requesting a safety-footwear quotation.

Each article includes a category, editorial date, reading time, short summary, hero image, structured body sections, a practical buyer checklist or takeaway, and a contact call to action. Copy stays factual and general. Technical statements use careful language and remind buyers to confirm the exact product construction, test basis, standard, and destination-market requirements.

## Information Architecture

### News index `/news`

- Editorial hero with title and concise buyer-focused introduction.
- Featured article with large existing product/factory image, category, date, reading time, title, summary, and `Read article` action.
- Category controls: `All`, `Product Selection`, `Materials & Construction`, `OEM / ODM`, `Quality & Inspection`, and `Buyer Guides`.
- Responsive article grid with five remaining stories.
- Bottom contact banner leading to `/contact`.

### Article detail `/news/:slug`

- Back-to-news action and article metadata.
- Large title, standfirst, and relevant existing image.
- Readable article body with headings and short paragraphs.
- Highlighted buyer checklist or practical takeaway.
- Related articles.
- Contact call to action.

Unknown article slugs fall back to the News index rather than displaying a broken page.

## Interaction And Accessibility

- Category controls are real buttons with a visible active state and accessible pressed state.
- Article cards and actions navigate without full page reloads using the existing site router.
- All images have meaningful alternative text.
- Keyboard focus is visible.
- Mobile layouts stack cleanly and avoid oversized headings or horizontal overflow.

## Data And Editing

Article data lives in one dedicated source module rather than being embedded throughout page markup. This keeps titles, summaries, dates, images, article sections, and categories straightforward to update later. The current visual browser editor is not extended in this release; adding News editing controls can be a separate project.

## Approaches Considered

1. **Professional magazine layout — selected.** Best balance of authority, buyer education, visual quality, and future search value.
2. **Company-news timeline.** Better for frequent verified events, launches, and exhibitions, but the current factual content supply is too limited.
3. **Simple blog list.** Faster and smaller, but weaker hierarchy and less consistent with NISDON's premium industrial presentation.

## Constraints And Builder Calls

- Reuse relevant images already in the repository; do not manufacture fake event or customer imagery.
- Use the existing React/Vite app and lightweight path router.
- Keep the initial article interface in English. Existing global navigation continues to translate; article localization can be added after factual English content is approved.
- Dates are editorial publication dates for the educational articles, not claims about external events.
- The implementation requires regression tests for the News index, filtering, article navigation, article detail content, and retired static-card copy.

