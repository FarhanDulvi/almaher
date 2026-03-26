"use client";

import { useState } from "react";
import { useScrollReveal, useBlurReveal } from "@/hooks/useScrollReveal";
import { ArrowRight, Sparkles, Crown, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";

const categories = ["All", "Thobes", "Seasonal", "Formal", "Kids", "Services"];

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  badge?: string;
  image: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Classic Saudi Thobe",
    description: "Timeless straight-cut thobe in premium cotton — the everyday essential",
    price: "From 350 SAR",
    category: "Thobes",
    badge: "Bestseller",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
  },
  {
    id: 2,
    name: "Executive Thobe",
    description: "Elevated tailoring with French seams, mother-of-pearl buttons, and a refined collar",
    price: "From 550 SAR",
    category: "Thobes",
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80",
  },
  {
    id: 3,
    name: "Emirati Thobe",
    description: "Elegant Emirati-style cut with distinctive collar and tapered silhouette",
    price: "From 400 SAR",
    category: "Thobes",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80",
  },
  {
    id: 4,
    name: "Kuwaiti Thobe",
    description: "Relaxed-fit Kuwaiti style with a classic single-button neckline",
    price: "From 400 SAR",
    category: "Thobes",
    image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=600&q=80",
  },
  {
    id: 5,
    name: "Linen Summer Thobe",
    description: "Lightweight linen blend for warmer months — breathable and crisp",
    price: "From 450 SAR",
    category: "Seasonal",
    badge: "New",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
  },
  {
    id: 6,
    name: "Winter Wool Blend Thobe",
    description: "Soft wool-blend fabric with a structured drape for cooler evenings",
    price: "From 500 SAR",
    category: "Seasonal",
    image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&q=80",
  },
  {
    id: 7,
    name: "Custom Formal Thobe",
    description: "Occasion-ready thobe with bespoke embroidery, premium buttons, and luxury fabric",
    price: "From 750 SAR",
    category: "Formal",
    image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?w=600&q=80",
  },
  {
    id: 8,
    name: "Kids Thobe",
    description: "Miniature craftsmanship — custom-fitted thobes for young gentlemen (ages 4-14)",
    price: "From 200 SAR",
    category: "Kids",
    badge: "Popular",
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=600&q=80",
  },
  {
    id: 9,
    name: "Thobe Alteration & Resizing",
    description: "Expert adjustments to fit, length, sleeves, or collar on any existing thobe",
    price: "From 80 SAR",
    category: "Services",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80",
  },
  {
    id: 10,
    name: "Rush Tailoring (48hr)",
    description: "Need it fast? Full bespoke thobe with priority 48-hour turnaround",
    price: "+150 SAR add-on",
    category: "Services",
    badge: "Express",
    image: "https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600&q=80",
  },
  {
    id: 11,
    name: "Fabric Consultation",
    description: "In-store guided session to explore fabrics, styles, and design options",
    price: "Free",
    category: "Services",
    image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&q=80",
  },
  {
    id: 12,
    name: "Group / Event Tailoring",
    description: "Coordinated thobes for weddings, Eid, or corporate events — 5+ pieces",
    price: "Custom Quote",
    category: "Services",
    image: "https://images.unsplash.com/photo-1529720317453-c8da503f2051?w=600&q=80",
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

export default function ProductsGrid() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const ref = useScrollReveal();
  const blurRef = useBlurReveal();

  const filtered =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleCategoryChange = (cat: string) => {
    if (cat === activeCategory) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveCategory(cat);
      setIsTransitioning(false);
    }, 200);
  };

  return (
    <section id="services" className="py-24 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12" ref={blurRef}>
          <p className="blur-wait blur-delay-1 text-xs uppercase tracking-[0.3em] text-desert-gold mb-4">
            Our Collection
          </p>
          <h2 className="blur-wait blur-delay-2 font-heading text-4xl md:text-5xl font-bold text-deep-oud text-balance mb-4">
            Thobes & Services
          </h2>
          <p className="blur-wait blur-delay-3 text-lg text-taupe max-w-xl mx-auto">
            From classic cuts to bespoke formal wear — find your perfect thobe.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center mb-12">
          <div className="relative inline-flex flex-wrap justify-center bg-warm-white rounded-full p-1 shadow-premium">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`relative z-10 px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === cat
                    ? "text-deep-oud"
                    : "text-taupe hover:text-deep-oud"
                }`}
                aria-label={`Filter by ${cat}`}
              >
                {activeCategory === cat && (
                  <span
                    className="absolute inset-0 bg-desert-gold/20 rounded-full transition-all duration-300"
                    style={{ zIndex: -1 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-opacity duration-200 ${
            isTransitioning ? "opacity-0" : "opacity-100"
          }`}
        >
          {filtered.map((product, i) => {
            const BadgeIcon = product.badge ? badgeIcons[product.badge] : null;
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
                  {product.badge && (
                    <span
                      className={`absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${badgeStyles[product.badge]}`}
                    >
                      {BadgeIcon && <BadgeIcon className="w-3 h-3" />}
                      {product.badge}
                    </span>
                  )}
                  <div className="absolute inset-0 bg-deep-oud/0 group-hover:bg-deep-oud/20 transition-colors duration-300" />
                  <Link
                    href="/shop"
                    className="absolute bottom-4 right-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-warm-white text-deep-oud px-4 py-2 rounded-full text-xs font-medium shadow-premium inline-flex items-center gap-1.5"
                    aria-label={`View details for ${product.name}`}
                  >
                    View Details
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {/* Info */}
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-taupe mb-1.5">
                    {product.category}
                  </p>
                  <h3 className="font-heading text-lg font-semibold text-deep-oud mb-1.5 leading-tight">
                    {product.name}
                  </h3>
                  <p className="text-sm text-taupe leading-relaxed mb-3 line-clamp-2">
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

        {/* View All */}
        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 text-sm font-medium text-deep-oud hover:text-desert-gold transition-colors duration-300 uppercase tracking-wide"
            aria-label="View all products and services"
          >
            View Full Collection
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
}
