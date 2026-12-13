# Ibrahem Slman — Portfolio

Personal portfolio built with Next.js (App Router, static export) and Tailwind CSS.
Live at: https://elibrahem.github.io/Portfolio2/

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000/Portfolio2

## Build

```bash
npm run build
```

Static output is written to `out/`.

## Deployment

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
In the repo settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Content

All text (English and Arabic), projects, skills and education live in `lib/content.ts`.
Certificates: add entries to `certificates.items` in the same file, and put images in `public/certificates/`.
