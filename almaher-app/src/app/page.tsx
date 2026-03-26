import Navbar from "@/components/almaher/Navbar";
import Hero from "@/components/almaher/Hero";
import TrustBadges from "@/components/almaher/TrustBadges";
import BentoFeatures from "@/components/almaher/BentoFeatures";
import ProductsGrid from "@/components/almaher/ProductsGrid";
import Testimonials from "@/components/almaher/Testimonials";
import CTABanner from "@/components/almaher/CTABanner";
import Newsletter from "@/components/almaher/Newsletter";
import Footer from "@/components/almaher/Footer";
import WhatsAppButton from "@/components/almaher/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <BentoFeatures />
        <ProductsGrid />
        <Testimonials />
        <CTABanner />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
