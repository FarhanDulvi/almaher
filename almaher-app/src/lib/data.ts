export const siteConfig = {
  name: "Al-Maher",
  nameArabic: "الماهر",
  fullName: "Thobe Al-Maher",
  tagline: "Bespoke thobes, crafted with precision and pride — since Jeddah.",
  phone: "+966 54 319 7659",
  phoneDisplay: "054 319 7659",
  address: "Al-Mishrifah, Jeddah",
  fullAddress:
    "Al Tadamun Al Arabi Street, Al-Mishrifah District, Jeddah 23341, Saudi Arabia",
  mapCoords: { lat: 21.545, lng: 39.2124 },
  hours: "Sat–Thu 9AM–1PM & 4:30–11:30PM · Fri 5–10:30PM",
  social: {
    tiktok: "https://www.tiktok.com/@top_almaher_ksa_jed",
    instagram: "#",
    whatsapp: "https://wa.me/966543197659",
    snapchat: "#",
  },
};

export const trustBadges = [
  {
    icon: "Ruler",
    title: "Precision Body Mapping",
    description:
      "Direct measurements taken on you — no template shortcuts",
  },
  {
    icon: "Star",
    title: "4.9-Star Rated",
    description: "Trusted by hundreds of clients across Jeddah",
  },
  {
    icon: "Clock",
    title: "On-Time, Every Time",
    description: "Guaranteed delivery by your promised date",
  },
  {
    icon: "Scissors",
    title: "Master Craftsmanship",
    description:
      "Every stitch by our senior tailor with 10+ years of experience",
  },
];

export type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  category: string;
  badge?: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Classic Saudi Thobe",
    description:
      "Timeless straight-cut thobe in premium cotton — the everyday essential",
    price: "From 350 SAR",
    category: "Thobes",
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1589633249222-4c0a9a3b2d7a?w=600&h=600&fit=crop",
  },
  {
    id: 2,
    name: "Executive Thobe",
    description:
      "Elevated tailoring with French seams, mother-of-pearl buttons, and a refined collar",
    price: "From 550 SAR",
    category: "Thobes",
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop",
  },
  {
    id: 3,
    name: "Emirati Thobe",
    description:
      "Elegant Emirati-style cut with distinctive collar and tapered silhouette",
    price: "From 400 SAR",
    category: "Thobes",
    image:
      "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=600&fit=crop",
  },
  {
    id: 4,
    name: "Kuwaiti Thobe",
    description:
      "Relaxed-fit Kuwaiti style with a classic single-button neckline",
    price: "From 400 SAR",
    category: "Thobes",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop",
  },
  {
    id: 5,
    name: "Linen Summer Thobe",
    description:
      "Lightweight linen blend for Jeddah's warmer months — breathable and crisp",
    price: "From 450 SAR",
    category: "Seasonal",
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop",
  },
  {
    id: 6,
    name: "Winter Wool Blend Thobe",
    description:
      "Soft wool-blend fabric with a structured drape for cooler evenings",
    price: "From 500 SAR",
    category: "Seasonal",
    image:
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=600&fit=crop",
  },
  {
    id: 7,
    name: "Custom Formal Thobe",
    description:
      "Occasion-ready thobe with bespoke embroidery, premium buttons, and luxury fabric",
    price: "From 750 SAR",
    category: "Formal",
    image:
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&h=600&fit=crop",
  },
  {
    id: 8,
    name: "Kids' Thobe",
    description:
      "Miniature craftsmanship — custom-fitted thobes for young gentlemen (ages 4–14)",
    price: "From 200 SAR",
    category: "Kids",
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600&h=600&fit=crop",
  },
  {
    id: 9,
    name: "Thobe Alteration & Resizing",
    description:
      "Expert adjustments to fit, length, sleeves, or collar on any existing thobe",
    price: "From 80 SAR",
    category: "Services",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=600&fit=crop",
  },
  {
    id: 10,
    name: "Rush Tailoring (48hr)",
    description:
      "Need it fast? Full bespoke thobe with priority 48-hour turnaround",
    price: "+150 SAR add-on",
    category: "Services",
    badge: "Express",
    image:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=600&fit=crop",
  },
  {
    id: 11,
    name: "Fabric Consultation",
    description:
      "In-store guided session to explore fabrics, styles, and design options",
    price: "Free",
    category: "Services",
    image:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=600&h=600&fit=crop",
  },
  {
    id: 12,
    name: "Group / Event Tailoring",
    description:
      "Coordinated thobes for weddings, Eid, or corporate events — 5+ pieces with group pricing",
    price: "Custom Quote",
    category: "Services",
    image:
      "https://images.unsplash.com/photo-1529903384028-629a9f17e048?w=600&h=600&fit=crop",
  },
];

