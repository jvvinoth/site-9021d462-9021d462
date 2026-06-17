import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-reveal');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="min-h-screen bg-background pt-20 flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Hero Image - Left Column (Desktop) / Top (Mobile) */}
          <div className="order-1 lg:order-1" data-reveal>
            <div className="relative aspect-[3/4] lg:aspect-[3/4] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-hero">
              <img
                src={siteContent.hero.heroImage}
                alt="2024 Spring Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content - Right Column (Desktop) / Bottom (Mobile) */}
          <div className="order-2 lg:order-2 lg:pl-8" data-reveal>
            <div className="max-w-md lg:max-w-none">
              <p
                className="text-sm text-muted uppercase mb-4"
                style={{ letterSpacing: '0.1em' }}
              >
                {siteContent.hero.badge}
              </p>

              <h1
                className="font-serif text-5xl md:text-6xl lg:text-7xl font-semibold text-primary mb-6"
                style={{ lineHeight: '1.1' }}
                dangerouslySetInnerHTML={{ __html: siteContent.hero.headline }}
              />

              <p
                className="text-lg text-secondary mb-8 max-w-md"
                style={{ lineHeight: '1.7' }}
              >
                {siteContent.hero.subtext}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#featured"
                  onClick={(e) => handleCTAClick(e, '#featured')}
                  className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white rounded-full font-medium hover:bg-accent-hover transition-all duration-300 hover:shadow-lg"
                >
                  {siteContent.hero.primaryCta}
                </a>
                <a
                  href="#products"
                  onClick={(e) => handleCTAClick(e, '#products')}
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary rounded-full font-medium hover:bg-primary hover:text-white transition-all duration-300"
                >
                  {siteContent.hero.secondaryCta}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
