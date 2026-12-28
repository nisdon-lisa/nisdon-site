# HOME Inquiry Section Redesign

## Intent

Replace the current HOME closing CTA with a conversion-focused NISDON inquiry section based on the supplied reference: brand and contact information on the left, a directly submittable inquiry form on the right.

## Goals

- Use the existing NISDON logo and company identity throughout.
- Update the public contact details to `sales@nisdon.com` and `+86 15653688833` for both WhatsApp and telephone.
- Preserve the existing address: `No. 5, 2603, Shuguang Road (North), Gaomi City, Shandong, China`.
- Let buyers submit an inquiry directly from HOME without navigating away.
- Keep the Contact page available as a secondary route.
- Provide clear success, validation, and delivery-failure states while retaining entered data after a failed submission.

## Layout and content

- Dark navy full-width section with subtle technical line decoration and NISDON orange/blue accents.
- Left column: NISDON logo/company lockup, “Start an inquiry” kicker, strong safety-footwear-specific heading, short sourcing guidance, clickable email, WhatsApp, phone and address.
- Right column: white form card with work email, product interest, destination market, expected quantity and requirements. The submit button uses the existing orange action style.
- Desktop uses a two-column layout; tablet/mobile stacks the content with accessible 16px-or-larger form text.

## Form behavior

- Submit through the existing server-side Resend email pipeline, adapted for HOME inquiries and delivered to `sales@nisdon.com`.
- Validate required fields and email format client-side and server-side.
- Include bot protection already used by the FAQ form: honeypot, submission timing, payload allow-list and size limits.
- On success, clear the form and show a confirmation message.
- On failure, keep all entered values and show clickable `sales@nisdon.com` and WhatsApp fallbacks.

## Approaches considered

1. **Direct HOME form plus Contact fallback — selected.** Shortest conversion path and closest to the reference while retaining the existing Contact route.
2. CTA-only redirect to Contact. Simpler, but adds an extra step and does not match the supplied reference.
3. Visual-only form using `mailto:`. Looks similar but has unreliable submission behavior and weak validation.

## Non-goals

- No changes to the rest of the homepage journey.
- No CRM integration or file uploads in this pass.
- No replacement of the existing factory photograph unless needed for responsive cropping.

