# Localized marketing posters

Run `node scripts/marketing-posters/render.mjs` after changing `copy.js` or a poster layout. The generator keeps the original photographic poster as a shared base and creates lightweight SVG variants for Chinese, Arabic, Vietnamese, German, Polish, Khmer, and Italian. English continues to use the approved source artwork.

The SVG masks cover the original English marketing copy and use browser-native text rendering. Review Arabic and Khmer in a browser after every wording or layout change.
