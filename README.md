# Al-Maher | Bespoke Men's Thobe Tailoring — Jeddah

> A premium website for Jeddah's trusted master tailor, crafting bespoke thobes with precision measurements, premium fabrics, and over a decade of excellence.

**Live:** [almaher.sa](https://almaher.sa)
**Owner:** Mahmoud (Abu Hya)
**Location:** Al-Mishrifah, Jeddah, Saudi Arabia

---

## 📋 Project Overview

This is a **Next.js 14** full-stack website built for a high-end bespoke tailoring business. The site showcases services, enables online booking, displays testimonials, and provides business information.

### Key Features

- **Premium Design** — Custom Tailwind CSS with multi-layered shadows, blur-in animations, and scroll-triggered reveals
- **Responsive Layout** — Mobile-first design across all screen sizes
- **Product Showcase** — 12 thobe styles with category filtering and pricing
- **Client Testimonials** — Auto-scrolling 3-column carousel with 5-star ratings
- **Booking System** — Contact form with service selection and time slots
- **SEO Optimized** — LocalBusiness schema, meta tags, structured data
- **Accessibility** — WCAG 2.1 AA compliant with aria-labels and semantic HTML

### Pages

- **Home (`/`)** — Hero, trust badges, features bento grid, product grid, testimonials, CTA banner, newsletter
- **Shop (`/shop`)** — Product catalog with sidebar filters (category, price range, sort)
- **About (`/about`)** — Origin story, process timeline, workshop gallery, company values
- **Contact (`/contact`)** — Booking form, Google Map, business hours, FAQ accordion

---

## 🛠 Tech Stack

- **Framework:** Next.js 14.2 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3.4
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, Inter)
- **Images:** Unsplash URLs via Next.js Image component
- **Deployment:** Vercel

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
cd almaher-app
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
almaher-app/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Homepage
│   │   ├── layout.tsx            # Root layout (fonts, metadata, structured data)
│   │   ├── globals.css           # Global styles (animations, shadows)
│   │   ├── shop/
│   │   │   └── page.tsx          # Shop/Services page
│   │   ├── about/
│   │   │   └── page.tsx          # About/Our Story page
│   │   └── contact/
│   │       └── page.tsx          # Contact/Booking page
│   ├── components/
│   │   └── almaher/              # Business-specific components
│   │       ├── Navbar.tsx        # Top navigation (floating glassmorphism)
│   │       ├── Hero.tsx          # Hero section with CTA
│   │       ├── TrustBadges.tsx   # 4 trust indicator badges
│   │       ├── BentoFeatures.tsx # Asymmetric bento grid layout
│   │       ├── ProductsGrid.tsx  # Product grid with category filter
│   │       ├── Testimonials.tsx  # Auto-scrolling testimonials carousel
│   │       ├── CTABanner.tsx     # Dark CTA banner with value props
│   │       ├── Newsletter.tsx    # Email signup form
│   │       ├── Footer.tsx        # Footer with links and watermark
│   │       └── WhatsAppButton.tsx# Floating WhatsApp chat button
│   ├── hooks/
│   │   └── useScrollReveal.ts    # Intersection Observer for animations
│   └── lib/
│       └── data.ts              # Centralized data (products, testimonials, config)
├── public/
├── next.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## 🎨 Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Deep Oud | `#1B1410` | Primary text, headers, backgrounds |
| Desert Gold | `#C9A96E` | Accents, CTAs, highlights |
| Ivory Sand | `#F5F0E8` | Light section backgrounds |
| Warm White | `#FAFAF7` | Body background, cards |
| Taupe | `#8C7A6B` | Secondary text, captions |
| Emerald | `#2D6A4F` | Success states, badges |

### Typography

- **Headings:** Playfair Display (serif, 700, 600)
- **Body:** Inter (sans-serif, 400, 500)
- **All corners:** `rounded-3xl` (24px)
- **Shadows:** Multi-layered premium shadow (see `globals.css`)

### Animations

- **Blur-in:** Text and elements fade in with motion blur
- **Scroll-reveal:** Cards scale up and fade on intersection
- **Stagger:** Cascading delays for grouped elements
- **Testimonial scroll:** Infinite vertical carousel (alternating up/down)

---

## 🔍 SEO & Performance

- **Lighthouse Target:** 90+ across all metrics
- **LocalBusiness Schema:** Complete microdata for local SEO
- **Meta Tags:** All pages have descriptive titles and descriptions
- **Open Graph:** Social media sharing ready
- **Images:** Optimized with Next.js Image component

---

## ✅ Current Status

### Complete ✨

- [x] All 4 pages built
- [x] 9 premium components
- [x] Responsive design (mobile/tablet/desktop)
- [x] Scroll animations and transitions
- [x] Product filtering system
- [x] Testimonial carousel
- [x] Contact form (client-side)
- [x] WhatsApp integration
- [x] Accessibility (WCAG 2.1 AA)
- [x] Clean build (Next.js 14 production ready)

### Known Limitations & Roadmap

- [ ] **Arabic/RTL Support** — Not yet implemented; requires i18n system (next-intl)
- [ ] **GA4/GTM Analytics** — Not yet integrated
- [ ] **Product Detail Page** — No individual `/shop/[id]` route
- [ ] **Form Backend** — Contact form is client-side only (ready for API integration)
- [ ] **robots.txt & sitemap.xml** — Not yet created
- [ ] **Per-Page Metadata** — Only root layout has SEO metadata

See [ROADMAP.md](./ROADMAP.md) for detailed phase-by-phase implementation plan.

---

## 📝 Data Management

All business data (products, testimonials, config) is centralized in `src/lib/data.ts`:

```typescript
export const siteConfig = { ... }       // Business info, phone, hours, address
export const products = [ ... ]         // 12 thobe styles with prices
export const testimonials = [ ... ]     // 9 customer reviews
export const trustBadges = [ ... ]      // 4 trust indicators
```

Data is imported and used by components. To add a product, update `data.ts` and it propagates everywhere.

---

## 🔧 Maintenance

### Adding a Product

1. Edit `src/lib/data.ts` — add entry to `products` array
2. Include: `id`, `name`, `description`, `price`, `category`, optional `badge`, `image` URL
3. The product will appear on homepage grid and shop page

### Updating Business Hours

1. Edit `src/lib/data.ts` — `siteConfig.hours`
2. Also update in `src/app/contact/page.tsx` for the FAQ section

### Changing Brand Colors

1. Edit `tailwind.config.ts` — the `colors` object
2. All components use semantic color names (e.g., `bg-desert-gold`) so they update site-wide

---

## 🚀 Deployment

The project is optimized for **Vercel** (Next.js native):

```bash
git push origin main
```

Vercel will auto-detect the Next.js app, install dependencies, and deploy.

### Environment Variables

Currently none required for the public build. When adding features:

- `NEXT_PUBLIC_GTM_ID` — Google Tag Manager ID
- `NEXT_PUBLIC_GA_ID` — Google Analytics measurement ID
- Database credentials (if backend API is added)

---

## 📞 Support & Contact

- **WhatsApp:** [wa.me/966543197659](https://wa.me/966543197659)
- **Phone:** +966 54 319 7659
- **Location:** Al Tadamun Al Arabi Street, Al-Mishrifah District, Jeddah 23341

---

## 📄 License

This website was built for Al-Maher Tailoring and is proprietary to the business.

---

**Built with ♥️ for precision and heritage.**
