import React, { useState, useEffect, useRef } from 'react';
import { Mail, Clock, MapPin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    alert('お問い合わせありがとうございます。後ほどご連絡いたします。');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactIcons = [Clock, Mail, MapPin];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="bg-background py-16 md:py-24"
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12" data-reveal>
          <p
            className="text-sm text-muted uppercase mb-3"
            style={{ letterSpacing: '0.1em' }}
          >
            {siteContent.contact.overline}
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-4">
            {siteContent.contact.heading}
          </h2>
          <p className="text-base text-secondary max-w-2xl mx-auto">
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2" data-reveal>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.namePlaceholder}
                  required
                  className="w-full px-6 py-4 bg-surface border border-border rounded-xl text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors duration-200"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.emailPlaceholder}
                  required
                  className="w-full px-6 py-4 bg-surface border border-border rounded-xl text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors duration-200"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={siteContent.contact.form.messagePlaceholder}
                  required
                  rows={6}
                  className="w-full px-6 py-4 bg-surface border border-border rounded-xl text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full md:w-auto px-8 py-4 bg-accent text-white rounded-full font-medium hover:bg-accent-hover transition-all duration-300 hover:shadow-lg"
              >
                {siteContent.contact.form.submitButton}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6" data-reveal>
            {siteContent.contact.info.map((item, index) => {
              const Icon = contactIcons[index];
              return (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-surface rounded-full flex items-center justify-center">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-primary mb-1">
                      {item.label}
                    </h3>
                    <p className="text-sm text-secondary">{item.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
