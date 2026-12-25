# Amir Saeedi — Portfolio

A single-page, bilingual (Persian/English), RTL/LTR, dark/light portfolio built with Next.js App Router, TypeScript and Tailwind CSS. No backend required.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Customize content
- `src/messages/fa.json` and `src/messages/en.json`: all visible UI copy.
- `src/data/portfolio.ts`: experience, skills, education, testimonials and project cards.
- `public/images/profile-placeholder.svg`: replace with your portrait (keep the filename or update `Hero.tsx`).
- `public/resume.pdf`: add your PDF resume using this exact filename.
- `src/data/site.ts`: contact details and external URLs.

## Projects and standalone experiences
Project cards point to `href` values in `src/data/portfolio.ts`. For an experience hosted inside this portfolio, set `href: "#"` and `standalone: true`, then build it as an independent route/layout under `src/app/experiences/<slug>/`. Keep it outside the main page shell (do not import `Header` or `MainLayout`). This keeps its navigation and visual system completely separate.

## Notes
- Language is switched client-side; no `/fa` or `/en` URL segment is used.
- Default language: Persian. Default theme: dark.
- Visitor preference is stored locally in the browser.
- Add verified testimonials and project URLs before publishing. The CV supplied did not contain testimonial details or a complete list of independent projects, so those entries are clearly marked as editable placeholders.
- The VPN notice is shown on portfolio cards configured with `requiresVpn: true`.
- Replace the placeholder portrait and add `public/resume.pdf` when ready.
