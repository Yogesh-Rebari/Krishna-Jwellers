# Ashapura Abharana Jewellers — Static Website

A small, static brochure website for Ashapura Abharana Jewellers (Bengaluru). Mobile-first, accessible, and optimized for basic SEO/social previews. This repo contains the site HTML, CSS and JavaScript and is ready to deploy as a static site (for example, on Vercel).

Contents
- `index.html` — main page and markup, meta tags, and JSON-LD structured data.
- `CSS/style.css` — site styles, responsive utilities and safe-area handling.
- `JavaScript/main.js` — interactivity (hero slider, gallery grid, mobile nav, contact form validation).
- `Images/` — project images referenced by the page.
- `favicon.svg` — site favicon (AA monogram).
- `vercel.json` — Vercel configuration (cache headers + security headers).

Quick local preview

Option A — Python (works without Node):

```powershell
# from the project root
python -m http.server 8080
# then open http://localhost:8080 in your browser
```

Option B — Node (if you prefer npm):

```powershell
# from the project root (requires Node.js and npm installed)
# install a simple static server (one-time):
npm install -g serve
# run the server:
serve -s . -l 8080
# then open http://localhost:8080
```

SEO & Social previews
- Meta description, canonical and Open Graph / Twitter meta tags are present in the `<head>` of `index.html`.
- JSON-LD LocalBusiness schema is included for search engines (update address/opening hours as needed).
- If you deploy to a public domain, consider replacing root-relative image paths (e.g. `/Images/img01.jpg.jpeg`) with absolute URLs for more consistent social previews: `https://yourdomain.com/Images/img01.jpg.jpeg`.

Favicons
- Current favicon is `favicon.svg` at project root and is referenced from `index.html`.
- For best compatibility add a 32x32 PNG and a `favicon.ico` if you need support for older browsers and email clients.

Vercel notes
- `vercel.json` sets `outputDirectory: "."` so static files will be served from the repo root — no build step is required.
- Cache-control headers are configured for `Images/` (long-lived, immutable) and `CSS/` (shorter cache). If you change images or CSS and want clients to refresh, update filenames or cache rules.
- Security headers `X-Content-Type-Options` and `X-Frame-Options` are already configured in `vercel.json`.

Editing developer credit
- The developer credit was added to the footer in `index.html`. To edit the text or link, update the `.developer-credit` block in the footer.
- Styling is in `CSS/style.css` under the `.developer-credit` selector.

Accessibility & performance tips
- Images use `loading="lazy"` where appropriate.
- The site accounts for safe-area insets and mobile viewport height with CSS variables and a small JavaScript fix (`--vh`).
- Run Lighthouse (in Chrome DevTools) and follow suggestions for further improvements.

Contact / Developer
- Developer credit in footer: Yogesh Rebari — https://yogesh-rebari.github.io/Personal-Portfolio/
- To request further updates (icons, sitemap.xml, sitemap generation, absolute social image URLs, or PNG/ICO favicons) open an issue or reply here with the changes you want.

---

Small license note: this repository contains site assets and content for Ashapura Abharana Jewellers. Ensure you have rights to publish the images before deploying publicly.
