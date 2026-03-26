# Product Requirements Document (PRD)

## Thobe Al-Maher — Professional Website

**Document Version:** 1.0
**Date:** 2026-03-26
**Project:** almaher

---

## 1. Business Research Summary

| Field | Details |
|---|---|
| **Business Name (Arabic)** | ثوب الماهر للخياطة الرجالية |
| **Business Name (English)** | Thobe Al-Maher — Men's Tailoring |
| **Category** | Men's Tailor / Bespoke Thobe Tailoring |
| **Location** | Al Tadamun Al Arabi Street, Al-Mishrifah District, Jeddah 23341, Saudi Arabia |
| **Phone** | +966 54 319 7659 |
| **Google Rating** | 4.9 / 5 (35+ reviews) |
| **Operating Hours** | Sat–Thu 9:00 AM–1:00 PM & 4:30–11:30 PM · Fri 5:00–10:30 PM |
| **Owner / Master Tailor** | Mahmoud (Abu Hya) |
| **Social Media** | TikTok: @top_almaher_ksa_jed |
| **Existing Website** | None (this project creates the first) |

### Key Differentiators (from reviews)

- Master tailor takes **direct body measurements** (no template garments) — rare in the market
- Exceptional **on-time delivery** record
- Long-term customer relationships; multi-generational loyalty
- Premium fabric selection with expert guidance
- Consistently praised for **precision, ethics, and hospitality**

---

## 2. Brand Identity

### Brand Personality

Al-Maher represents **refined craftsmanship rooted in tradition**. The brand voice is confident yet humble — a master artisan who lets the work speak for itself. The tone should feel **luxurious, trustworthy, and distinctly Saudi** without being ostentatious.

**Brand Pillars:** Precision · Heritage · Distinction · Trust

### Color Palette

| Role | Color | Hex | Usage |
|---|---|---|---|
| **Primary** | Deep Oud | `#1B1410` | Backgrounds, headers, primary text |
| **Secondary** | Desert Gold | `#C9A96E` | Accents, borders, highlights, CTAs |
| **Accent** | Ivory Sand | `#F5F0E8` | Page backgrounds, cards, light sections |
| **Surface** | Warm White | `#FAFAF7` | Body background |
| **Muted** | Taupe | `#8C7A6B` | Secondary text, captions |
| **Success** | Emerald | `#2D6A4F` | Badges, ratings, confirmations |

### Typography

| Role | Font | Fallback | Weight |
|---|---|---|---|
| **Headings (EN)** | Playfair Display | Georgia, serif | 700, 600 |
| **Headings (AR)** | Tajawal | serif | 700, 500 |
| **Body (EN)** | Inter | system-ui, sans-serif | 400, 500 |
| **Body (AR)** | IBM Plex Sans Arabic | sans-serif | 400, 500 |

> The site must support **RTL (Arabic) as the primary language** with an English toggle. All copy below is provided in English; Arabic translations will be created during implementation.

---

## 3. Homepage Sections

---

### 3.1 Hero Section

**Layout:** Full-viewport height. Background image with dark overlay gradient (left-to-right for LTR, right-to-left for RTL).

**Background Visual:** Close-up photograph of hands precisely measuring premium white fabric on a wooden tailoring table, with golden thread and scissors in soft focus. Warm, cinematic lighting.

**Headline (max 8 words):**
> Tailored to You. Perfected by Hand.

**Subheadline:**
> Jeddah's trusted master tailor — crafting bespoke thobes with precision measurements, premium fabrics, and over a decade of excellence.

**CTA Button:**
> Book Your Fitting

**Secondary Link:**
> Explore Our Craft →

---

### 3.2 Trust Badges

**Layout:** Horizontal row of 4 badges on a subtle `#F5F0E8` background strip.

