# Product 001 Image Gallery Design

## Intent

Make all six Product 001 images easy for overseas buyers to inspect without lengthening or crowding the product-detail page. The gallery should help customers understand the product appearance, usage scenarios, water-splash presentation, protective construction, and outsole pattern.

## Goals

- Keep the existing clean product image as the default main image.
- Add the five supplied Product 001 lifestyle/detail images as selectable thumbnails.
- Switch the large image immediately when a thumbnail is selected.
- Show the complete image without cropping the shoe, people, or important scene content.
- Use an orange active state consistent with the NISDON website palette.
- Keep the gallery keyboard-accessible and provide meaningful English alternative text.
- On mobile, keep thumbnails compact and horizontally scrollable.

## Non-goals

- Do not add these images to other products.
- Do not create a long image waterfall or repeat all images below the specifications.
- Do not add zoom, fullscreen lightbox, autoplay, or new dependencies in this iteration.
- Do not deploy to the formal website before review.

## Constraints

- Preserve the current React/Vite product-detail structure and existing main product image.
- Store the five supplied images as Product 001 assets inside the project.
- Preserve all existing product copy, specifications, size conversion, and enquiry behavior.
- Images use `object-fit: contain` so important content is not cut off.

## Approaches Considered

1. **Main image with selectable thumbnails — selected.** Compact, familiar to buyers, and fits the existing left-hand product media area.
2. Full-width image story below the specifications. Shows every image at once but creates excessive scrolling and weakens information hierarchy.
3. Thumbnails plus a repeated image grid. Offers maximum exposure but duplicates content and makes the page visually heavy.

## Selected Interaction

The gallery contains the original clean product image followed by the five supplied images in this order: clean product view, water-splash presentation, on-foot view, impact/puncture presentation, outsole/traction view, and outdoor-use view. Selecting a thumbnail updates the main image and its alternative text. The selected thumbnail receives an orange outline and `aria-current` state. On narrow screens, thumbnails remain in one horizontal scroll row.

