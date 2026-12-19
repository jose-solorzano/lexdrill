# LexDrill launch site

Public launch page and press kit for **LexDrill**, a Windows app for deliberate verbal-fluency practice.

- **Live site:** https://jose-solorzano.github.io/lexdrill/
- **Español:** https://jose-solorzano.github.io/lexdrill/es/
- **Press kit:** https://jose-solorzano.github.io/lexdrill/press/
- **Microsoft Store:** https://apps.microsoft.com/detail/9NDL798S3SNM

## What is here

| Path | Purpose |
| --- | --- |
| `index.html` | English landing page |
| `es/index.html` | Spanish landing page |
| `press/index.html` | Press kit with facts, downloadable art, screenshots and brand guidance |
| `privacy/index.html` | Public privacy policy |
| `styles.css`, `app.js` | Hand-written styles and small progressive enhancements; no build step or third-party scripts |
| `assets/` | Approved Store screenshots, logos, generated social cards, QR code and the press-kit ZIP |
| `sitemap.xml`, `robots.txt`, `.nojekyll` | GitHub Pages and search indexing metadata |

## Local preview

Open `index.html` in a browser, or run a small local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000/`.

## Publishing

This folder is the root of the public `jose-solorzano/lexdrill` repository and is served by GitHub Pages from the `main` branch. Relative links are used throughout so the site works at the `/lexdrill/` project path. `404.html` uses `/lexdrill/` absolute paths because GitHub Pages can serve it from any missing route.

## Editing notes

- Keep product claims within the approved facts: six timed drills, Retrieval Deck, process-focused review, English and Spanish, offline, no account/ads/tracking, free on Microsoft Store. LexDrill is a practice tool, not a diagnostic or medical tool.
- Store links use the canonical product ID `9NDL798S3SNM`.
- Screenshots are real captures from the current Windows Release build using demo data. Do not present demo numbers as benchmarks or user results.
- When changing the social artwork or copy, regenerate the press-kit ZIP so the one-click download stays in sync.
- Public enquiries are directed to this repository's issue tracker. Never post practice data or other sensitive information in a public issue.

The site and campaign artwork were produced for the December 2026 Microsoft Store launch. © 2026 Mark's Software.
