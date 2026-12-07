# AIRIS landing page

Bilingual (Arabic RTL / English LTR) landing page for AIRIS Integrated HVAC Solutions.
Static site: `index.html`, `styles.css`, `script.js`, `config.js`. No build step.

## 1. Set the WhatsApp number (required)

Open `config.js` and fill in:

```js
window.AIRIS_CONFIG = {
  whatsapp: "201012345678",      // international format, digits only
  phoneDisplay: "+20 101 234 5678" // optional, shown on the page
};
```

Until `whatsapp` is set, the WhatsApp buttons scroll to the request form and the form shows a
"number not set" message instead of sending.

## 2. How the request form works

There is no server. When a visitor submits the form, WhatsApp opens (new tab) with a ready message
containing name, phone, service and project location. The visitor has to press send in WhatsApp.
If you later want requests to arrive without that step, add a form service (for example Formspree
or Web3Forms) and post the form to it.

## 3. Publish with GitHub Pages

1. Repository **Settings > Pages**.
2. Source: **Deploy from a branch**. Branch: `main`, folder: `/ (root)`. Save.
3. After a minute the site is at `https://<username>.github.io/<repository>/`.

GitHub Pages on a free account publishes from public repositories only (check your plan).
The `.nojekyll` file is already included.

## 4. Custom domain (later)

In **Settings > Pages > Custom domain** enter the domain, then update the `og:image` URL in
`index.html` to the new address.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure (Arabic text by default) |
| `styles.css` | All styling, logical properties for RTL/LTR |
| `script.js` | Texts for both languages, language switch, form, hero count-down |
| `config.js` | The only file to edit for contact details |
| `assets/` | Logo, favicon, social preview image |

## Notes

- Tailwind was not used: it could not be built or tested in the environment this was written in, and the
  Tailwind CDN is meant for prototyping only. The CSS is plain and can be migrated later.
- Fonts (Readex Pro, IBM Plex Sans Arabic) load from Google Fonts; the page falls back to system fonts.
- The "Fire systems" row is marked "Coming soon". Edit `svc4_*` in `script.js` (and the Arabic text in
  `index.html`) when the service is active.
- Hero temperatures (38 outside, 24 inside) are an illustration, not a performance claim.
