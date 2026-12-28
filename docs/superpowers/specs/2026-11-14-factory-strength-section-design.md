# Factory Strength Section Redesign

## Intent

Strengthen the homepage company-introduction module so international buyers can immediately perceive NISDON as an established safety-footwear manufacturing and export-support partner. Preserve the supplied factory image in full rather than cropping away the wider facility, loading area, and logistics vehicles.

## Goals

- Present the full 16:9 factory panorama as the visual focus of the module.
- Expand the company introduction with verified information already present elsewhere on the website.
- Create a clear narrative from company location and buyer focus through sampling, production coordination, quality alignment, packaging, and shipment preparation.
- Preserve the existing dark navy and orange visual system, eight-language support, RTL behavior, and responsive layout.

## Non-goals and constraints

- Do not invent factory size, annual output, employee count, certifications, customer names, or other unverified claims.
- Do not modify the supplied factory image or add artificial buildings, people, or vehicles.
- Do not create a second competing company-introduction section.

## Approaches considered

1. **Full-width panorama with information panel — selected.** A complete 16:9 factory image spans the top of the module. A dark information band below contains the expanded introduction, CTA, and three concise proof points. This preserves the photograph and gives the strongest sense of scale.
2. **70/30 split layout.** Keeps the existing side-by-side structure but enlarges the image. More compact, but leaves limited room for meaningful company information.
3. **Image background with overlaid copy.** Visually dramatic, but text would obscure facility details and become difficult to manage across eight languages.

## Selected design

- Use a full-width dark navy section with restrained grid texture and orange accent line.
- Display the factory image at its native 16:9 ratio using `width: 100%`, `height: auto`, and no crop.
- Keep the Gaomi · Shandong · China location badge over the lower image edge without covering important building details.
- Place the introduction below the image in two columns on desktop: headline/CTA on the left and detailed company copy on the right.
- Use two concise paragraphs rather than one long block. Explain that NISDON supports overseas importers, distributors, industrial buyers, and OEM brands from catalogue selection and requirement review through sampling, manufacturing coordination, quality alignment, packaging, and shipment preparation.
- Retain three proof items, but phrase them as verified service strengths rather than unsupported scale claims: catalogue selection, OEM/ODM coordination, and export-focused support.
- Stack image, copy, and proof points vertically on smaller screens while preserving the full photograph.

## Validation

- Add/update tests for the full-width company module, expanded copy structure, and responsive-safe image class.
- Run the complete Vitest suite and production build.
- Confirm the local preview responds successfully.
