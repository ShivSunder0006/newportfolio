# Portfolio

Personal portfolio of Shiv Sunder Pradhan: a React single-page app with a blog written in MDX.

**Stack:** React 19, Vite, Tailwind CSS, framer-motion (`LazyMotion`), MDX, Mermaid, EmailJS. Type is self-hosted via Fontsource (Archivo, Source Serif 4). Deployed on Netlify.

**Design:** one cobalt (`#3F48A7`, sampled from the portrait backdrop) on white, a single yellow `signal` accent used only for the attention arcs, focus rings and text selection. Tokens live in `tailwind.config.js`; shared classes (`.display`, `.eyebrow`, `.wrap`, `.link-draw`, `.btn-*`) in `src/index.css`.

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # serve the production build
npm run lint
```

## Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/). Create a `.env` file (git-ignored) and set the same keys in Netlify:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

## Editing content

All page content lives in `src/data/`: `projects.js`, `papers.js`, `experience.js`, `skills.js`, `certs.js`, `posts.js`, `links.js`. Each paper in `papers.js` names a `figure` (`resnet`, `attention` or `lora`), drawn as SVG in `src/components/figures/`.

`attention.json` holds the heatmap weights used in the blog post (BERT-base, one hand-picked head). It was produced offline with a small numpy forward pass and is not computed at runtime.

### Adding a blog post

1. Add `src/content/blog/<slug>.mdx`.
2. Add a matching entry (same `slug`) to `src/data/posts.js`.

MDX posts can use `<MermaidChart chart="..." />` and `<InteractiveHeatmap />`.

### Images

Use WebP, about 1200px wide at most, and keep each under ~100 KB.
