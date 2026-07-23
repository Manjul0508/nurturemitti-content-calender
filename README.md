# Nurture Mitti — Monthly Content Direction

A premium, responsive monthly content calendar for Nurture Mitti, presented by MSUVACH Creative Catalyst.

## Calendar period

**24 July 2026 to 23 August 2026**

The calendar is intentionally organised week-wise rather than by fixed posting dates. This lets the team adjust publishing around approvals, product availability, and current trends.

## Project files

- `index.html` — page structure and all content
- `styles.css` — responsive layout, visual system, motion, and print styling
- `script.js` — mobile navigation, accordion behaviour, reveal effects, active navigation, and print action

## Run locally

No build tools or dependencies are required. Open `index.html` directly in a browser, or serve the folder with any simple static server.

For example, with Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish on GitHub Pages

1. Push these files to a GitHub repository.
2. Open **Settings → Pages** in the repository.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing these files and the `/ (root)` folder.
5. Save and wait for the GitHub Pages URL to become available.

## Print or save as PDF

Use the **Print / PDF** button in the sticky navigation or the **Save as PDF** button near the bottom. The site includes dedicated A4 print styling and automatically expands all weekly content for export.

## Notes

- The page uses only HTML, CSS, and vanilla JavaScript.
- Decorative product and botanical artwork is built with CSS and inline SVG, so there are no image downloads.
- Google Fonts are used for premium typography, with system fallbacks if fonts are unavailable.
- Animations respect the operating system’s reduced-motion preference.
