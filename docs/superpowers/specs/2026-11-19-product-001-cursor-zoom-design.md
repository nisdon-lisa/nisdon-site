# Product 001 Cursor Zoom Design

## Intent

Help desktop buyers inspect construction, materials, stitching, outsole details, and product-use presentation in the five Product 001 gallery images without opening another page or modal.

## Selected Approach

Use a clipped in-place zoom on the main gallery image. For gallery images 2–6, hovering the main image scales it to approximately 1.8× and updates the transform origin to the cursor position. Moving the pointer therefore reveals a magnified local area directly beneath it. Leaving the image resets the view.

## Approaches Considered

1. **Cursor-following in-place zoom — selected by the request.** Compact, immediate, and works inside the existing gallery.
2. Separate circular magnifier lens. More visually obvious but covers product details and adds interface clutter.
3. Fullscreen lightbox zoom. Useful for very large images but interrupts browsing and does not match the requested hover behavior.

## Constraints

- Apply zoom only to the five added scene/detail images, not the original clean product image.
- Keep thumbnails unchanged and clickable.
- Preserve image completeness when not hovering.
- Enable the effect only for devices with a precise mouse/trackpad pointer and hover support.
- Do not add dependencies, modal windows, click-to-zoom state, or formal-site deployment.
- Keep keyboard navigation and existing gallery behavior unchanged.

## Interaction Details

- The zoom center follows pointer coordinates within the displayed main-image frame.
- The image remains clipped to the current frame while enlarged.
- Cursor changes to a zoom indicator on eligible images.
- Pointer exit restores the center to 50% / 50% and the scale to normal.
- On touch devices the image remains static so vertical scrolling and thumbnail swiping are unaffected.

