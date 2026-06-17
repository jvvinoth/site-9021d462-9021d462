import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const FeaturedProducts: React.FC = () => {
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
    elements?.forEach((el, index) => {
      (el as HTMLElement).style.transitionDelay = `${index * 100}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p
            className="text-sm text-muted uppercase mb-3"
            style={{ letterSpacing: '0.1em' }}
          >
            {siteContent.featured.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary">
            {siteContent.featured.heading}
          </h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {siteContent.featured.products.map((product) => (
            <div
              key={product.id}
              data-reveal
              className="group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
            >
              {/* Image Container */}
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-border mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
              </div>

              {/* Product Info */}
              <div className="pt-2">
                <p
                  className="text-xs text-muted uppercase mb-2"
                  style={{ letterSpacing: '0.08em' }}
                >
                  {product.category}
                </p>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-1">
                  {product.name}
                </h3>
                <p className="text-lg text-secondary mb-3">{product.price}</p>
                <a
                  href="#"
                  className="inline-block text-sm font-medium text-accent hover:underline transition-all duration-200"
                >
                  詳細を見る
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
