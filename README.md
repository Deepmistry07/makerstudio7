# Portfolio Maker

A two-page React app:

- **Resume Builder** — pick a resume layout, fill in your content, customize the design, then download a self-contained HTML file or print to PDF.
- **Portfolio Builder** — pick from 17 professional portfolio *website* templates (minimal, bold/dark, sidebar, editorial, gradient and showcase styles), fill in your content, customize the design, then download a self-contained HTML site or print to PDF.

A top navigation bar lets you switch between the two builders at any time — your data in each is kept separately.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
portfolio-maker/
├── index.html            # Vite entry HTML
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx            # React root
    ├── index.css           # Tailwind directives + print styles
    ├── App.jsx             # Top-level shell: nav bar + page switch
    ├── NavBar.jsx           # Global navigation between the two builders
    ├── ResumeBuilder.jsx    # Resume templates, forms, design panel, export
    └── PortfolioBuilder.jsx # Portfolio website templates, forms, design panel, export
```

## Deploy

The app is a static Vite build, deployable anywhere that serves static files.

- **Vercel**: import the repo — `vercel.json` is already configured (build `npm run build`, output `dist`).
- **Netlify**: import the repo — `netlify.toml` is already configured the same way.
- **Any static host** (GitHub Pages, S3/CloudFront, Cloudflare Pages, nginx): run `npm run build` and upload the contents of `dist/`. Since this is a single-page app, point unknown routes back to `index.html` (see the `rewrites`/`redirects` in `vercel.json`/`netlify.toml` for the exact rule).

## Notes

- Icons come from `lucide-react`.
- Styling is Tailwind CSS utility classes plus inline CSS variables for the live theme color.
- Portfolio templates are built from 7 structurally distinct layout archetypes (centered, split, dark/bold, sidebar, editorial, showcase, gradient), each tuned with light/dark mode, decorative shapes and a default color to produce 17 visually distinct, editable templates.
- "Download Website" / "Download HTML" serializes the current live preview into a standalone file (Tailwind loaded via CDN inside that exported file, so it renders correctly even outside this project).
- "Print / PDF" uses the browser's native print dialog, with print-only CSS in `index.css` so the preview doesn't get cut off.
