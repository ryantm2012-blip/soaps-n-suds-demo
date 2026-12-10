import React from 'react';
import { businessConfig } from '../config/businessConfig';
import { Logo } from './Logo';

interface FooterProps {
  onNavigateToSection: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToSection }) => {
  const { brand, contact, navigation } = businessConfig;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigateToSection(href);
  };

  return (
    <footer className="relative z-10 bg-gradient-to-br from-[#153B52] via-[#18435E] to-[#1D4E6D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="light" />
            <p className="text-sm font-medium text-[#7CE8E6]">{brand.tagline}</p>
            <p className="text-sm text-[#DDF4F5]/85 leading-relaxed max-w-sm">
              Convenient laundry care solutions for households, professionals, students,
              and families in {brand.fullLocation}.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#DDF4F5]/75 mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="text-[#DDF4F5]/90 hover:text-[#7CE8E6] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders Column */}
          <div className="md:col-span-4">
            <p className="font-display text-xs font-bold tracking-[0.14em] uppercase text-[#DDF4F5]/75 mb-4">
              Business Information
            </p>
            <dl className="space-y-2.5 text-sm text-[#DDF4F5]/85">
              <div>
                <dt className="text-xs text-[#DDF4F5]/60">Area</dt>
                <dd>{brand.fullLocation}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#DDF4F5]/60">Address</dt>
                <dd>{contact.streetAddress}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#DDF4F5]/60">Phone</dt>
                <dd>{contact.phone}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#DDF4F5]/60">Email</dt>
                <dd>{contact.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#DDF4F5]/60">Hours</dt>
                <dd>{contact.operatingHours}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DDF4F5]/70">
          <p>
            &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <p>Hunters Retreat &middot; Gqeberha &middot; Eastern Cape, South Africa</p>
        </div>
      </div>
    </footer>
  );
};