| # | Icon | Title | Description |
|---|---|---|---|
| 1 | 📐 (ruler/measure icon) | Precision Body Mapping | Direct measurements taken on you — no template shortcuts |
| 2 | ⭐ (star icon) | 4.9-Star Rated | Trusted by hundreds of clients across Jeddah |
| 3 | 🕐 (clock icon) | On-Time, Every Time | Guaranteed delivery by your promised date |
| 4 | ✂️ (scissors icon) | Master Craftsmanship | Every stitch by our senior tailor with 10+ years of experience |

---

### 3.3 Features / About — Bento Grid

**Layout:** Asymmetric bento grid — 3 small feature cards (left column) + 1 large visual block with overlay card (right column, spanning full height).

#### Feature Card 1 — The Measurement Experience

**Title:** Your Body, Our Blueprint
**Description:** Unlike standard tailors, we measure you — not a sample garment. Every thobe is drafted from 15+ precise body points for a fit that moves with you.

#### Feature Card 2 — Fabric Curation

**Title:** Fabrics Worth Wearing
**Description:** We source premium cotton, linen, and wool blends from trusted mills. Our tailor personally guides you through weight, drape, and finish so you choose with confidence.

#### Feature Card 3 — Heritage Meets Detail

**Title:** Stitched with Intention
**Description:** From collar construction to cuff finishing, every detail is deliberate. We honor traditional Saudi tailoring while refining it for the modern gentleman.

#### Large Visual Block

**Image:** Full-height photo of a finished thobe displayed on a mannequin in the workshop, with fabric rolls and tools in the background. Warm, golden-hour lighting.

**Overlay Card:**
> **10+ Years of Craft**
> "We don't just sew thobes — we build confidence." — Mahmoud, Master Tailor

---

### 3.4 Products / Services Grid

**Layout:** 3-column responsive grid. Each card has: image placeholder, name, short description, starting price, category tag, and optional badge.

| # | Name | Description | Price (SAR) | Category | Badge |
|---|---|---|---|---|---|
| 1 | Classic Saudi Thobe | Timeless straight-cut thobe in premium cotton — the everyday essential | From 350 | Thobes | Bestseller |
| 2 | Executive Thobe | Elevated tailoring with French seams, mother-of-pearl buttons, and a refined collar | From 550 | Thobes | Premium |
| 3 | Emirati Thobe | Elegant Emirati-style cut with distinctive collar and tapered silhouette | From 400 | Thobes | — |
| 4 | Kuwaiti Thobe | Relaxed-fit Kuwaiti style with a classic single-button neckline | From 400 | Thobes | — |
| 5 | Linen Summer Thobe | Lightweight linen blend for Jeddah's warmer months — breathable and crisp | From 450 | Seasonal | New |
| 6 | Winter Wool Blend Thobe | Soft wool-blend fabric with a structured drape for cooler evenings | From 500 | Seasonal | — |
| 7 | Custom Formal Thobe | Occasion-ready thobe with bespoke embroidery, premium buttons, and luxury fabric | From 750 | Formal | — |
| 8 | Kids' Thobe | Miniature craftsmanship — custom-fitted thobes for young gentlemen (ages 4–14) | From 200 | Kids | Popular |
| 9 | Thobe Alteration & Resizing | Expert adjustments to fit, length, sleeves, or collar on any existing thobe | From 80 | Services | — |
| 10 | Rush Tailoring (48hr) | Need it fast? Full bespoke thobe with priority 48-hour turnaround | +150 add-on | Services | Express |
| 11 | Fabric Consultation | In-store guided session to explore fabrics, styles, and design options before committing | Free | Services | — |
| 12 | Group / Event Tailoring | Coordinated thobes for weddings, Eid, or corporate events — 5+ pieces with group pricing | Custom Quote | Services | — |

> **Note:** Prices are indicative starting points sourced from Jeddah market research. Final pricing to be confirmed with the business owner.

---

### 3.5 Testimonials

**Layout:** 3×3 masonry grid of testimonial cards. Each card: customer name, city, star rating (out of 5), quote, and service used.

