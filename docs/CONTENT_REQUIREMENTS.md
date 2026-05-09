# Content Requirements — Rajdhani Decor

This document lists everything we need from the showroom owner to complete
the production website. Share this checklist with the client.

---

## Priority 1 — Essential (Cannot go live without these)

### Photos

| Item | Quantity | Notes |
|---|---|---|
| Showroom exterior / storefront | 2–3 | Daytime, well-lit, wide angle |
| Showroom interior overview | 3–5 | Show the space, fabric walls, display areas |
| Curtain samples / installed curtains | 5–10 | Variety of colours and styles |
| Sofa fabric swatches / upholstered sofas | 4–6 | Close-up textures + full sofa shots |
| Blinds (installed in a room) | 3–5 | Roller, Roman, Venetian if available |
| Wallpaper samples / installed walls | 4–6 | Patterns, textures, room context |
| Sofa covers (fitted on a sofa) | 3–4 | Show quality and fit |
| Home décor accessories | 4–6 | Cushions, runners, tiebacks |
| Owner or team photo (optional) | 1–2 | Professional, in showroom context |

**Photo specs:** Minimum 1200px wide. Landscape preferred. JPEG or PNG.

### Open Graph / Social Image
- 1 hero image at **1200×630px** for social sharing previews
- Should show showroom interior or a beautiful fabric composition
- File: place at `public/og-image.jpg`

---

## Priority 2 — Important (Strongly recommended for launch)

### Business Information

- [ ] Exact opening days and hours (e.g., Mon–Sat 11am–8pm, Sunday closed/by appointment)
- [ ] Google Business Profile link (if created)
- [ ] Google Maps Place ID or embed URL for the exact showroom location
- [ ] WhatsApp business number (confirm: 9893010055 or 7000707172)
- [ ] Any additional phone / landline numbers

### Brand Content

- [ ] A short paragraph (3–5 sentences) about the history/origin of Rajdhani Decor
- [ ] Owner name (if comfortable to feature on the About section)
- [ ] Any awards, certifications, or notable projects (optional)
- [ ] Approximate years in business / "Established in XXXX"

---

## Priority 3 — Nice to Have (Enhances the production website)

### Customer Testimonials

For each testimonial (aim for 5–8):
- Customer first name + city (e.g., "Priya, Jabalpur")
- Short quote (1–3 sentences about their experience)
- Which product/service they used (curtains, sofa fabric, etc.)
- Star rating (1–5)
- **Note:** Customer consent must be obtained before publishing

### Product Catalogue Details

For each collection category:
- Top 3–5 bestselling materials/patterns with names
- Price range (optional — "Starting from ₹XXX per metre")
- Lead time for custom orders (e.g., "7–10 working days")

### Social Media

- [ ] Instagram handle confirmed: @rajdhanidecor.jbp
- [ ] Permission to embed Instagram posts on website
- [ ] Any other social profiles (Facebook, Pinterest, YouTube)

---

## Instagram API Integration (Production)

To embed live Instagram posts:
1. The owner needs a **Facebook Developer Account** linked to the business Instagram
2. We set up **Instagram Basic Display API** or use a service like:
   - [Behold.so](https://behold.so) — simple embed, paid
   - [Elfsight](https://elfsight.com) — widget, freemium
   - Custom API integration — we build it

---

## Google Maps Integration (Production)

1. Go to [Google Maps](https://maps.google.com)
2. Search for the showroom address
3. Click Share → Embed a map → Copy HTML
4. Send us the iframe `src` URL — we'll integrate it

---

## Domain & Hosting Checklist

- [ ] Preferred domain name (e.g., `rajdhanidecor.in` or `rajdhanidecor.com`)
- [ ] Domain registered? If not, we can help purchase
- [ ] Hosting preference: Vercel (recommended) or other
- [ ] Business email preferred (e.g., `hello@rajdhanidecor.in`)
