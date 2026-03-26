"use client";

import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

const shopLinks = [
  { label: "Classic Thobes", href: "/shop" },
  { label: "Premium Collection", href: "/shop" },
  { label: "Seasonal Collection", href: "/shop" },
  { label: "Kids\u2019 Thobes", href: "/shop" },
  { label: "Alterations", href: "/shop" },
];

const aboutLinks = [
  { label: "Our Story", href: "/about" },
  { label: "The Workshop", href: "/about" },
  { label: "Fabric Guide", href: "/shop" },
  { label: "Size Guide", href: "/shop" },
  { label: "Blog", href: "/" },
];

const supportLinks = [
  { label: "Book a Fitting", href: "/contact" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/contact" },
  { label: "Delivery & Turnaround", href: "/contact" },
  { label: "Privacy Policy", href: "/" },
];

const socialLinks = [
  { label: "TikTok", href: "https://www.tiktok.com/@top_almaher_ksa_jed", icon: "T" },
  { label: "Instagram", href: "#", icon: "I" },
  { label: "WhatsApp", href: "https://wa.me/966543197659", icon: "W" },
  { label: "Snapchat", href: "#", icon: "S" },
];

export default function Footer() {
  return (
    <footer className="relative bg-deep-oud text-warm-white overflow-hidden">
      {/* Giant watermark */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none"
        aria-hidden="true"
      >
        <span className="font-heading text-[200px] md:text-[400px] font-bold text-warm-white/[0.03] whitespace-nowrap leading-none">
          Al-Maher
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-heading text-2xl font-bold text-warm-white">
                Al-Maher
              </span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-desert-gold">
                \u0627\u0644\u0645\u0627\u0647\u0631
              </span>
            </Link>
            <p className="text-sm text-warm-white/50 leading-relaxed mb-6">
              Bespoke thobes, crafted with precision and pride — since Jeddah.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-warm-white/10 flex items-center justify-center text-sm font-medium text-warm-white/60 hover:bg-desert-gold hover:text-deep-oud transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-6 font-medium">
              Shop
            </h3>
            <ul className="flex flex-col gap-3">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-white/50 hover:text-desert-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-6 font-medium">
              About
            </h3>
            <ul className="flex flex-col gap-3">
              {aboutLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-white/50 hover:text-desert-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-desert-gold mb-6 font-medium">
              Support
            </h3>
            <ul className="flex flex-col gap-3">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-warm-white/50 hover:text-desert-gold transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-warm-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-warm-white/40">
          <p>&copy; 2026 Thobe Al-Maher. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              Al-Mishrifah, Jeddah
            </span>
            <a
              href="tel:+966543197659"
              className="inline-flex items-center gap-1.5 hover:text-desert-gold transition-colors duration-300"
            >
              <Phone className="w-3.5 h-3.5" />
              +966 54 319 7659
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-desert-gold transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/" className="hover:text-desert-gold transition-colors duration-300">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