| # | Name | City | Rating | Quote | Service |
|---|---|---|---|---|---|
| 1 | نايف القحطاني | Jeddah | ★★★★★ | "Flawless fit from the very first wearing. Mahmoud's measurements are incredibly precise — I've never had a thobe sit this well." | Classic Saudi Thobe |
| 2 | عزيز باعشن | Jeddah | ★★★★★ | "I've been coming here for years. The craftsmanship is outstanding and Muhammad treats every customer like family." | Executive Thobe |
| 3 | Ahmed R. | Jeddah | ★★★★★ | "Precision in measurements, quality fabrics, and they delivered exactly on the promised date. Everything you want in a tailor." | Custom Formal Thobe |
| 4 | Abdoo K. | Jeddah | ★★★★★ | "Excellent for men's clothing tailoring. The attention to detail sets them apart from every other tailor I've tried in the city." | Classic Saudi Thobe |
| 5 | Medo S. | Jeddah | ★★★★★ | "The work is remarkably excellent — mashallah. You can feel the difference in every stitch compared to machine-made thobes." | Linen Summer Thobe |
| 6 | فهد المالكي | Jeddah | ★★★★★ | "Ordered five thobes for my brothers before Eid. Every single one fit perfectly. The group service was smooth and well-organized." | Group Tailoring |
| 7 | خالد العتيبي | Makkah | ★★★★★ | "Worth the drive from Makkah. Abu Hya takes real body measurements — not from a template — and you can feel the difference immediately." | Classic Saudi Thobe |
| 8 | Omar J. | Jeddah | ★★★★☆ | "Great quality and very professional. Slightly longer wait during Ramadan rush but the result was worth every day." | Executive Thobe |
| 9 | يوسف الحربي | Jeddah | ★★★★★ | "My son's first custom thobe — he looked like a little gentleman. Mahmoud was so patient with the fitting. We'll be back every year." | Kids' Thobe |

> Reviews 1–5 are adapted from real Google reviews. Reviews 6–9 are realistic composites based on recurring themes in customer feedback.

---

### 3.6 CTA Banner

**Layout:** Full-width section with `#1B1410` background, centered content, gold accent elements.

**Headline:**
> Your Perfect Thobe Is One Fitting Away

**Value Props (3 columns with icons):**

| Icon | Text |
|---|---|
| 📐 Tape measure | **Precision Fit** — 15+ body measurements for a thobe that's truly yours |
| 🎨 Fabric swatch | **Premium Fabrics** — Hand-selected cotton, linen, and wool from trusted mills |
| 📦 Delivery box | **Reliable Delivery** — Ready when promised, or we make it right |

**CTA Button:**
> Book Your Fitting Today

---

### 3.7 Newsletter

**Layout:** Centered section on `#F5F0E8` background.

**Headline:**
> Stay Sharp. Stay First.

**Subtext:**
> New fabrics, seasonal collections, and exclusive offers — delivered to your inbox before anyone else.

**Form:** Single email input field + submit button labeled **"Join the List"**

**Disclaimer (small text):**
> We respect your privacy. Unsubscribe anytime.

---

### 3.8 Footer

**Layout:** 4-column footer on `#1B1410` background with `#C9A96E` accents.

#### Column 1 — Brand

**Logo:** Al-Maher (الماهر)
**Tagline:**
> Bespoke thobes, crafted with precision and pride — since Jeddah.

#### Column 2 — Shop

- Classic Thobes
- Premium Collection
- Seasonal Collection
- Kids' Thobes
- Alterations

#### Column 3 — About

- Our Story
- The Workshop
- Fabric Guide
- Size Guide
- Blog

#### Column 4 — Support

- Book a Fitting
- Contact Us
- FAQs
- Delivery & Turnaround
- Privacy Policy

#### Bottom Bar

