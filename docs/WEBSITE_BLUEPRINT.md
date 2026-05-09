# Rajdhani Decor — Website Blueprint

A section-by-section breakdown of the website design, content strategy,
and recommendations for the production version.

---

## Design System

| Token | Value | Usage |
|---|---|---|
| Ivory | `#faf8f3` | Page background |
| Cream | `#f5f0e8` | Alternate section background |
| Gold | `#c9a96e` | Accents, CTAs, borders |
| Gold Light | `#e8d5a3` | Hover states, subtle fills |
| Charcoal | `#2c2c2c` | Dark sections, text |
| Espresso | `#3d2b1f` | Deep brown accents |
| Text Primary | `#2c2c2c` | Main body text |
| Text Secondary | `#6b5c4e` | Supporting text |
| Text Muted | `#9c8a78` | Captions, labels |

**Fonts:**
- Headings: Cormorant Garamond (serif) — editorial luxury feel
- Body/UI: Montserrat (sans-serif) — clean, modern readability

---

## Section-by-Section Guide

### 1. Navbar (`Navbar.tsx`)
- Transparent over hero; becomes ivory/opaque on scroll
- Logo: "R" monogram + "Rajdhani Decor" + "Jabalpur" subline
- Desktop: navigation links + "Call Us" pill button
- Mobile: full-screen overlay menu with animated links
- **Production improvement:** Add WhatsApp floating button

### 2. Hero (`HeroSection.tsx`)
- Full-screen, dark warm-toned background
- Headline: "Elevate Every Corner of Your Home"
- "Corner" in italic champagne gold
- Stats strip: 500+ fabrics, 6 categories, 100% custom
- Two CTAs: "Explore Collection" (filled gold) + "Visit Showroom" (outlined)
- **Production improvement:** Replace gradient bg with a high-res showroom interior photo or video

### 3. Brand Intro (`BrandIntro.tsx`)
- Two-column layout: headline left, paragraph right
- Four pillar cards: Personalised Selection, Fabric Excellence, Design Guidance, Complete Styling
- Dark quote strip: brand voice statement
- **Production improvement:** Add owner's photo or showroom exterior shot

### 4. Collections (`CollectionsSection.tsx`)
- Six cards in a 3-column grid
- Each card: category tag, title, subtitle, colour palette dots, hover description
- Categories: Premium Curtains, Sofa Fabrics, Blinds, Wallpapers, Sofa Covers, Home Décor
- **Production improvement:** Replace gradient backgrounds with actual product hero shots

### 5. Signature Experience (`ExperienceSection.tsx`)
- Dark charcoal background section
- Horizontal 5-step timeline (desktop) / stacked (mobile)
- Steps: Consultation → Fabric Selection → Measurement → Fabrication → Delivery
- **Production improvement:** Add actual timelines/turnaround times once confirmed with owner

### 6. Gallery (`GallerySection.tsx`)
- Filterable masonry grid: All / Curtains / Blinds / Wallpapers / Sofa Fabrics / Showroom
- Hover reveals category label and item name
- Currently uses gradient placeholders
- **Production improvement:** Replace with real photos using next/image; add lightbox on click

### 7. Why Choose Us (`WhyChooseSection.tsx`)
- Six feature cards with icons
- Highlights: fabric range, trusted showroom, custom solutions, dual styles, Wright Town location, personal attention
- Placeholder box for customer testimonials
- **Production improvement:** Add 3–5 real customer testimonials (name, brief quote, star rating)

### 8. Instagram (`InstagramSection.tsx`)
- Mocked 6-post grid with gradient placeholders
- CTA linking to @rajdhanidecor.jbp
- Clear disclaimer: placeholders only
- **Production improvement:** Integrate Instagram Basic Display API or third-party embed (Elfsight, Behold, etc.)

### 9. Contact (`ContactSection.tsx`)
- Three info cards: address, phone numbers, hours
- WhatsApp CTA (pre-filled message)
- Google Directions link
- Map placeholder (dark branded version)
- **Production improvement:** Replace map placeholder with real Google Maps embed iframe

### 10. Footer (`Footer.tsx`)
- Brand column with logo + Instagram link
- Quick links / Services / Contact columns
- Placeholder for Privacy Policy and Terms pages
- "Demo Website" badge — remove in production

---

## SEO Strategy

- Title: "Rajdhani Decor | Premium Home Furnishing & Décor — Jabalpur"
- Meta description: Covers curtains, sofa fabrics, blinds, wallpapers, Wright Town
- Open Graph: Configured for social sharing (needs og-image.jpg added)
- Keywords: Local SEO focused on Jabalpur, Wright Town
- **Production improvements:**
  - Add `metadataBase` pointing to production domain
  - Submit sitemap to Google Search Console
  - Add structured data (LocalBusiness schema)
  - Register on Google Business Profile

---

## Future Pages (Production)

| Page | Purpose |
|---|---|
| `/collections/[category]` | Dedicated page per category with product grid |
| `/gallery` | Full gallery with lightbox |
| `/about` | Owner story, team, showroom history |
| `/contact` | Expanded contact with enquiry form |
| `/privacy-policy` | Legal requirement |
| `/terms` | Legal requirement |

---

## Performance Notes

- All animations use Framer Motion with `useInView` — only trigger when visible
- Fonts loaded via next/font (zero layout shift)
- Images should use `next/image` with `priority` on hero image
- No heavy third-party scripts in the demo
