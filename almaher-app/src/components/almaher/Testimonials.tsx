"use client";

import { useBlurReveal } from "@/hooks/useScrollReveal";
import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  city: string;
  rating: number;
  quote: string;
  service: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "\u0646\u0627\u064A\u0641 \u0627\u0644\u0642\u062D\u0637\u0627\u0646\u064A",
    city: "Jeddah",
    rating: 5,
    quote: "Flawless fit from the very first wearing. Mahmoud\u2019s measurements are incredibly precise \u2014 I\u2019ve never had a thobe sit this well.",
    service: "Classic Saudi Thobe",
  },
  {
    id: 2,
    name: "\u0639\u0632\u064A\u0632 \u0628\u0627\u0639\u0634\u0646",
    city: "Jeddah",
    rating: 5,
    quote: "I\u2019ve been coming here for years. The craftsmanship is outstanding and Muhammad treats every customer like family.",
    service: "Executive Thobe",
  },
  {
    id: 3,
    name: "Ahmed R.",
    city: "Jeddah",
    rating: 5,
    quote: "Precision in measurements, quality fabrics, and they delivered exactly on the promised date. Everything you want in a tailor.",
    service: "Custom Formal Thobe",
  },
  {
    id: 4,
    name: "Abdoo K.",
    city: "Jeddah",
    rating: 5,
    quote: "Excellent for men\u2019s clothing tailoring. The attention to detail sets them apart from every other tailor I\u2019ve tried in the city.",
    service: "Classic Saudi Thobe",
  },
  {
    id: 5,
    name: "Medo S.",
    city: "Jeddah",
    rating: 5,
    quote: "The work is remarkably excellent \u2014 mashallah. You can feel the difference in every stitch compared to machine-made thobes.",
    service: "Linen Summer Thobe",
  },
  {
    id: 6,
    name: "\u0641\u0647\u062F \u0627\u0644\u0645\u0627\u0644\u0643\u064A",
    city: "Jeddah",
    rating: 5,
    quote: "Ordered five thobes for my brothers before Eid. Every single one fit perfectly. The group service was smooth and well-organized.",
    service: "Group Tailoring",
  },
  {
    id: 7,
    name: "\u062E\u0627\u0644\u062F \u0627\u0644\u0639\u062A\u064A\u0628\u064A",
    city: "Makkah",
    rating: 5,
    quote: "Worth the drive from Makkah. Abu Hya takes real body measurements \u2014 not from a template \u2014 and you can feel the difference immediately.",
    service: "Classic Saudi Thobe",
  },
  {
    id: 8,
    name: "Omar J.",
    city: "Jeddah",
    rating: 4,
    quote: "Great quality and very professional. Slightly longer wait during Ramadan rush but the result was worth every day.",
    service: "Executive Thobe",
  },
  {
    id: 9,
    name: "\u064A\u0648\u0633\u0641 \u0627\u0644\u062D\u0631\u0628\u064A",
    city: "Jeddah",
    rating: 5,
    quote: "My son\u2019s first custom thobe \u2014 he looked like a little gentleman. Mahmoud was so patient with the fitting. We\u2019ll be back every year.",
    service: "Kids\u2019 Thobe",
  },
];

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="p-6 rounded-3xl bg-warm-white shadow-premium mb-5 transition-all duration-300 hover:scale-[1.02]">
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < t.rating ? "fill-desert-gold text-desert-gold" : "text-deep-oud/10"
            }`}
          />
        ))}
      </div>
      <p className="font-heading text-base italic text-deep-oud/80 leading-relaxed mb-4">
        &ldquo;{t.quote}&rdquo;
      </p>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-deep-oud">{t.name}</p>
          <p className="text-xs text-taupe">{t.city}</p>
        </div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-taupe bg-ivory-sand px-3 py-1 rounded-full whitespace-nowrap">
          {t.service}
        </span>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const blurRef = useBlurReveal();

  const col1 = testimonials.filter((_, i) => i % 3 === 0);
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  const col1Double = [...col1, ...col1];
  const col2Double = [...col2, ...col2];
  const col3Double = [...col3, ...col3];

  return (
    <section className="py-24 bg-ivory-sand overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16" ref={blurRef}>
          <p className="blur-wait blur-delay-1 text-xs uppercase tracking-[0.3em] text-desert-gold mb-4">
            Client Stories
          </p>
          <h2 className="blur-wait blur-delay-2 font-heading text-4xl md:text-5xl font-bold text-deep-oud text-balance mb-4">
            Trusted by Hundreds
          </h2>
          <p className="blur-wait blur-delay-3 text-lg text-taupe max-w-xl mx-auto">
            Rated 4.9 stars — hear from the gentlemen who keep coming back.
          </p>
        </div>

        <div className="relative h-[600px] overflow-hidden mask-gradient-y">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 h-full">
            <div className="overflow-hidden hidden md:block">
              <div className="animate-scroll-down">
                {col1Double.map((t, i) => (
                  <TestimonialCard key={`c1-${t.id}-${i}`} t={t} />
                ))}
              </div>
            </div>
            <div className="overflow-hidden">
              <div className="animate-scroll-up">
                {col2Double.map((t, i) => (
                  <TestimonialCard key={`c2-${t.id}-${i}`} t={t} />
                ))}
              </div>
            </div>
            <div className="overflow-hidden hidden md:block">
              <div className="animate-scroll-down">
                {col3Double.map((t, i) => (
                  <TestimonialCard key={`c3-${t.id}-${i}`} t={t} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
