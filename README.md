# Ahmed Achour – Portfolio

Personal portfolio of Ahmed Achour, B.Sc. Geotechnologie (TU Berlin), focusing on geothermal energy and engineering geology.
It shows his bachelor thesis (QGIS, GHEtool, FEFLOW), an engineering geology site investigation, three geological maps and lab work.

- German at `/`, English at `/en/`
- Static site built with [Astro](https://astro.build): plain HTML and CSS, plus about 3 KB of JavaScript for the menu and the image lightbox
- Fonts are self-hosted (no Google Fonts requests, which matters under GDPR)
- Light and dark mode follow the visitor's system setting

## Run locally

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev        # http://localhost:4321/portfolio/
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ locally
```

## Edit the content

| What | Where |
| --- | --- |
| All text, German and English | `src/content.ts` |
| Email, phone, CV download, profile links | `src/config.ts` |
| Images | `public/img/` |
| Layout and styles | `src/components/`, `src/layouts/`, `src/styles/global.css` |

Every fact on the site comes from Ahmed's CV and his project reports. Keep it that way when editing.

### CV download

The CVs are built from LaTeX sources in `cv/` with [Tectonic](https://tectonic-typesetting.github.io):

```bash
cd cv
tectonic -X compile lebenslauf_de.tex && cp lebenslauf_de.pdf ../public/Lebenslauf_Ahmed_Achour.pdf
tectonic -X compile cv_en.tex && cp cv_en.pdf ../public/CV_Ahmed_Achour.pdf
```

`cv/lebenslauf_de.tex` is a copy of `resume-match/ahmed-cv/lebenslauf_de.tex` with the portfolio and LinkedIn links added to the header. `cv/cv_en.tex` is its English translation.

### Privacy

- `assets/raw/` holds the original screenshots. Some show the Matrikelnummer, so the folder is git-ignored and never published. Only the cleaned copies in `public/img/` go online.
- Anything in `src/config.ts` is public once the repository is public, even when its `show…` flag is off.

## Publish on GitHub Pages

The repository is https://github.com/Ahmedachour000/portfolio.

1. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions** (one-time).
2. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and deploys the site. You can also start it from the **Actions** tab.
3. The site is served at https://ahmedachour000.github.io/portfolio/.

The workflow reads the site URL and base path from the repository, so renaming the repository needs no code change.
A repository named `<user>.github.io` is served at the domain root.

To use a custom domain, add it under **Settings → Pages → Custom domain**. Then put a `public/CNAME` file containing the domain and push again.
