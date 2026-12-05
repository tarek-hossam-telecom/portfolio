# Tarek Hossam portfolio - standalone package

Static site. No build step, no server code, no external service needed.

## Files
- `index.html`  - the layout (sections, case-study overlay). You normally don't edit this.
- `content.js`  - **all text, prices, projects, contact cards and QRs live here.** Edit this.
- `app.js`      - reads content.js and fills the page. You don't edit this.
- `styles.css`  - the design.
- `public/assets/` - photos, project screenshots, the two payment QR images.
- `dental/` - the dental-clinic sample site, served at `/dental/` (its own `index.html`).
- `دليل-التعديل.md` - short Arabic guide for editing.

## Hosting it
Upload the whole folder as-is to any static host (Netlify, Vercel, GitHub Pages,
Cloudflare Pages, cPanel, or any shared host). No configuration needed.
Paths are relative, so it also opens straight from a folder by double-clicking
`index.html`.

## Notes
- Fonts (DM Sans, Tajawal) load from Google Fonts. With no internet the page
  falls back to system fonts and still works.
- English is the default language; the AR / EN button in the header switches.
- Case studies open in an overlay with the URLs `#amazo`, `#z-level`,
  `#samples`, `#dental`.
