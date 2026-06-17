import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

const PhilosophySection: React.FC = () => {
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
      (el as HTMLElement).style.transitionDelay = `${index * 150}ms`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="bg-surface py-16 md:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image - Left Column */}
          <div data-reveal className="order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card">
              <img
                src={siteContent.philosophy.image}
                alt="Our Philosophy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content - Right Column */}
          <div data-reveal className="order-1 lg:order-2">
            <p
              className="text-sm text-muted uppercase mb-3"
              style={{ letterSpacing: '0.1em' }}
            >
              {siteContent.philosophy.overline}
            </p>
            <h2
              className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-8"
              style={{ lineHeight: '1.2' }}
              dangerouslySetInnerHTML={{ __html: siteContent.philosophy.heading }}
            />

            <div className="space-y-6">
              {siteContent.philosophy.body.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base text-secondary leading-relaxed"
                  style={{ lineHeight: '1.8' }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted italic">
                "本当に長く着られる服だけを、滋賀からあなたへ。"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
