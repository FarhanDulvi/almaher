# Al-Maher Website — Implementation Roadmap

This document details the critical gaps found during the PRD review and the phased plan to address them.

---

## 📊 Current Status

**Build:** ✅ Passes cleanly
**PRD Compliance:** 80% feature-complete, missing critical internationalization and analytics

---

## 🔴 Phase 1: MUST-FIX Before Launch

These items are blocking a production release to an Arabic-speaking Saudi audience.

### 1.1 Arabic/RTL Support + i18n System

**Priority:** CRITICAL | **Effort:** L (Large) | **Owner:** Frontend

**Current State:**
- All content hardcoded in English
- `lang="en"`, no `dir="rtl"` attribute
- No i18n system installed
- Arabic fonts (Tajawal, IBM Plex Sans Arabic) not loaded
- No language toggle in UI

**What needs to happen:**
1. Install `next-intl` package (`npm install next-intl`)
2. Create translation files: `src/messages/en.json` and `src/messages/ar.json` (~250 translation keys)
3. Restructure App Router to use `[locale]` routing: `/ar/*` and `/en/*` with `ar` as default
4. Update `src/app/layout.tsx` to:
   - Set `lang={locale}` and `dir={locale === 'ar' ? 'rtl' : 'ltr'}`
   - Load Tajawal and IBM Plex Sans Arabic fonts
   - Wrap in `<NextIntlClientProvider>`
5. Update `tailwind.config.ts` to use locale-aware font families via CSS variables
6. Create `src/middleware.ts` for i18n routing
7. Convert all hardcoded strings in components to use `useTranslations()` hook
8. Convert 32 directional Tailwind classes (`left-4`, `right-4`, `ml-`, `mr-`) to logical equivalents (`start-4`, `end-4`, `ms-`, `me-`)
9. Add language toggle button in Navbar

**Files affected:** ALL (every component + all pages)

**Testing:**
- Verify site loads in Arabic (RTL) by default
- Click language toggle → site switches to English (LTR)
- Check Navbar, hero, cards, forms all display correctly in RTL
- Verify font rendering for Arabic text

---

### 1.2 Data Deduplication & Consolidation

**Priority:** HIGH | **Effort:** S (Small) | **Owner:** Frontend

**Current State:**
- Products defined in 3 places: `data.ts`, `ProductsGrid.tsx`, `shop/page.tsx`
- Testimonials defined in 2 places: `data.ts`, `Testimonials.tsx`
- Categories, footer links duplicated across files

**What needs to happen:**
1. Make `src/lib/data.ts` the canonical source
2. Delete inline product/testimonial data from all components
3. Update all components to import from `data.ts`
4. Add missing fields to `Product` type: `fullDescription`, `fabricOptions`, `turnaround`, `priceBreakdown`
5. Reconcile image URLs (different Unsplash photos used for same products)

**Files affected:** `data.ts`, `ProductsGrid.tsx`, `Testimonials.tsx`, `Footer.tsx`, `shop/page.tsx`

---

### 1.3 Fix Owner Name Inconsistency

**Priority:** MEDIUM | **Effort:** XS (Trivial) | **Owner:** Content

**Current State:**
- Testimonial #2 (Aziz Baashen) says "Muhammad treats every customer like family"
- All other references and PRD say "Mahmoud"

**What needs to happen:**
1. Change "Muhammad" to "Mahmoud" in `data.ts` line 200
2. Change in `Testimonials.tsx` line 29 (post-dedup, only `data.ts` needs fix)

---

### 1.4 Product Detail Page

**Priority:** HIGH | **Effort:** M (Medium) | **Owner:** Frontend

**Current State:**
- No `/shop/[id]` route
- "View Details" button exists but links nowhere

**What needs to happen:**
1. Create `src/app/[locale]/shop/[id]/page.tsx` as server component
2. Add `generateMetadata()` for per-product SEO
3. Add `generateStaticParams()` to pre-render all 12 products
4. Layout should include:
   - Product image gallery (use product image + placeholder for future gallery)
   - Full description (extend `Product` type with `fullDescription`)
   - Fabric options with swatches
   - Price breakdown
   - Turnaround time
   - "Book This Service" CTA → `/contact`
   - Related products section (same category)
