"use client";

import { useState, useMemo } from "react";
import { useScrollReveal, useBlurReveal } from "@/hooks/useScrollReveal";
import Navbar from "@/components/almaher/Navbar";
import Footer from "@/components/almaher/Footer";
import WhatsAppButton from "@/components/almaher/WhatsAppButton";
import {
  ArrowRight,
  Sparkles,
  Crown,
  Zap,
  TrendingUp,
  SlidersHorizontal,
  ChevronDown,
  X,
  Search,
  LayoutGrid,
} from "lucide-react";
import Link from "next/link";

/* ───────────────── Data ───────────────── */

const categories = ["All", "Thobes", "Seasonal", "Formal", "Kids", "Services"];

const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under 300 SAR", min: 0, max: 299 },
  { label: "300 – 500 SAR", min: 300, max: 500 },
  { label: "500 – 750 SAR", min: 501, max: 750 },
  { label: "750+ SAR", min: 751, max: Infinity },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A – Z", value: "name-asc" },
];

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  numericPrice: number;
  category: string;
  badge?: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Classic Saudi Thobe",
    description:
      "Timeless straight-cut thobe in premium cotton — the everyday essential",
    price: "From 350 SAR",
    numericPrice: 350,
    category: "Thobes",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
  },
  {
    id: 2,
    name: "Executive Thobe",
    description:
      "Elevated tailoring with French seams, mother-of-pearl buttons, and a refined collar",
    price: "From 550 SAR",
    numericPrice: 550,
    category: "Thobes",
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80",
  },
  {
    id: 3,
    name: "Emirati Thobe",
    description:
      "Elegant Emirati-style cut with distinctive collar and tapered silhouette",
    price: "From 400 SAR",
    numericPrice: 400,
    category: "Thobes",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
  },
  {
    id: 4,
    name: "Kuwaiti Thobe",
    description:
      "Relaxed-fit Kuwaiti style with a classic single-button neckline",
    price: "From 400 SAR",
    numericPrice: 400,
    category: "Thobes",
    image:
      "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=80",
  },
  {
    id: 5,
    name: "Linen Summer Thobe",
    description:
      "Lightweight linen blend for warmer months — breathable and crisp",
    price: "From 450 SAR",
    numericPrice: 450,
    category: "Seasonal",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
  },
  {
    id: 6,
    name: "Winter Wool Blend Thobe",
    description:
      "Soft wool-blend fabric with a structured drape for cooler evenings",
    price: "From 500 SAR",
    numericPrice: 500,
    category: "Seasonal",
    image:
      "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&q=80",
  },
  {
    id: 7,
    name: "Custom Formal Thobe",
    description:
      "Occasion-ready thobe with bespoke embroidery, premium buttons, and luxury fabric",
    price: "From 750 SAR",
    numericPrice: 750,
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=600&q=80",
  },
  {
    id: 8,
    name: "Kids Thobe",
    description:
      "Miniature craftsmanship — custom-fitted thobes for young gentlemen (ages 4-14)",
    price: "From 200 SAR",
    numericPrice: 200,
    category: "Kids",
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80",
  },
  {
    id: 9,
    name: "Thobe Alteration & Resizing",
    description:
      "Expert adjustments to fit, length, sleeves, or collar on any existing thobe",
    price: "From 80 SAR",
    numericPrice: 80,
    category: "Services",
    image:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80",
  },
  {
    id: 10,
    name: "Rush Tailoring (48hr)",
    description:
      "Need it fast? Full bespoke thobe with priority 48-hour turnaround",
    price: "+150 SAR add-on",
    numericPrice: 150,
    category: "Services",
    badge: "Express",
    image:
      "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&q=80",
  },
  {
    id: 11,
    name: "Fabric Consultation",
    description:
      "In-store guided session to explore fabrics, styles, and design options",
    price: "Free",
    numericPrice: 0,
    category: "Services",
    image:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&q=80",
  },
  {
    id: 12,
    name: "Group / Event Tailoring",
    description:
      "Coordinated thobes for weddings, Eid, or corporate events — 5+ pieces",
    price: "Custom Quote",
    numericPrice: 0,
    category: "Services",
    image:
      "https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=600&q=80",
  },
];

