"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, ShoppingBag } from "lucide-react";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-4 left-4 right-4 z-50 transition-all duration-500 rounded-3xl ${
        visible
          ? "opacity-100 scale-100"
          : "opacity-0 scale-95"
      } ${
        scrolled
          ? "bg-[rgba(250,250,247,0.85)] shadow-premium"
          : "bg-[rgba(255,255,255,0.4)]"
      } backdrop-blur-md border border-[rgba(255,255,255,0.32)]`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          {/* Left: Nav links (desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-deep-oud/70 hover:text-deep-oud transition-colors duration-300 tracking-wide uppercase"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Center: Logo */}
          <Link
            href="/"
            className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 flex flex-col items-center"
          >
            <span className="font-heading text-2xl font-bold text-deep-oud tracking-tight">
              Al-Maher
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-taupe -mt-0.5">
              الماهر
            </span>
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+966543197659"
              className="hidden md:flex items-center gap-2 text-sm text-deep-oud/70 hover:text-desert-gold transition-colors duration-300"
              aria-label="Call us"
            >
              <Phone className="w-4 h-4" />
            </a>
            <Link
              href="/shop"
              className="hidden md:flex items-center gap-2 text-sm text-deep-oud/70 hover:text-desert-gold transition-colors duration-300"
              aria-label="Shop"
            >
              <ShoppingBag className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-deep-oud"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            isOpen ? "max-h-64 opacity-100 pb-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-2 border-t border-deep-oud/10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-deep-oud/70 hover:text-deep-oud transition-colors duration-300 tracking-wide uppercase py-1"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:+966543197659"
              className="flex items-center gap-2 text-sm text-deep-oud/70 hover:text-desert-gold transition-colors duration-300 py-1"
            >
              <Phone className="w-4 h-4" />
              +966 54 319 7659
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