export const testimonials = [
  {
    name: "Naif Al-Qahtani",
    nameAr: "نايف القحطاني",
    city: "Jeddah",
    rating: 5,
    quote:
      "Flawless fit from the very first wearing. Mahmoud's measurements are incredibly precise — I've never had a thobe sit this well.",
    service: "Classic Saudi Thobe",
  },
  {
    name: "Aziz Baashen",
    nameAr: "عزيز باعشن",
    city: "Jeddah",
    rating: 5,
    quote:
      "I've been coming here for years. The craftsmanship is outstanding and Muhammad treats every customer like family.",
    service: "Executive Thobe",
  },
  {
    name: "Ahmed R.",
    city: "Jeddah",
    rating: 5,
    quote:
      "Precision in measurements, quality fabrics, and they delivered exactly on the promised date. Everything you want in a tailor.",
    service: "Custom Formal Thobe",
  },
  {
    name: "Abdoo K.",
    city: "Jeddah",
    rating: 5,
    quote:
      "Excellent for men's clothing tailoring. The attention to detail sets them apart from every other tailor I've tried.",
    service: "Classic Saudi Thobe",
  },
  {
    name: "Medo S.",
    city: "Jeddah",
    rating: 5,
    quote:
      "The work is remarkably excellent — mashallah. You can feel the difference in every stitch compared to machine-made thobes.",
    service: "Linen Summer Thobe",
  },
  {
    name: "Fahad Al-Maliki",
    nameAr: "فهد المالكي",
    city: "Jeddah",
    rating: 5,
    quote:
      "Ordered five thobes for my brothers before Eid. Every single one fit perfectly. The group service was smooth and organized.",
    service: "Group Tailoring",
  },
  {
    name: "Khalid Al-Otaibi",
    nameAr: "خالد العتيبي",
    city: "Makkah",
    rating: 5,
    quote:
      "Worth the drive from Makkah. Abu Hya takes real body measurements — not from a template — and you feel the difference immediately.",
    service: "Classic Saudi Thobe",
  },
  {
    name: "Omar J.",
    city: "Jeddah",
    rating: 4,
    quote:
      "Great quality and very professional. Slightly longer wait during Ramadan rush but the result was worth every day.",
    service: "Executive Thobe",
  },
  {
    name: "Yusuf Al-Harbi",
    nameAr: "يوسف الحربي",
    city: "Jeddah",
    rating: 5,
    quote:
      "My son's first custom thobe — he looked like a little gentleman. Mahmoud was so patient with the fitting. We'll be back every year.",
    service: "Kids' Thobe",
  },
];

export const categories = [
  "All",
  "Thobes",
  "Seasonal",
  "Formal",
  "Kids",
  "Services",
];

export const footerLinks = {
  shop: [
    { label: "Classic Thobes", href: "/shop?cat=Thobes" },
    { label: "Premium Collection", href: "/shop?cat=Formal" },
    { label: "Seasonal Collection", href: "/shop?cat=Seasonal" },
    { label: "Kids' Thobes", href: "/shop?cat=Kids" },
    { label: "Alterations", href: "/shop?cat=Services" },
  ],
  about: [
    { label: "Our Story", href: "/about" },
    { label: "The Workshop", href: "/about#workshop" },
    { label: "Fabric Guide", href: "/shop" },
    { label: "Size Guide", href: "/contact" },
    { label: "Blog", href: "#" },
  ],
  support: [
    { label: "Book a Fitting", href: "/contact" },
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/contact#faq" },
    { label: "Delivery & Turnaround", href: "/contact#faq" },
    { label: "Privacy Policy", href: "#" },
  ],
};
