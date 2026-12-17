# Minsik Kim Portfolio

Interactive portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, and GSAP (`gsap` + `@gsap/react`).

## Replacing Your Photo & Resume

- **Hero Portrait**: Replace `public/media/profile/hero-portrait.jpg` with your own studio portrait (neutral cool grey background `#999D9E` blends seamlessly).
- **Resume PDF**: Drop your PDF at `public/resume.pdf`. The **Download PDF** button on `/resume` downloads it automatically when present and falls back to browser print-to-PDF otherwise.

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

Connect this repository in Vercel (framework preset: Next.js) or run `npx vercel` from the project root.
