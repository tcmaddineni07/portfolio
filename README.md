# Premium UI/UX Designer Portfolio

This repository contains a **Next.js** + **TypeScript** starter for a high‑value, cinematic portfolio website.

## Quick start (local preview)
```bash
cd C:\ArcherPortfolio\portfolio
npm install            # install dependencies (already run)
npm run dev            # starts dev server at http://localhost:3000
```
Open a browser and navigate to **http://localhost:3000** to see the site.

## Deploy to Vercel (one‑click)
1. Push this folder to a GitHub repository.
2. Sign in to [Vercel](https://vercel.com) and import the repo.
3. Vercel will automatically detect the Next.js project and deploy it.

## Project structure
```
portfolio/
├─ components/   # reusable UI (Header, Footer, Layout, CaseStudy)
├─ data/         # JSON case‑study files (add your work here)
├─ pages/        # Next.js pages (home, services, process, contact, case‑studies)
├─ public/       # static assets (hero video, images, icons)
├─ styles/       # Tailwind entry point
└─ ...
```

## Adding case studies
Create a JSON file in `data/case-studies/`:
```json
{
  "title": "Luxury Car Dealership Redesign",
  "subtitle": "Showcasing high‑end inventory with immersive scroll",
  "thumbnail": "/images/cars/thumb.jpg",
  "client": "Elite Motors",
  "challenge": "Convert low‑engagement showroom traffic into qualified leads.",
  "solution": "Cinematic vertical scroll with 3‑D car models, floating CTA, and integrated lead‑form.",
  "results": "↑ 42 % conversion, ↓ 18 % bounce.",
  "images": ["/images/cars/1.jpg", "/images/cars/2.jpg"]
}
```
The case‑study list page will pick it up automatically.

## Customising the look
- **Colors** are defined in `tailwind.config.cjs` (primary, secondary, accent, background).
- **Fonts** are loaded via Google Fonts in `_document.tsx` (Playfair Display, Inter, Space Grotesk).
- **Animations**: use Framer Motion props or GSAP timelines in any component.

---
Feel free to ask for additional pages (About, Testimonials, etc.) or help deploying the site to a public URL.
