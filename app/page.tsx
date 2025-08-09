
'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FeaturedCollections from '@/components/FeaturedCollections';
import ProductHighlights from '@/components/ProductHighlights';
import AboutSection from '@/components/AboutSection';
import Testimonials from '@/components/Testimonials';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedCollections />
      <ProductHighlights />
      <AboutSection />
      <Testimonials />
      <ContactSection />
      <Footer />
    </div>
  );
}