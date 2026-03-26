"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Ruler, Star, Clock, Scissors } from "lucide-react";

const badges = [
  {
    icon: Ruler,
    title: "Precision Body Mapping",
    description: "Direct measurements taken on you — no template shortcuts",
  },
  {
    icon: Star,
    title: "4.9-Star Rated",
    description: "Trusted by hundreds of clients across Jeddah",
  },
  {
    icon: Clock,
    title: "On-Time, Every Time",
    description: "Guaranteed delivery by your promised date",
  },
  {
    icon: Scissors,
    title: "Master Craftsmanship",
    description: "Every stitch by our senior tailor with 10+ years of experience",
  },
];

export default function TrustBadges() {
  const ref = useScrollReveal();

  return (
    <section className="bg-ivory-sand py-16 md:py-20" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {badges.map((badge, i) => (
            <div
              key={badge.title}
              className={`scroll-reveal stagger-${i + 1} flex flex-col items-center text-center p-6 rounded-3xl bg-warm-white shadow-premium transition-all duration-300 hover:scale-[1.02]`}
            >
              <div className="w-14 h-14 rounded-2xl bg-desert-gold/10 flex items-center justify-center mb-4">
                <badge.icon className="w-6 h-6 text-desert-gold" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-deep-oud mb-2">
                {badge.title}
              </h3>
              <p className="text-sm text-taupe leading-relaxed">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