5. Fix homepage `ProductsGrid.tsx` link at line 232 to use `/shop/${product.id}`

**Files affected:** Create `app/[locale]/shop/[id]/page.tsx`, update `ProductsGrid.tsx`, `data.ts`

---

### 1.5 Per-Page SEO Metadata

**Priority:** HIGH | **Effort:** M (Medium) | **Owner:** Frontend/SEO

**Current State:**
- Only `layout.tsx` has metadata
- Shop, About, Contact pages have zero metadata exports

**What needs to happen:**
1. Currently all pages are `"use client"` — they cannot export metadata
2. Refactor each page to separate concerns:
   - Make page-level file a server component that exports `metadata` or `generateMetadata()`
   - Move client-side logic into a child component (e.g., `<ShopPage />` → `<ShopClientPage />`)
3. Add metadata to:
   - `shop/page.tsx` — "Shop | Al-Maher", description about collection
   - `about/page.tsx` — "Our Story | Al-Maher", description about Mahmoud
   - `contact/page.tsx` — "Contact & Booking | Al-Maher", description
   - Future `shop/[id]/page.tsx` — dynamic metadata per product

**Files affected:** `shop/page.tsx`, `about/page.tsx`, `contact/page.tsx`

---

### 1.6 Newsletter Form Accessibility

**Priority:** LOW | **Effort:** XS (Trivial) | **Owner:** Frontend

**Current State:**
- Email input has `aria-label` but no visible `<label>` element
- Violates WCAG 2.1 AA

**What needs to happen:**
1. Add `<label htmlFor="newsletter-email">` element above or inside the input wrapper
2. Add `id="newsletter-email"` to the input
3. Style label as visually hidden or visible text

**Files affected:** `src/components/almaher/Newsletter.tsx`

---

### 1.7 Image Optimization

**Priority:** MEDIUM | **Effort:** M (Medium) | **Owner:** Frontend

**Current State:**
- All images use raw `<img>` tags (not Next.js `<Image>`)
- No lazy loading, responsive sizing, or WebP conversion
- Affects Lighthouse scores

**What needs to happen:**
1. Replace all `<img>` with `next/image` `<Image>` component
2. For background images (Hero, CTABanner), use `fill` prop with `object-cover`
3. For product grids, use explicit `width`/`height` with `sizes` prop
4. Mark above-the-fold images with `priority={true}`

**Files affected:** `Hero.tsx`, `ProductsGrid.tsx`, `CTABanner.tsx`, `BentoFeatures.tsx`, `shop/page.tsx`, `about/page.tsx`

---

## 🟡 Phase 2: SHOULD-FIX First Month

These are important but don't block the initial launch to Arabic users.

### 2.1 GA4 + Google Tag Manager

**Priority:** MEDIUM | **Effort:** S (Small) | **Owner:** Analytics

**What needs to happen:**
1. Create `src/components/Analytics.tsx` client component
2. Load GTM script using `next/script` with `strategy="afterInteractive"`
3. Include GTM noscript fallback
4. Add environment variables: `NEXT_PUBLIC_GTM_ID`
5. Track events: hero CTA click, WhatsApp click, booking form submit, newsletter subscribe, product view, shop filter, map/directions click

**Files affected:** Create `Analytics.tsx`, update `layout.tsx`, update `.env.local`

---

### 2.2 robots.txt + sitemap.xml

**Priority:** MEDIUM | **Effort:** S (Small) | **Owner:** SEO

**What needs to happen:**
1. Create `src/app/robots.ts` using Next.js 14 convention
2. Create `src/app/sitemap.ts` using Next.js 14 convention
3. Generate sitemap entries for:
   - `/ar/` and `/en/` homepage
   - `/ar/shop`, `/en/shop`
   - `/ar/about`, `/en/about`
   - `/ar/contact`, `/en/contact`
   - All 12 product detail pages (when added)

---

### 2.3 Contact Form Backend Integration

