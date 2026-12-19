# Reda Heddad — Portfolio

An editorial portfolio for software engineering, applied AI, and empirical research.

## Stack

- React 19 + TypeScript
- Vite
- React Router
- Framer Motion
- Lucide icons
- Custom responsive CSS and inline SVG

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

## Structure

- `src/App.tsx`: routes, page composition, navigation, and motion
- `src/data.ts`: typed project and experience content
- `src/styles.css`: design tokens, responsive layout, and reduced-motion support

## Content notes

Project descriptions are deliberately scoped. Private work is described at a high level; research claims include their evaluation boundaries. Contact and profile links can be updated in `src/App.tsx`.

## Deployment

The project can be deployed to GitHub Pages, Vercel, or Netlify. For GitHub Pages under a repository subpath, configure Vite's `base` option to match the repository path before deploying.
