"use client";

import { useScrollReveal, useBlurReveal } from "@/hooks/useScrollReveal";
import { Fingerprint, Palette, Sparkles } from "lucide-react";

const features = [
  {
    icon: Fingerprint,
    title: "Your Body, Our Blueprint",
    description:
      "Unlike standard tailors, we measure you — not a sample garment. Every thobe is drafted from 15+ precise body points for a fit that moves with you.",
  },
  {
    icon: Palette,
    title: "Fabrics Worth Wearing",
    description:
      "We source premium cotton, linen, and wool blends from trusted mills. Our tailor personally guides you through weight, drape, and finish so you choose with confidence.",
  },
  {
    icon: Sparkles,
    title: "Stitched with Intention",
    description:
      "From collar construction to cuff finishing, every detail is deliberate. We honor traditional Saudi tailoring while refining it for the modern gentleman.",
  },
];

export default function BentoFeatures() {
  const ref = useScrollReveal();
  const blurRef = useBlurReveal();

  return (
    <section id="features" className="py-24 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16" ref={blurRef}>
          <p className="blur-wait blur-delay-1 text-xs uppercase tracking-[0.3em] text-desert-gold mb-4">
            Why Al-Maher
          </p>
          <h2 className="blur-wait blur-delay-2 font-heading text-4xl md:text-5xl font-bold text-deep-oud text-balance mb-4">
            Crafted Different
          </h2>
          <p className="blur-wait blur-delay-3 text-lg text-taupe max-w-xl mx-auto">
            Every thobe begins with you — your measurements, your fabric, your style.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left column: 3 feature cards */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className={`scroll-reveal stagger-${i + 1} group p-6 rounded-3xl bg-warm-white shadow-premium transition-all duration-300 hover:scale-[1.02]`}
              >
                <div className="w-12 h-12 rounded-2xl bg-desert-gold/10 flex items-center justify-center mb-4">
                  <feature.icon
                    className="w-5 h-5 text-desert-gold"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-heading text-xl font-semibold text-deep-oud mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-taupe leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right column: Large visual block */}
          <div className="lg:col-span-2 scroll-reveal stagger-2">
            <div className="relative h-full min-h-[500px] rounded-3xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80"
                alt="Finished thobe displayed on mannequin in the workshop"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-deep-oud/80 via-deep-oud/20 to-transparent" />

              {/* Overlay Card */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="bg-warm-white/95 backdrop-blur-sm rounded-3xl p-6 shadow-premium max-w-md">
                  <p className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-2">
                    10+ Years of Craft
                  </p>
                  <p className="font-heading text-lg text-deep-oud italic leading-relaxed">
                    &ldquo;We don&apos;t just sew thobes — we build confidence.&rdquo;
                  </p>
                  <p className="text-sm text-taupe mt-2">
                    — Mahmoud, Master Tailor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
