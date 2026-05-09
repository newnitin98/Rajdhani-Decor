# Graphify Notes — Rajdhani Decor Project

Project structure and context notes for AI-assisted IDE work and knowledge graph generation.

---

## Project Identity

- **Project:** Rajdhani Decor Demo Website
- **Type:** Next.js 15 App Router, TypeScript, single-page marketing site
- **Purpose:** Luxury home décor showroom demo to convert into a full production website
- **Location context:** Jabalpur, Madhya Pradesh, India

---

## Architecture Overview

```
App Router (Next.js 15)
└── src/app/
    ├── layout.tsx         → Root layout, SEO metadata (Cormorant + Montserrat fonts)
    ├── globals.css        → CSS custom properties (gold, ivory, charcoal palette)
    └── page.tsx           → Single page, imports all section components in order

src/components/
├── Navbar.tsx             → Client component, scroll-aware, mobile drawer
├── HeroSection.tsx        → Client component, Framer Motion entrance animations
├── BrandIntro.tsx         → Client component, useInView scroll triggers
├── CollectionsSection.tsx → Client component, 6 card grid
├── ExperienceSection.tsx  → Client component, 5-step process
├── GallerySection.tsx     → Client component, useState filter + AnimatePresence
├── WhyChooseSection.tsx   → Client component, 6 USP cards
├── InstagramSection.tsx   → Client component, mock grid + Instagram link
├── ContactSection.tsx     → Client component, contact cards + map placeholder
└── Footer.tsx             → Client component, multi-column footer
```

---

## Key Dependencies

| Package | Version | Role |
|---|---|---|
| next | 15.x | Framework |
| react | 19.x | UI library |
| framer-motion | latest | Scroll animations, layout transitions |
| lucide-react | latest | Icon set |
| tailwindcss | 4.x | Utility CSS |
| typescript | 5.x | Type safety |

---

## Design Token Map

All colors are defined as CSS custom properties in `globals.css`:

```
--ivory: #faf8f3        (page bg)
--cream: #f5f0e8        (alternate section bg)
--gold: #c9a96e         (primary accent)
--gold-light: #e8d5a3   (hover/light gold)
--gold-dark: #a0793a    (deep gold)
--charcoal: #2c2c2c     (dark sections, primary text)
--espresso: #3d2b1f     (warm dark brown)
--beige: #ede8df        (card borders)
```

---

## Animation Patterns

Every section uses the same pattern:
1. `useRef` + `useInView` from framer-motion (triggers once, 60–80px before viewport)
2. `motion.div` with `initial={{ opacity: 0, y: 20 }}` → `animate={isInView ? {...} : {}}`
3. Staggered children via `delay: 0.1 * index`

Hero section uses entrance animations (not scroll-triggered).

---

## Placeholder TODOs (searchable tags)

All placeholder content is marked with `// TODO:` comments in component files.
Run: `grep -r "TODO:" src/` to list all replacement tasks.

Key placeholders:
- Gradient div backgrounds → replace with `<Image>` from next/image
- Mock Instagram post tiles → replace with real API data
- Map placeholder div → replace with Google Maps iframe embed
- Opening hours → confirm with owner and update ExperienceSection / ContactSection

---

## Component Dependency Graph

```
page.tsx
├── Navbar (independent, no props)
├── HeroSection (independent)
├── BrandIntro (independent)
├── CollectionsSection (independent)
├── ExperienceSection (independent)
├── GallerySection (independent, uses useState for filter)
├── WhyChooseSection (independent)
├── InstagramSection (independent)
├── ContactSection (independent)
└── Footer (independent)
```

All components are self-contained with no shared state. Safe to refactor any
single component without affecting others.

---

## Production Upgrade Path

1. Add `src/lib/instagram.ts` — Instagram Basic Display API client
2. Add `src/lib/maps.ts` — Google Maps config
3. Split page into `/app/collections/[slug]/page.tsx` for category pages
4. Add `src/components/ui/` — shared Button, Card, Badge primitives
5. Add `src/app/api/contact/route.ts` — contact form submission endpoint
6. Add `src/app/sitemap.ts` — Next.js sitemap generation
7. Add `src/app/robots.ts` — robots.txt
