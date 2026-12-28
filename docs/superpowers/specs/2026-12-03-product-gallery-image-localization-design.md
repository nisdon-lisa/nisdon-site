# Product Gallery Image Localization Design

## Objective

Localize every editorial caption embedded in product-detail gallery artwork into the website's eight supported languages: English, Chinese, Arabic, Vietnamese, German, Polish, Khmer, and Italian. Language changes must update the visible gallery artwork immediately while preserving the authenticity of the photographed products.

## Scope

- Apply to product-detail galleries only, including the primary gallery view, zoom lens, and thumbnails.
- Inventory every gallery asset referenced by catalogue data, not only assets whose filenames suggest text.
- Classify each referenced asset as `photo`, `localized`, or `physical-text-only`.
- Translate editorial headlines, feature labels, explanatory copy, and marketing callouts.
- Preserve physical product markings, brand marks, model numbers, certification marks, packaging labels, and incidental scene text.
- Pure photographs remain shared across all languages.
- Product detail prose and specifications are outside this feature unless already localized elsewhere.

## Chosen Approach

Use a deterministic overlay system. The original raster remains untouched. For each `localized` asset, a registry defines one or more percentage-based text regions, their visual treatment, and eight-language copy. The UI masks the source editorial text and renders the selected language in the same region. This avoids generating thousands of raster copies and prevents generative changes to the shoes.

The same artwork component is used for the primary image, zoom lens, and thumbnail so that all three representations stay synchronized. English is not assumed to be present in the source; English also receives an overlay when the original asset contains Chinese.

## Data Model

Create a focused gallery-localization registry keyed by source filename. Each entry contains:

- `classification`: `localized` for artwork requiring translated overlays.
- `regions`: ordered percentage-based rectangles.
- Each region's mask/background treatment, text alignment, typography scale, and eight-language strings.
- Optional `preserve` notes for physical markings close to the editorial region.

Maintain a separate inventory covering every referenced gallery filename. Validation must fail when a referenced asset is unclassified, when a `localized` asset lacks any supported language, or when a region lies outside the image bounds.

## Rendering

- `productGalleryImages(product, language)` attaches localized artwork metadata to each gallery item.
- A reusable `LocalizedGalleryArtwork` component renders the raster, mask regions, and translated text.
- Coordinates use percentages so overlays scale with responsive layouts and zoom.
- Arabic uses RTL direction and right-aware alignment; product numbers and certification tokens remain LTR.
- Long German, Polish, Khmer, and Vietnamese copy uses constrained line counts and per-region size variants rather than clipping.
- Overlay layers do not capture pointer events and do not interfere with zoom effects.

## Fallbacks

- Unsupported language codes normalize to English.
- A pure photo or physical-text-only asset renders unchanged.
- If a localized string is absent at runtime, render the region's neutral mask without borrowing copy from a different language. Build-time validation should make this case unreachable in production.
- Broken source images continue to use the existing catalogue fallback image and suppress overlays.

## Visual Rules

- Match each source asset's existing light, dark, orange, green, or technical-card treatment closely enough to look intentional.
- Prefer opaque or near-opaque masks that fully remove the previous editorial language.
- Do not cover the shoe, test apparatus, or meaningful safety demonstration.
- Keep brand/model text on the physical product unchanged.
- Thumbnails may simplify body copy but must never reveal the old editorial language.

## Verification

- Automated inventory tests cover all referenced gallery files and all eight languages.
- Resolver tests cover supported languages, unsupported-language normalization, photo passthrough, and missing-copy neutral masking.
- Component tests verify live language changes, Arabic direction, primary/thumbnail/zoom synchronization, and broken-image fallback.
- A visual audit visits every product with a gallery at desktop and mobile widths for all eight languages.
- Production verification confirms that changing the global language updates gallery artwork without navigation or reload.

## Non-Goals

- Translating text physically printed on a shoe or present naturally in a photographed factory scene.
- Replacing or regenerating product photography.
- Adding galleries to products that currently have none.
- Translating the rest of the product-detail data model as part of this feature.
