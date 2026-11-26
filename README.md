# Amritesh.dev portfolio
## Run
    npm install
    npm run dev        # http://localhost:5173
    npm run build && npm run preview
## Customise
- All content (links, skills, projects, timeline) lives in `src/data.js`. Empty project links show a "soon" placeholder.
- Add `public/resume.pdf` and replace the portrait block in `src/components/Hero.jsx` with `/portrait.jpg`.
## Contact form (Formspree)
1. Create a free form at formspree.io, copy its ID.
2. `cp .env.example .env` and set `VITE_FORMSPREE_ID=<id>` (also add it in your host's env settings).
## Deploy
- Netlify: build `npm run build`, publish `dist`. Or Vercel: Vite preset.
