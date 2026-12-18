# Portfolio

Personal portfolio of Shiv Sunder Pradhan: a React single-page app with a blog written in MDX.

**Stack:** React 19, Vite, Tailwind CSS, framer-motion, react-three-fiber (hero starfield), MDX, Mermaid, EmailJS. Deployed on Netlify.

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

All page content lives in `src/data/`: `projects.js`, `papers.js`, `experience.jsx`, `skills.jsx`, `certs.jsx`, `posts.js`.

### Adding a blog post

1. Add `src/content/blog/<slug>.mdx`.
2. Add a matching entry (same `slug`) to `src/data/posts.js`.

MDX posts can use `<MermaidChart chart="..." />` and `<InteractiveHeatmap />`.

### Images

Use WebP, about 1200px wide at most, and keep each under ~100 KB.
