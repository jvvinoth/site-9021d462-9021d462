import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const socialIcons = {
    Instagram: Instagram,
    Facebook: Facebook,
    Twitter: Twitter,
  };

  return (
    <footer className="bg-primary text-background py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl font-semibold mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="text-sm text-background/80 mb-6 max-w-sm">
              {siteContent.footer.tagline}
            </p>
            <div className="flex items-center gap-4">
              {siteContent.footer.sections[2].links.map((link) => {
                const Icon = socialIcons[link.label as keyof typeof socialIcons];
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className="w-10 h-10 bg-background/10 hover:bg-background/20 rounded-full flex items-center justify-center transition-colors duration-200"
                    aria-label={link.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigation Columns */}
          {siteContent.footer.sections.slice(0, 2).map((section) => (
            <div key={section.title}>
              <h4 className="font-medium mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="text-sm text-background/80 hover:text-background transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/70">
              {siteContent.footer.copyright}
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#"
                className="text-sm text-background/70 hover:text-background transition-colors duration-200"
              >
                プライバシーポリシー
              </a>
              <a
                href="#"
                className="text-sm text-background/70 hover:text-background transition-colors duration-200"
              >
                利用規約
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
