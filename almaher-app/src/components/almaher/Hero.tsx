"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80"
          alt="Master tailor measuring premium fabric"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-deep-oud/90 via-deep-oud/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-oud via-deep-oud/30 to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-32 pb-24">
        <div className="max-w-2xl">
          {/* Label */}
          <p
            className={`text-xs uppercase tracking-[0.3em] text-desert-gold mb-6 ${
              loaded ? "animate-blur-in-delay-1" : "opacity-0"
            }`}
          >
            Bespoke Men&apos;s Tailoring — Jeddah
          </p>

          {/* Headline */}
          <h1
            className={`font-heading text-5xl md:text-7xl font-bold text-warm-white leading-[1.1] text-balance mb-6 ${
              loaded ? "animate-blur-in-delay-2" : "opacity-0"
            }`}
          >
            Tailored to You.{" "}
            <span className="text-desert-gold">Perfected</span> by Hand.
          </h1>

          {/* Subheadline */}
          <p
            className={`text-lg md:text-xl text-warm-white/70 max-w-lg mb-10 leading-relaxed ${
              loaded ? "animate-blur-in-delay-3" : "opacity-0"
            }`}
          >
            Jeddah&apos;s trusted master tailor — crafting bespoke thobes with
            precision measurements, premium fabrics, and over a decade of
            excellence.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row items-start gap-4 ${
              loaded ? "animate-blur-in-delay-3" : "opacity-0"
            }`}
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-desert-gold text-deep-oud px-8 py-4 rounded-full font-medium text-sm uppercase tracking-wide hover:bg-desert-gold/90 transition-all duration-300"
              aria-label="Book your fitting appointment"
            >
              Book Your Fitting
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/#features"
              className="group inline-flex items-center gap-2 text-warm-white/80 hover:text-desert-gold px-4 py-4 text-sm uppercase tracking-wide transition-colors duration-300"
              aria-label="Learn about our craft"
            >
              Explore Our Craft
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
        <span className="text-[10px] uppercase tracking-[0.3em] text-warm-white/50">
          Scroll
        </span>
        <div className="w-px h-12 bg-warm-white/30 animate-pulse-line origin-top" />
      </div>
    </section>
  );
}