**Priority:** MEDIUM | **Effort:** M (Medium) | **Owner:** Full-Stack

**Current State:**
- Form is client-side only (lines 144-148 in `contact/page.tsx`)
- Data is not sent anywhere

**Options:**
1. **WhatsApp Redirect** (simplest): Format form data and open WhatsApp chat with pre-filled message
2. **Email API** (Resend/SendGrid): Create `src/app/api/booking/route.ts` to send booking email
3. **Google Sheets** (serverless): Append form data to a Google Sheet for manual tracking

**Recommendation:** Start with Option 1 (WhatsApp) for launch, upgrade to Option 2 later.

---

### 2.4 Missing Shop Filters

**Priority:** LOW | **Effort:** M (Medium) | **Owner:** Frontend

**Current State:**
- Sidebar has Category, Price Range, Sort By
- PRD also requires Fabric and Style filters (lines 274-276)

**What needs to happen:**
1. Add `fabric` and `style` fields to `Product` type
2. Populate for all 12 products in `data.ts`
3. Add filter UI in shop page's `FilterPanel`

---

## 🟢 Phase 3: NICE-TO-HAVE / Post-Launch

### 3.1 OG Images (Social Sharing)

Create dynamic OG images using `opengraph-image.tsx` for better social media previews.

### 3.2 Tailwind CSS 4

Upgrade from Tailwind 3.4 to 4 when stable with Next.js 14.

### 3.3 WCAG 2.1 AAA Compliance

Beyond current AA compliance, enhance:
- Color contrast ratios
- Focus indicators
- Keyboard navigation completeness
- Screen reader announcements

### 3.4 Lighthouse CI

Set up Lighthouse CI in deployment pipeline to enforce 90+ score target.

---

## 📋 Implementation Checklist

### Phase 1 (Must-Fix)

- [ ] 1.1 — i18n + Arabic + RTL
  - [ ] Install next-intl
  - [ ] Create translation files
  - [ ] Restructure routing (`[locale]`)
  - [ ] Update layout for fonts + RTL
  - [ ] Convert components to use `useTranslations()`
  - [ ] Convert directional classes to logical
  - [ ] Add language toggle
- [ ] 1.2 — Consolidate data
  - [ ] Delete inline products from components
  - [ ] Delete inline testimonials from components
  - [ ] Make `data.ts` canonical source
- [ ] 1.3 — Fix owner name
- [ ] 1.4 — Product detail page
  - [ ] Create `[id]/page.tsx`
  - [ ] Add metadata
  - [ ] Build detail layout
  - [ ] Fix homepage link
- [ ] 1.5 — Per-page metadata
  - [ ] Refactor shop page
  - [ ] Refactor about page
  - [ ] Refactor contact page
- [ ] 1.6 — Newsletter accessibility
- [ ] 1.7 — Optimize images

### Phase 2 (Should-Fix)

- [ ] 2.1 — GA4/GTM
- [ ] 2.2 — robots.txt + sitemap
- [ ] 2.3 — Contact form backend
- [ ] 2.4 — Shop filters (Fabric, Style)

### Phase 3 (Nice-to-Have)

- [ ] OG images
- [ ] Tailwind CSS 4
- [ ] WCAG AAA
- [ ] Lighthouse CI

---

## 🚨 Risk Assessment

| Risk | Mitigation |
|------|-----------|
| i18n refactoring is large | Break into smaller commits, test each section |
| Data dedup could break components | Use feature branch, test all pages before merge |
| Directional class conversion affects layout | Thorough manual testing on mobile + desktop, RTL |
| Product detail page requires new route | Plan schema in advance, use `generateStaticParams` |

---

## 📌 Next Steps

1. **Week 1–2:** Phase 1.1 (i18n) + 1.2 (data dedup)
2. **Week 2–3:** Phase 1.3–1.7 (detail page, metadata, images)
3. **Week 3–4:** Phase 2 (analytics, robots, forms)
4. **Post-Launch:** Phase 3 (enhancements)

---

**Last Updated:** 2026-03-26
**Owner:** Development Team
**Status:** Ready for implementation
