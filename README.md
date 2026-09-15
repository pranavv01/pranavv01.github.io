# Pranav Anand - Portfolio

Personal portfolio for Pranav Anand, an AI Engineer working across applied machine learning, RAG systems, intelligent energy analytics, and accessible software.

## Stack

- Next.js App Router and TypeScript
- Tailwind CSS with a custom responsive design system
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
