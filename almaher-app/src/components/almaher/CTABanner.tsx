"use client";

import { useScrollReveal, useBlurReveal } from "@/hooks/useScrollReveal";
import { Ruler, Palette, Package, ArrowRight } from "lucide-react";
import Link from "next/link";

const valueProps = [
  {
    icon: Ruler,
    title: "Precision Fit",
    description: "15+ body measurements for a thobe that\u2019s truly yours",
  },
  {
    icon: Palette,
    title: "Premium Fabrics",
    description: "Hand-selected cotton, linen, and wool from trusted mills",
  },
  {
    icon: Package,
    title: "Reliable Delivery",
    description: "Ready when promised, or we make it right",
  },
];

export default function CTABanner() {
  const ref = useScrollReveal();
  const blurRef = useBlurReveal();

  return (
    <section className="py-24 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="scroll-reveal relative rounded-3xl overflow-hidden min-h-[400px] flex items-center">
          {/* Background */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80"
              alt="Tailoring workshop"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-deep-oud/85" />
          </div>

          {/* Content */}
          <div className="relative z-10 w-full p-8 md:p-16 text-center" ref={blurRef}>
            <h2 className="blur-wait blur-delay-1 font-heading text-3xl md:text-5xl font-bold text-warm-white text-balance mb-12">
              Your Perfect Thobe Is{" "}
              <span className="text-desert-gold">One Fitting Away</span>
            </h2>

            {/* Value Props */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {valueProps.map((prop, i) => (
                <div
                  key={prop.title}
                  className={`scroll-reveal stagger-${i + 1} flex flex-col items-center text-center`}
                >
                  <div className="w-14 h-14 rounded-2xl bg-desert-gold/20 flex items-center justify-center mb-4">
                    <prop.icon className="w-6 h-6 text-desert-gold" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold text-warm-white mb-1">
                    {prop.title}
                  </h3>
                  <p className="text-sm text-warm-white/60">
                    {prop.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 bg-desert-gold text-deep-oud px-8 py-4 rounded-full font-medium text-sm uppercase tracking-wide hover:bg-desert-gold/90 transition-all duration-300"
              aria-label="Book your fitting today"
            >
              Book Your Fitting Today
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
