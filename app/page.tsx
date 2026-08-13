import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import HeroCarousel from '@/components/HeroCarousel';
import AboutSection from '@/components/AboutSection';
import TransformationsSection from '@/components/TransformationsSection';
import ProductsSection from '@/components/ProductsSection';
import ResourcesSection from '@/components/ResourcesSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import FloatingLineButton from '@/components/FloatingLineButton';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 relative">
      <Navbar />
      <HeroSection />
      <HeroCarousel />
      <AboutSection />
      <TransformationsSection />
      <ProductsSection />
      <ResourcesSection />
      <ContactSection />
      <Footer />
      <FloatingLineButton />
    </main>
  );
}
