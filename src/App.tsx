import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import ProductGrid from './components/ProductGrid';
import PhilosophySection from './components/PhilosophySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturedProducts />
        <ProductGrid />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
