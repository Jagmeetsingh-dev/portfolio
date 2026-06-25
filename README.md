# Jagmeet Singh — Portfolio

A modern, premium portfolio for a Full-Stack Software Engineer. Dark, SaaS-grade UI with glassmorphism, smooth Framer Motion animations, and a fully responsive layout.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** (fast dev/build, code-split vendor chunks)
- **Tailwind CSS** (custom dark theme, `class`-based dark/light mode)
- **Framer Motion** (scroll + entrance animations)
- **Lucide React** (icons)

## Features

- Animated hero with floating tech icons & canvas particle background
- Skills cards with animated progress bars
- Projects grid with featured styling, CSS dashboard mockups, tech badges, live/code links
- Experience timeline
- Animated achievement counters
- GitHub-style contribution heatmap + pinned repo cards
- Contact form (front-end demo) + social links
- Dark/Light mode toggle, scroll progress bar, loading animation
- SEO meta, Open Graph / Twitter cards, JSON-LD structured data
- Accessibility: semantic landmarks, focus states, `prefers-reduced-motion` support

## Getting Started

```bash
npm install
npm run dev      # start dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Customizing Content

All copy and data live in **`src/data/portfolio.ts`** — name, tagline, about, skills,
projects, experience, achievements, GitHub repos, and social links. Edit that single
file to update the entire site.

### Notes

- Replace the profile placeholder in `src/components/Hero.tsx` with a real photo.
- Wire the contact form in `src/components/Contact.tsx` to an email service or API route.
- Add a real `public/og-image.png` (1200×630) for richer social link previews.
- Update social URLs and the canonical/OG URLs in `index.html`.
