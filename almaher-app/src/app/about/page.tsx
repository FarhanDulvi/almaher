"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/almaher/Navbar";
import Footer from "@/components/almaher/Footer";
import WhatsAppButton from "@/components/almaher/WhatsAppButton";
import { useScrollReveal, useBlurReveal } from "@/hooks/useScrollReveal";
import {
  Ruler,
  Shield,
  Heart,
  Landmark,
  ClipboardList,
  Scaling,
  Palette,
  Scissors,
  Pen,
  UserCheck,
  Truck,
} from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We sit with you over Arabic coffee, discuss your vision, preferred style, and the occasion you are dressing for.",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Measurement",
    description:
      "Over 20 precise body measurements are taken by hand, ensuring every curve and proportion is captured.",
    icon: Scaling,
  },
  {
    number: "03",
    title: "Fabric Selection",
    description:
      "Choose from our curated collection of imported premium fabrics sourced from Italy, Japan, and the UAE.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Cutting",
    description:
      "Your pattern is drafted and cut by the master tailor himself, with zero tolerance for error.",
    icon: Scissors,
  },
  {
    number: "05",
    title: "Stitching",
    description:
      "Every seam is sewn with meticulous care, blending traditional hand-finishing with precision machinery.",
    icon: Pen,
  },
  {
    number: "06",
    title: "Fitting",
    description:
      "You try the garment on for a personal fitting session where we refine every detail to perfection.",
    icon: UserCheck,
  },
  {
    number: "07",
    title: "Delivery",
    description:
      "Your finished garment is pressed, inspected, and delivered to you ready to wear with pride.",
    icon: Truck,
  },
];

const values = [
  {
    icon: Ruler,
    title: "Precision",
    description:
      "Every stitch, every measurement, every cut is executed with exacting standards. We believe perfection lives in the millimeters.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description:
      "We use only the materials we promise, honor every deadline, and stand behind every garment that leaves our workshop.",
  },
  {
    icon: Heart,
    title: "Hospitality",
    description:
      "Our atelier is an extension of our home. Every client is welcomed as a guest and treated with the warmth of Saudi tradition.",
  },
  {
    icon: Landmark,
    title: "Heritage",
    description:
      "We preserve the art of traditional Arabian tailoring while embracing modern techniques to serve today's gentleman.",
  },
];

const workshopImages = [
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80",
    alt: "Master tailor hand-stitching a garment",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1507679799987-c73b4177b6ce?w=600&q=80",
    alt: "Premium fabric rolls on wooden shelves",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1612731486606-2a5c34e4e2c1?w=600&q=80",
    alt: "Precision cutting tools and measuring tape",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    alt: "Close-up of hand-sewn buttonhole detail",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&q=80",
    alt: "Thread spools in a rainbow of colors",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&q=80",
    alt: "Tailor pressing a finished garment",
    span: "",
  },
];

