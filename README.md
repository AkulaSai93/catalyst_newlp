# Catalyst Masterclass Landing Page

A Next.js landing page for the uGSOT Catalyst masterclass. The active event,
speaker, content and SEO details are maintained in `src/data/`.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the page.

## Available scripts

- `npm run dev` — start the development server
- `npm run lint` — run ESLint
- `npm run build` — create a production build
- `npm run start` — serve the production build

## Updating masterclass content

Edit `activeMasterclass` in `src/data/masterclass.ts` to update event dates,
speaker details, content, and SEO metadata. Footer content shared by every
masterclass page is in `src/data/site.ts`.

The hero artwork is `public/hero/hero-bg.jpg`. The line under the hero
description ("This masterclass is part of the uGSOT Catalyst programme…") is
fixed copy in `src/components/hero/Hero.tsx`, not a CMS field.
