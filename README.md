# Pranav Anand - Portfolio

Personal portfolio for Pranav Anand, a Software Engineer working across .NET and Spring Boot applications, LLM and RAG systems, and end-to-end machine learning pipelines.

All content lives in `src/data/portfolio.ts` and mirrors `public/Pranav-Anand-Resume.pdf`. To update the site, edit that file and replace the PDF. The GitHub section loads repositories live from the GitHub API and falls back to a built-in snapshot.

## Stack

- Next.js App Router and TypeScript
- Custom CSS design system (dark and light themes)
- Interactive client components: animated signal canvas, skill-to-project filtering, experience tabs, live GitHub repo explorer
- Lucide icons
- Playwright browser verification
- GitHub Pages deployment

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run build
npm run test:visual
```

The visual test expects the development server at `http://localhost:3000`. It checks desktop and mobile overflow, images, navigation, the resume endpoint, and Gmail compose behavior.

## Deployment

Pushes to `main` build and deploy the static export through GitHub Actions. The production site is available at [pranavv01.github.io](https://pranavv01.github.io).

Netlify also builds every push as a mirror, using `netlify.toml` (build `npm run build`, publish `out`). The canonical URL stays on GitHub Pages.
