# Rajdhani Decor — Demo Website

Premium home furnishing showroom website for **Rajdhani Decor**, Jabalpur.

**Stack:** Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · Lucide Icons  
**Status:** Demo / Pre-production

---

## Local Development

### Prerequisites
- Node.js 18+
- npm 9+

### Setup

```bash
cd rajdhani-decor-demo
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Project Structure

```
src/
├── app/
│   ├── globals.css           # CSS variables, global styles
│   ├── layout.tsx            # Root layout, SEO metadata, fonts
│   └── page.tsx              # Main page — all sections assembled
└── components/
    ├── Navbar.tsx             # Sticky navbar + mobile drawer
    ├── HeroSection.tsx        # Full-screen hero
    ├── BrandIntro.tsx         # Brand story & four pillars
    ├── CollectionsSection.tsx # 6 product category cards
    ├── ExperienceSection.tsx  # 5-step customer journey
    ├── GallerySection.tsx     # Filterable portfolio grid
    ├── WhyChooseSection.tsx   # 6 USP feature cards
    ├── InstagramSection.tsx   # Instagram feed placeholder
    ├── ContactSection.tsx     # Address, phones, map
    └── Footer.tsx             # Full footer

public/
├── favicon.svg               # SVG favicon (R monogram)
└── og-image.jpg              # TODO: Add 1200x630 OG image

docs/
├── WEBSITE_BLUEPRINT.md      # Section guide & content strategy
├── CONTENT_REQUIREMENTS.md   # Photos & info needed from owner
└── GRAPHIFY_NOTES.md         # Project structure for AI tooling
```

---

## Push to GitHub

```bash
git add .
git commit -m "feat: Rajdhani Decor demo website"

# Create repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/rajdhani-decor-demo.git
git branch -M main
git push -u origin main
```

---

## Deploy to Vercel

### Option A — Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option B — Vercel Dashboard

1. [vercel.com](https://vercel.com) → New Project → Import GitHub repo
2. Framework: **Next.js** (auto-detected)
3. Click **Deploy**

### Production Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` | Google Maps embed for contact section |
| `NEXT_PUBLIC_INSTAGRAM_TOKEN` | Instagram Basic Display API token |

---

## Key TODOs Before Going Live

- [ ] Replace gradient placeholder cards with real product photos
- [ ] Add actual showroom interior photos to Gallery
- [ ] Embed real Google Maps iframe in ContactSection.tsx
- [ ] Connect Instagram API for live post feed
- [ ] Add `public/og-image.jpg` (1200×630px)
- [ ] Collect verified customer testimonials for WhyChoose section
- [ ] Update `metadata.metadataBase` with production domain
- [ ] Add Privacy Policy and Terms pages

See `docs/CONTENT_REQUIREMENTS.md` for the full owner checklist.
