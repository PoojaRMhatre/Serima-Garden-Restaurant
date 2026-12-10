# Serima Garden Restaurant — Premium Website Demo

A responsive multi-page hospitality website built with **HTML5, CSS3 and Vanilla JavaScript**.

## Pages
- `index.html` — Home
- `about.html` — About / story
- `menu.html` — Filterable sample menu
- `rooms.html` — Optional accommodation concept (not verified)
- `gallery.html` — Responsive gallery with lightbox
- `events.html` — Event enquiry categories
- `contact.html` — WhatsApp table reservation form and map placeholder

## Run locally
Open `index.html` in a browser, or use VS Code Live Server for a local preview.

## Important: configure before presenting as a live business website
Open `js/script.js` and update the `CONFIG` object:
- `whatsapp`: country code + verified WhatsApp number, digits only (example format: `919876543210`)
- `phoneDisplay`: verified phone number in display format
- `address`: exact verified business address
- `mapsEmbed`: verified Google Maps embed URL

Also replace all illustrative menu items and demo prices with the owner's approved menu, and replace stock photos with approved Serima photographs wherever possible.

## Accuracy notes
The Instagram profile was supplied as the brand reference, but Instagram content may not be accessible to automated review. This demo therefore uses a premium garden-hospitality visual direction without asserting unverified business facts.
- Menu dishes and prices are clearly illustrative.
- Accommodation is an optional demo page and must be removed/hidden unless confirmed by the owner.
- Event types are enquiry categories only; capacity, facilities and packages are not claimed.
- Opening hours, address and phone are placeholders.
- Testimonials are intentionally omitted rather than fabricated.
- Images are remote Unsplash image URLs and require an internet connection. Replace with licensed/owner-provided local assets for production.

## SEO and production checklist
- Update titles/descriptions with verified locality and business details.
- Add verified business information and LocalBusiness/Restaurant structured data only after confirmation.
- Add favicon and approved social preview image.
- Test WhatsApp number, forms, map, image loading and all navigation on mobile and desktop.
- Add privacy notice if collecting or processing customer details.
