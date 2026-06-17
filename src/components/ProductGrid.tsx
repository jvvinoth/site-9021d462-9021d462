import React, { useState, useEffect, useRef } from 'react';
import { ShoppingCart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ProductGrid: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('すべて');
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
      { threshold: 0.05 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [activeFilter]);

  const filteredProducts =
    activeFilter === 'すべて'
      ? siteContent.products.items
      : siteContent.products.items.filter((product) =>
          product.tags.includes(activeFilter)
        );

  return (
    <section
      id="products"
      ref={sectionRef}
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-8">
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6">
            {siteContent.products.heading}
          </h2>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-3">
            {siteContent.products.filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full border text-sm font-medium transition-all duration-200 ${
                  activeFilter === filter
                    ? 'bg-primary text-white border-primary'
                    : 'border-border text-secondary hover:border-accent hover:text-accent'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid - Masonry Style */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              data-reveal
              className="inline-block w-full mb-6 break-inside-avoid group"
              style={{ transitionDelay: `${(index % 9) * 50}ms` }}
            >
              {/* Image Container */}
              <div
                className={`relative rounded-xl overflow-hidden bg-border mb-3 ${
                  index % 3 === 0 ? 'aspect-square' : 'aspect-[3/4]'
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Product Info */}
              <div>
                <p
                  className="text-xs text-muted uppercase mb-1"
                  style={{ letterSpacing: '0.08em' }}
                >
                  {product.category}
                </p>
                <h3 className="font-serif text-xl font-semibold text-primary mb-1">
                  {product.name}
                </h3>
                <p className="text-base text-secondary mb-3">{product.price}</p>

                {/* CTAs */}
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="text-sm font-medium text-accent hover:underline transition-all duration-200"
                  >
                    詳細を見る
                  </a>
                  <button
                    className="flex items-center gap-2 px-4 py-2 border border-accent text-accent rounded-full text-sm font-medium hover:bg-accent hover:text-white transition-all duration-200"
                    aria-label={`${product.name}をカートに追加`}
                  >
                    <ShoppingCart size={16} />
                    <span className="hidden sm:inline">カートに追加</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;
