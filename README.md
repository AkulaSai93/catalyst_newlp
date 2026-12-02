# Catalyst Masterclass Landing Page

A Next.js landing page for the uGSOT Catalyst masterclass. The active event,
speaker, agenda, FAQs, and SEO details are maintained in `src/data/`.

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
speaker details, content, and SEO metadata. Shared site content, including
programme FAQs and footer details, is in `src/data/site.ts`.
