import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductCategories from '@/components/ProductCategories';
import FeaturedProducts from '@/components/FeaturedProducts';
import IndustrialSolutions from '@/components/IndustrialSolutions';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />

        {/* Section divider */}
        <div className="section-divider" />

        <ProductCategories />

        <div className="section-divider" />

        <FeaturedProducts />

        <div className="section-divider" />

        <IndustrialSolutions />

        <div className="section-divider" />

        <AboutSection />

        <div className="section-divider" />

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
