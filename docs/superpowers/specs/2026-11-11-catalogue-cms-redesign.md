# NISDON Catalogue CMS Redesign

## Intent

Rebuild the existing NISDON website around the 2026 PowerPoint catalogue. The public product catalogue must follow the catalogue order from 001 through 207 and use the product images and specifications embedded in that source file. The site should look like a professional export-oriented B2B safety-footwear website and remain easy for the owner to update without editing React components.

## Goals

- Import all 207 catalogue slots in exact numeric order, including clearly marked editable placeholders where the catalogue itself contains an open slot.
- Replace the previous mixed product library with the images embedded in the supplied catalogue.
- Provide useful product filtering based on catalogue-listed functions and outsole materials.
- Add a browser-based editor for product fields, categories, page copy, and key site images.
- Store edits locally in the browser and support JSON export/import for backup and transfer.
- Preserve responsive layouts, three-language navigation, accessible interactions, and the existing enquiry flow.

## Non-goals

- No multi-user cloud CMS, database, customer login, or server-side authentication in this iteration.
- No unsupported certification claims. Catalogue wording is presented as catalogue-listed configuration and should be confirmed for an order.
- No attempt to edit the source PowerPoint.

## Anti-goals

- Do not hard-code 207 products into JSX.
- Do not rename or reorder catalogue numbers based on filenames or visual guesses.
- Do not hide the three open product slots. They remain visible and editable so the owner can replace them.
- Do not make the editor depend on development tools.

## Chosen approach

Use the existing React/Vite site and add a lightweight local CMS layer. A generated JSON catalogue is the canonical default dataset. Catalogue media is extracted to stable numbered asset filenames. The editor stores metadata and replacement images in browser storage, overlays those edits on the defaults, and can export or import a portable JSON backup.

This approach gives the owner immediate visual editing without adding hosting infrastructure. It trades cross-device automatic synchronization for simplicity; exported backups are the transfer mechanism.

## Experience

The public catalogue uses a clear product finder with search, function filters, outsole filters, result count, and pagination. Cards show catalogue number, product image, function, outsole, and size. Product detail pages use the same ordered dataset and make catalogue provenance clear.

The editor lives at `/editor`. On first use, the owner creates a local passphrase. The editor provides three work areas:

1. Products: search by catalogue number, edit specifications and category tags, replace an image, reset a product, and reorder only through its catalogue number.
2. Categories: edit labels and visibility for the filter taxonomy.
3. Site content: edit the principal homepage copy, contact details, and key visual assets.

The editor autosaves on the current device. Export creates a JSON backup containing content overrides and replacement images. Import validates the schema before replacing the local draft.

## Constraints

- Source catalogue: `E:/桌面/更改版本中.pptx`, 32 slides; product slides 9–31 contain 207 ordered product positions.
- Product numbers remain three digits, `001` through `207`.
- The catalogue contains open product slots at 135, 144, and 153; these must be editable placeholders.
- The implementation remains compatible with the current Vite and React stack.
- A static deployment must continue to work without a backend.

