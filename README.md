# Cafe Le Concept — Website

Static website for Cafe Le Concept, a specialty coffee & breakfast café in Sololaki, Tbilisi.
Built with plain HTML/CSS/JS — no build step — so it deploys directly on GitHub Pages.

## Structure

- `index.html` — main landing page (hero, highlights, menu preview, about, gallery, reviews, location, Instagram)
- `menu.html` — full menu page
- `css/style.css` — all styles (palette & fonts per `WEBSITE-DESIGN.md`)
- `js/main.js` — scroll fade-in effect
- `images/` — placeholder SVGs; **swap these for real photos** (keep the same filenames, or update the `src` attributes)
- `WEBSITE-DESIGN.md` — full design, copy, and conversion strategy document

## Enabling GitHub Pages

1. Repo **Settings → Pages**
2. Source: **Deploy from a branch**
3. Pick the branch (and `/ (root)` folder) → Save
4. The site appears at `https://<username>.github.io/Cafe-Le-Concept/`

## Before going live — search for `TODO` in the HTML

- Replace the Google Maps links/embed with the café's exact listing
- Add the real street address and phone number (currently placeholders)
- Point Instagram links at the real profile
- Replace `images/*.svg` placeholders with real photos (WebP, hero ≤200KB)
- Update the WhatsApp reservation number in the "Reserve a Table" button
