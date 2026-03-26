"use client";

import { useState, FormEvent } from "react";
import { useBlurReveal } from "@/hooks/useScrollReveal";
import { Check, ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const blurRef = useBlurReveal();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 bg-ivory-sand">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center" ref={blurRef}>
          <h2 className="blur-wait blur-delay-1 font-heading text-3xl md:text-5xl font-bold text-deep-oud text-balance mb-4">
            Stay Sharp. Stay First.
          </h2>
          <p className="blur-wait blur-delay-2 text-lg text-taupe mb-10">
            New fabrics, seasonal collections, and exclusive offers — delivered
            to your inbox before anyone else.
          </p>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="blur-wait blur-delay-3 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 px-6 py-4 rounded-full bg-warm-white/80 backdrop-blur-sm border border-deep-oud/10 text-deep-oud placeholder:text-taupe/60 text-sm focus:outline-none focus:ring-2 focus:ring-desert-gold/30 transition-all duration-300"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 bg-desert-gold text-deep-oud px-6 py-4 rounded-full font-medium text-sm uppercase tracking-wide hover:bg-desert-gold/90 transition-all duration-300"
                aria-label="Join the mailing list"
              >
                Join the List
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          ) : (
            <div className="blur-wait blur-delay-3 blur-visible flex flex-col items-center gap-3 animate-fade-in-up">
              <div className="w-14 h-14 rounded-full bg-emerald/10 flex items-center justify-center">
                <Check className="w-6 h-6 text-emerald" />
              </div>
              <p className="font-heading text-xl font-semibold text-deep-oud">
                Welcome to the list!
              </p>
              <p className="text-sm text-taupe">
                You will be the first to know about new collections.
              </p>
            </div>
          )}

          <p className="blur-wait blur-delay-3 text-xs text-taupe/60 mt-6">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
