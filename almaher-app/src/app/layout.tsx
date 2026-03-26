import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Maher | Bespoke Men's Thobe Tailoring — Jeddah",
  description:
    "Jeddah's trusted master tailor — crafting bespoke thobes with precision measurements, premium fabrics, and over a decade of excellence. Book your fitting today.",
  keywords: [
    "thobe tailoring",
    "bespoke thobe",
    "men's tailoring Jeddah",
    "custom thobe",
    "Al Maher",
    "Saudi thobe",
  ],
  openGraph: {
    title: "Al-Maher | Bespoke Men's Thobe Tailoring",
    description:
      "Crafting bespoke thobes with precision measurements and premium fabrics since Jeddah.",
    type: "website",
    locale: "en_US",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Thobe Al-Maher",
  alternateName: "\u062B\u0648\u0628 \u0627\u0644\u0645\u0627\u0647\u0631 \u0644\u0644\u062E\u064A\u0627\u0637\u0629 \u0627\u0644\u0631\u062C\u0627\u0644\u064A\u0629",
  description:
    "Bespoke men\u2019s thobe tailoring in Jeddah. Precision body measurements, premium fabrics, and master craftsmanship.",
  url: "https://almaher.sa",
  telephone: "+966543197659",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Al Tadamun Al Arabi Street, Al-Mishrifah District",
    addressLocality: "Jeddah",
    postalCode: "23341",
    addressCountry: "SA",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 21.545,
    longitude: 39.2124,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "35",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "09:00",
      closes: "13:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "16:30",
      closes: "23:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "17:00",
      closes: "22:30",
    },
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