export default function AboutPage() {
  const [loaded, setLoaded] = useState(false);
  const storyRef = useScrollReveal();
  const processRef = useScrollReveal();
  const workshopRef = useScrollReveal();
  const valuesRef = useScrollReveal();
  const heroBlurRef = useBlurReveal();

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <main>
        {/* ── Hero ── */}
        <section
          ref={heroBlurRef}
          className="relative h-[60vh] min-h-[420px] flex items-center overflow-hidden"
        >
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80"
              alt="Inside a bespoke tailoring atelier"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-oud/90 via-deep-oud/70 to-deep-oud/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-oud/80 via-transparent to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
            <div className="max-w-3xl">
              <p
                className={`blur-wait blur-delay-1 text-xs uppercase tracking-[0.3em] text-desert-gold mb-4 ${
                  loaded ? "blur-visible" : ""
                }`}
              >
                Our Story
              </p>
              <h1
                className={`blur-wait blur-delay-2 font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-warm-white leading-[1.1] text-balance mb-6 ${
                  loaded ? "blur-visible" : ""
                }`}
              >
                A Decade of Mastering{" "}
                <span className="text-desert-gold">the Stitch</span>
              </h1>
              <p
                className={`blur-wait blur-delay-3 text-lg md:text-xl text-warm-white/70 max-w-2xl leading-relaxed ${
                  loaded ? "blur-visible" : ""
                }`}
              >
                From a young apprentice&apos;s first needle to Jeddah&apos;s
                trusted master tailor &mdash; this is Mahmoud&apos;s journey of
                craft, conviction, and an unwavering love for the art of
                tailoring.
              </p>
            </div>
          </div>
        </section>

        {/* ── Origin Story ── */}
        <section
          ref={storyRef}
          className="py-24 bg-warm-white"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <div className="scroll-reveal stagger-1">
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1507679799987-c73b4177b6ce?w=800&q=80"
                    alt="Mahmoud at work in his tailoring workshop"
                    className="w-full rounded-3xl object-cover aspect-[4/5] shadow-premium"
                  />
                  <div className="absolute -bottom-6 -right-6 bg-desert-gold text-deep-oud rounded-3xl px-8 py-5 shadow-premium hidden lg:block">
                    <p className="font-heading text-3xl font-bold">10+</p>
                    <p className="text-sm font-medium tracking-wide">
                      Years of Craft
                    </p>
                  </div>
                </div>
              </div>

              {/* Text */}
              <div className="scroll-reveal stagger-2">
                <p className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-4 font-medium">
                  Where It All Began
                </p>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-deep-oud mb-8 leading-tight">
                  From Apprentice to{" "}
                  <span className="text-desert-gold">Master Tailor</span>
                </h2>

                <div className="space-y-5 text-taupe leading-relaxed font-body">
                  <p>
                    Mahmoud&apos;s story begins in a modest workshop tucked
                    within the winding alleys of old Jeddah. At just fifteen, he
                    picked up his first needle under the watchful eye of a master
                    tailor who had dressed three generations of Saudi families.
                    Those early years were defined by patience &mdash; learning
                    to feel fabric weight between the fingers, to cut with
                    instinct, and to sew with the kind of precision that only
                    comes from thousands of hours of practice.
                  </p>
                  <p>
                    As the years unfolded, Mahmoud traveled across the Gulf,
                    studying traditional Emirati and Omani garment construction,
                    absorbing the subtleties that make each regional style
                    unique. He spent seasons sourcing fabrics in Milan and Tokyo,
                    building relationships with the world&apos;s finest mills
                    and learning the science behind truly exceptional textiles.
                  </p>
                  <p>
                    In 2015, he returned to Jeddah and founded Al-Maher &mdash;
                    Arabic for &ldquo;The Skilled One&rdquo; &mdash; a name
                    chosen not out of arrogance, but as a daily promise to every
                    client who walks through the door. What started as a
                    one-chair atelier has grown into one of the city&apos;s most
                    respected bespoke tailoring houses, serving professionals,
                    dignitaries, and families who value garments made with soul.
                  </p>
                  <p>
                    Today, every thobe, bisht, and shirt that leaves
                    Al-Maher&apos;s workshop carries the same philosophy Mahmoud
                    learned on his very first day: measure twice, cut once, and
                    never let a garment leave your hands unless you would proudly
                    wear it yourself.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Our Process ── */}
        <section
          ref={processRef}
          className="py-24 bg-ivory-sand"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            {/* Section heading */}
            <div className="text-center mb-20 scroll-reveal stagger-1">
              <p className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-4 font-medium">
                Our Process
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-deep-oud mb-6">
                Seven Steps to{" "}
                <span className="text-desert-gold">Perfection</span>
              </h2>
              <p className="text-taupe max-w-2xl mx-auto leading-relaxed">
                Every bespoke garment follows a meticulous journey from the
                first handshake to the final stitch. Here is how we bring your
                vision to life.
              </p>
            </div>

            {/* Timeline */}
            <div className="relative">
              {/* Desktop horizontal line */}
              <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-desert-gold/30" />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-8 lg:gap-4">
                {processSteps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.number}
                      className={`scroll-reveal stagger-${i + 1} relative flex flex-col items-center text-center`}
                    >
                      {/* Number circle */}
                      <div className="relative z-10 w-24 h-24 lg:w-20 lg:h-20 rounded-full bg-deep-oud flex items-center justify-center mb-5 shadow-premium">
                        <Icon className="w-8 h-8 lg:w-6 lg:h-6 text-desert-gold" />
                      </div>

                      {/* Vertical line on mobile */}
                      {i < processSteps.length - 1 && (
                        <div className="lg:hidden absolute top-24 left-1/2 -translate-x-px w-px h-8 bg-desert-gold/30" />
                      )}

                      <span className="text-[10px] uppercase tracking-[0.25em] text-desert-gold font-medium mb-2">
                        Step {step.number}
                      </span>
                      <h3 className="font-heading text-base font-bold text-deep-oud mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs text-taupe leading-relaxed max-w-[180px]">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── The Workshop ── */}
        <section
          ref={workshopRef}
          className="py-24 bg-warm-white"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 scroll-reveal stagger-1">
              <p className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-4 font-medium">
                The Workshop
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-deep-oud mb-6">
                Where the <span className="text-desert-gold">Magic</span>{" "}
                Happens
              </h2>
              <p className="text-taupe max-w-2xl mx-auto leading-relaxed">
                Step inside Al-Maher&apos;s atelier &mdash; a space where
                heritage meets craft, and every surface tells a story of
                dedication.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 scroll-reveal stagger-2">
              {workshopImages.map((img, i) => (
                <div
                  key={i}
                  className={`${img.span} overflow-hidden rounded-3xl group`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover aspect-square transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Values ── */}
        <section
          ref={valuesRef}
          className="py-24 bg-ivory-sand"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 scroll-reveal stagger-1">
              <p className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-4 font-medium">
                What We Stand For
              </p>
              <h2 className="font-heading text-3xl md:text-5xl font-bold text-deep-oud mb-6">
                Our <span className="text-desert-gold">Values</span>
              </h2>
              <p className="text-taupe max-w-2xl mx-auto leading-relaxed">
                These four principles guide every decision we make, from the
                fabrics we source to the way we welcome you into our space.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, i) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className={`scroll-reveal stagger-${i + 2} bg-warm-white rounded-3xl p-8 shadow-premium hover:shadow-xl transition-shadow duration-500 text-center`}
                  >
                    <div className="w-16 h-16 rounded-full bg-desert-gold/10 flex items-center justify-center mx-auto mb-6">
                      <Icon className="w-7 h-7 text-desert-gold" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-deep-oud mb-3">
                      {value.title}
                    </h3>
                    <p className="text-sm text-taupe leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