const badgeStyles: Record<string, string> = {
  Bestseller: "bg-desert-gold text-deep-oud",
  Premium: "bg-deep-oud text-desert-gold",
  New: "bg-emerald text-warm-white",
  Popular: "bg-desert-gold text-deep-oud",
  Express: "bg-deep-oud text-warm-white",
};

const badgeIcons: Record<string, typeof Sparkles> = {
  Bestseller: TrendingUp,
  Premium: Crown,
  New: Sparkles,
  Popular: TrendingUp,
  Express: Zap,
};

/* ───────────────── Page ───────────────── */

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activePriceRange, setActivePriceRange] = useState(0);
  const [activeSort, setActiveSort] = useState("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const heroRef = useScrollReveal();
  const heroBlurRef = useBlurReveal();
  const gridRef = useScrollReveal();
  const gridBlurRef = useBlurReveal();

  /* ── Filtering & sorting ── */
  const filtered = useMemo(() => {
    let result = [...products];

    // category
    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    // price range
    const range = priceRanges[activePriceRange];
    if (range.max !== Infinity || range.min !== 0) {
      result = result.filter(
        (p) => p.numericPrice >= range.min && p.numericPrice <= range.max
      );
    }

    // sort
    switch (activeSort) {
      case "price-asc":
        result.sort((a, b) => a.numericPrice - b.numericPrice);
        break;
      case "price-desc":
        result.sort((a, b) => b.numericPrice - a.numericPrice);
        break;
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [activeCategory, activePriceRange, activeSort]);

  const handleCategoryChange = (cat: string) => {
    if (cat === activeCategory) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveCategory(cat);
      setIsTransitioning(false);
    }, 200);
  };

  /* ── Shared sidebar content ── */
  const FilterPanel = ({ onClose }: { onClose?: () => void }) => (
    <div className="space-y-8">
      {/* Close (mobile only) */}
      {onClose && (
        <div className="flex items-center justify-between lg:hidden">
          <h3 className="font-heading text-lg font-semibold text-deep-oud">
            Filters
          </h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-ivory-sand transition-colors"
            aria-label="Close filters"
          >
            <X className="w-5 h-5 text-deep-oud" />
          </button>
        </div>
      )}

      {/* Category */}
      <div>
        <h4 className="font-heading text-sm font-semibold text-deep-oud uppercase tracking-widest mb-4">
          Category
        </h4>
        <div className="space-y-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                handleCategoryChange(cat);
                onClose?.();
              }}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-desert-gold/20 text-deep-oud"
                  : "text-taupe hover:bg-ivory-sand hover:text-deep-oud"
              }`}
            >
              {cat}
              <span className="float-right text-xs text-taupe">
                {cat === "All"
                  ? products.length
                  : products.filter((p) => p.category === cat).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-heading text-sm font-semibold text-deep-oud uppercase tracking-widest mb-4">
          Price Range
        </h4>
        <div className="space-y-2">
          {priceRanges.map((range, i) => (
            <button
              key={range.label}
              onClick={() => {
                setActivePriceRange(i);
                setIsTransitioning(true);
                setTimeout(() => setIsTransitioning(false), 200);
                onClose?.();
              }}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activePriceRange === i
                  ? "bg-desert-gold/20 text-deep-oud"
                  : "text-taupe hover:bg-ivory-sand hover:text-deep-oud"
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sort By */}
      <div>
        <h4 className="font-heading text-sm font-semibold text-deep-oud uppercase tracking-widest mb-4">
          Sort By
        </h4>
        <div className="space-y-2">
          {sortOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => {
                setActiveSort(opt.value);
                setIsTransitioning(true);
                setTimeout(() => setIsTransitioning(false), 200);
                onClose?.();
              }}
              className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm font-medium transition-all duration-300 ${
                activeSort === opt.value
                  ? "bg-desert-gold/20 text-deep-oud"
                  : "text-taupe hover:bg-ivory-sand hover:text-deep-oud"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />

      {/* ════════════ Hero Banner ════════════ */}
      <section
        ref={heroRef}
        className="relative bg-deep-oud pt-32 pb-20 overflow-hidden"
      >
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #C9A96E 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div
          ref={heroBlurRef}
          className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center"
        >
          <p className="blur-wait blur-delay-1 text-xs uppercase tracking-[0.3em] text-desert-gold mb-4 scroll-reveal">
            Al-Maher Tailoring
          </p>
          <h1 className="blur-wait blur-delay-2 font-heading text-4xl md:text-6xl font-bold text-warm-white mb-6 scroll-reveal">
            Our Collection
          </h1>
          <p className="blur-wait blur-delay-3 text-lg text-taupe max-w-2xl mx-auto leading-relaxed scroll-reveal">
            Browse our complete range of bespoke thobes, seasonal pieces, and
            expert tailoring services — each crafted with precision and care.
          </p>

          {/* Breadcrumb */}
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-taupe scroll-reveal blur-wait blur-delay-3">
            <Link
              href="/"
              className="hover:text-desert-gold transition-colors duration-300"
            >
              Home
            </Link>
            <span className="text-desert-gold">/</span>
            <span className="text-warm-white">Shop</span>
          </div>
        </div>
      </section>

      {/* ════════════ Main Content ════════════ */}
      <section className="bg-warm-white py-16 lg:py-24" ref={gridRef}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Mobile filter bar */}
          <div className="lg:hidden mb-8 flex items-center gap-3">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-3xl bg-ivory-sand text-deep-oud text-sm font-medium shadow-premium hover:bg-desert-gold/10 transition-all duration-300"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
            <div className="flex-1 flex items-center gap-2 px-5 py-3 rounded-3xl bg-ivory-sand text-sm text-taupe shadow-premium">
              <LayoutGrid className="w-4 h-4 text-desert-gold" />
              <span>
                {filtered.length} {filtered.length === 1 ? "item" : "items"}
              </span>
            </div>
            {/* Mobile sort dropdown */}
            <div className="relative">
              <select
                value={activeSort}
                onChange={(e) => {
                  setActiveSort(e.target.value);
                  setIsTransitioning(true);
                  setTimeout(() => setIsTransitioning(false), 200);
                }}
                className="appearance-none bg-ivory-sand rounded-3xl px-5 py-3 pr-10 text-sm font-medium text-deep-oud shadow-premium focus:outline-none focus:ring-2 focus:ring-desert-gold/30"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-taupe pointer-events-none" />
            </div>
          </div>

          {/* Mobile Filter Drawer */}
          {mobileFiltersOpen && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div
                className="absolute inset-0 bg-deep-oud/60 backdrop-blur-sm"
                onClick={() => setMobileFiltersOpen(false)}
              />
              <div className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-warm-white p-6 overflow-y-auto shadow-2xl">
                <FilterPanel onClose={() => setMobileFiltersOpen(false)} />
              </div>
            </div>
          )}

          <div className="flex gap-12">
            {/* ── Desktop Sidebar ── */}
            <aside className="hidden lg:block w-64 flex-shrink-0">
              <div className="sticky top-28 rounded-3xl bg-ivory-sand/60 p-6 shadow-premium">
                <div className="flex items-center gap-2 mb-8">
                  <SlidersHorizontal className="w-4 h-4 text-desert-gold" />
                  <h3 className="font-heading text-lg font-semibold text-deep-oud">
                    Filters
                  </h3>
                </div>
                <FilterPanel />
              </div>
            </aside>

            {/* ── Products Area ── */}
            <div className="flex-1 min-w-0">
              {/* Section header + count */}
              <div
                ref={gridBlurRef}
                className="flex items-end justify-between mb-10"
              >
                <div>
                  <p className="blur-wait blur-delay-1 text-xs uppercase tracking-[0.3em] text-desert-gold mb-2">
                    {activeCategory === "All"
                      ? "Full Collection"
                      : activeCategory}
                  </p>
                  <h2 className="blur-wait blur-delay-2 font-heading text-3xl md:text-4xl font-bold text-deep-oud">
                    {activeCategory === "All"
                      ? "All Products"
                      : activeCategory === "Services"
                        ? "Tailoring Services"
                        : `${activeCategory} Collection`}
                  </h2>
                </div>
                <p className="blur-wait blur-delay-3 hidden sm:block text-sm text-taupe">
                  Showing{" "}
                  <span className="font-semibold text-deep-oud">
                    {filtered.length}
                  </span>{" "}
                  {filtered.length === 1 ? "item" : "items"}
                </p>
              </div>

              {/* Desktop category pills (quick filter) */}
              <div className="hidden lg:flex flex-wrap gap-2 mb-10">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      activeCategory === cat
                        ? "bg-desert-gold/20 text-deep-oud shadow-premium"
                        : "bg-ivory-sand text-taupe hover:text-deep-oud hover:bg-desert-gold/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* ── Product Grid ── */}
              {filtered.length === 0 ? (
                <div className="text-center py-24 rounded-3xl bg-ivory-sand/40">
                  <Search className="w-12 h-12 text-taupe/40 mx-auto mb-4" />
                  <h3 className="font-heading text-xl font-semibold text-deep-oud mb-2">
                    No products found
                  </h3>
                  <p className="text-sm text-taupe mb-6">
                    Try adjusting your filters to find what you&apos;re looking
                    for.
                  </p>
                  <button
                    onClick={() => {
                      setActiveCategory("All");
                      setActivePriceRange(0);
                      setActiveSort("featured");
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-desert-gold/20 text-deep-oud text-sm font-medium hover:bg-desert-gold/30 transition-all duration-300"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div
                  className={`grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 transition-opacity duration-200 ${
                    isTransitioning ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {filtered.map((product, i) => {
                    const BadgeIcon = product.badge
                      ? badgeIcons[product.badge]
                      : null;
                    return (
                      <div
                        key={product.id}
                        className={`scroll-reveal stagger-${(i % 8) + 1} group rounded-3xl overflow-hidden bg-warm-white shadow-premium transition-all duration-300 hover:scale-[1.02]`}
                      >
                        {/* Image */}
                        <div className="relative aspect-square overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          {/* Badge */}
                          {product.badge && (
                            <span
                              className={`absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-medium ${badgeStyles[product.badge]}`}
                            >
                              {BadgeIcon && (
                                <BadgeIcon className="w-3 h-3 hidden sm:inline-block" />
                              )}
                              {product.badge}
                            </span>
                          )}
                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-deep-oud/0 group-hover:bg-deep-oud/20 transition-colors duration-300" />
                          {/* Hover View Details button */}
                          <Link
                            href={`/shop/${product.id}`}
                            className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-warm-white text-deep-oud px-5 py-2.5 rounded-full text-xs font-medium shadow-premium inline-flex items-center gap-1.5 whitespace-nowrap"
                            aria-label={`View details for ${product.name}`}
                          >
                            View Details
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>

                        {/* Info */}
                        <div className="p-4 sm:p-5">
                          <p className="text-[10px] uppercase tracking-[0.2em] text-taupe mb-1.5">
                            {product.category}
                          </p>
                          <h3 className="font-heading text-base sm:text-lg font-semibold text-deep-oud mb-1.5 leading-tight">
                            {product.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-taupe leading-relaxed mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <p className="text-sm font-semibold text-desert-gold">
                            {product.price}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Results summary */}
              {filtered.length > 0 && (
                <div className="mt-12 text-center">
                  <p className="text-sm text-taupe">
                    Showing all {filtered.length}{" "}
                    {filtered.length === 1 ? "result" : "results"}
                    {activeCategory !== "All" && (
                      <span>
                        {" "}
                        in{" "}
                        <span className="font-semibold text-deep-oud">
                          {activeCategory}
                        </span>
                      </span>
                    )}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ════════════ CTA Banner ════════════ */}
      <section className="bg-ivory-sand py-20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-4">
            Need Something Special?
          </p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-oud mb-4">
            Book a Free Consultation
          </h2>
          <p className="text-taupe max-w-xl mx-auto mb-8 leading-relaxed">
            Not sure which style or fabric suits you best? Visit our store for a
            complimentary one-on-one session with our master tailors.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-deep-oud text-warm-white text-sm font-medium hover:bg-deep-oud/90 transition-all duration-300 shadow-premium"
            >
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-warm-white text-deep-oud text-sm font-medium hover:bg-desert-gold/10 transition-all duration-300 shadow-premium"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