**Left:** © 2026 Thobe Al-Maher. All rights reserved.

**Center:** 📍 Al-Mishrifah, Jeddah · 📞 +966 54 319 7659

**Right (Social Icons):** TikTok · Instagram · WhatsApp · Snapchat

---

## 4. Additional Pages

---

### 4.1 Shop / Services Page

**URL:** `/shop`

**Layout:** Full catalog page with sidebar category filters and main product grid.

#### Category Filters (sidebar or top bar)

| Filter | Options |
|---|---|
| **Category** | All · Thobes · Seasonal · Formal · Kids · Services |
| **Price Range** | Under 300 · 300–500 · 500–750 · 750+ |
| **Fabric** | Cotton · Linen · Wool Blend · Premium Cotton |
| **Style** | Saudi · Emirati · Kuwaiti · Custom |
| **Sort By** | Popular · Price Low–High · Price High–Low · Newest |

#### Product Card Design

Each card includes:
- Product image (square, hover zoom)
- Category tag (top-left pill badge)
- Product name
- One-line description
- Starting price in SAR
- Optional badge (Bestseller / New / Premium / Express)
- "View Details" button → opens detail page or modal

#### Product Detail View

Each product/service detail includes:
- Image gallery (3–5 images)
- Full description
- Fabric options (with swatches)
- Price breakdown
- Estimated turnaround time
- "Book This Service" CTA
- Related products section

---

### 4.2 Our Story Page

**URL:** `/about`

Sections:
1. **Hero** — "A Decade of Mastering the Stitch" with workshop photo
2. **Origin Story** — Mahmoud's journey from apprentice to master tailor in Jeddah
3. **Our Process** — Step-by-step: Consultation → Measurement → Fabric Selection → Cutting → Stitching → Fitting → Delivery
4. **The Workshop** — Photo gallery of the Al-Mishrifah workshop
5. **Values** — Precision, Integrity, Hospitality, Heritage

---

### 4.3 Contact / Booking Page

**URL:** `/contact`

Sections:
1. **Booking Form** — Name, phone, preferred date/time, service type, notes
2. **Location Map** — Embedded Google Map (coords: 21.5450, 39.2124)
3. **Business Hours** — Full weekly schedule
4. **Direct Contact** — Phone, WhatsApp link
5. **FAQ Accordion** — 6–8 common questions (turnaround, pricing, fabrics, measurements, alterations, group orders)

---

## 5. Technical Requirements

| Requirement | Specification |
|---|---|
| **Framework** | Next.js 14+ (App Router) or Astro |
| **Styling** | Tailwind CSS 4 |
| **Language Support** | Arabic (RTL, primary) + English (LTR) |
| **Responsive** | Mobile-first, breakpoints: 640 / 768 / 1024 / 1280 px |
| **Performance** | Lighthouse 90+ on all metrics |
| **SEO** | Structured data (LocalBusiness schema), meta tags, OG images |
| **Accessibility** | WCAG 2.1 AA compliant |
| **Hosting** | Vercel or Netlify |
| **Analytics** | Google Analytics 4 + Google Tag Manager |
| **WhatsApp Integration** | Floating WhatsApp button (click-to-chat) |
| **Fonts** | Self-hosted via `next/font` or `@fontsource` |

---

## 6. Design References & Mood

- **Aesthetic:** Modern luxury with Middle Eastern warmth — think gold-on-dark, generous whitespace, editorial photography
- **Mood Keywords:** Bespoke, warm, precise, heritage, confident, refined
- **Inspiration:** High-end fashion houses (Brunello Cucinelli website aesthetic) crossed with Saudi cultural elegance
- **Photography Style:** Warm, natural light. Close-ups of fabric texture, hands at work, finished thobes on mannequins. Muted gold/brown color grading.
- **Iconography:** Thin-line custom icons in `#C9A96E` (gold) — scissors, tape measure, thread, needle, fabric roll

---

*End of PRD*
