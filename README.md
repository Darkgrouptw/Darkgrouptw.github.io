# Jin-Yang Lin — Personal Portfolio

Source code for [darkgrouptw.github.io](https://darkgrouptw.github.io/), built with React, TypeScript, Vite, Tailwind CSS, and a custom WebGL shader hero background.

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS 4 + Lucide Icons
- **Linting**: Oxlint
- **Deployment**: GitHub Actions -> GitHub Pages

## Development

```bash
npm ci
npm run dev      # Start local dev server
npm run lint     # Run Oxlint
npm run build    # Type-check and build production bundle
npm run preview  # Preview production build locally
```

## Content Data

Site content is driven by JSON files under `src/data/`:

- `src/data/profile.json` — Hero copy, skills matrix, and external links
- `src/data/experience.json` — Career and education timeline
- `src/data/portfolio.json` — Portfolio categories, project descriptions, and media links
