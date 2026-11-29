# antoinejamme.github.io

Personal site of Antoine Jamme: mechanical engineer (semiconductor automation, robotics hardware) and co-founder of OMGrab Inc.

Live at **https://antoinejamme.github.io**

## How it's built

Hand-written static site, no framework, no build step. GitHub Pages serves the files as-is (`.nojekyll` turns off Jekyll).

| File | What it is |
| --- | --- |
| `index.html` | The whole site: hero, profile, work, experience, publications, contact |
| `styles.css` | All styles. Light mode is a drawing sheet, dark mode is a blueprint. Includes a print stylesheet that turns the page into a CV |
| `script.js` | Small extras: nav highlighting, scroll reveals, cursor coordinates, print button |
| `images/` | Photos and favicons |
| `404.html` | Not-found page |
| `cv/`, `portfolio/`, `publications/`, ... | Redirects from the old template's URLs to the matching section |

## Editing

- **Add a project:** copy one `<details class="part">` block in the Work section of `index.html`, give it a new `id`, bump the item number and the "6 items" count.
- **Add a job or publication:** copy an `<li>` in the timeline or the `<article class="pub">` block.
- **Preview locally:** `python -m http.server` in this folder, then open http://localhost:8000.
