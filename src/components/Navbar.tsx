import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { businessConfig } from '../config/businessConfig';
import { Logo } from './Logo';

interface NavbarProps {
  onNavigateToSection: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigateToSection }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateToSection(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/88 backdrop-blur-md border-b border-[#36BFC1]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#36BFC1] rounded-md"
          aria-label="SOAPS 'N SUDS Home"
        >
          <Logo variant="dark" />
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#303B43]"
        >
          {businessConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#153B52] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2.5px] after:rounded-full after:w-0 after:bg-[#36BFC1] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#36BFC1] rounded-xs"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigateToSection('#contact');
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold tracking-wide uppercase bg-gradient-to-r from-[#36BFC1] to-[#63D8D6] text-[#153B52] rounded-2xl hover:from-[#2AA8AA] hover:to-[#36BFC1] transition-all duration-150 shadow-xs whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B52]"
          >
            ENQUIRE NOW
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-2xl border border-[#153B52]/15 bg-[#DDF4F5]/45 text-[#153B52] hover:bg-[#DDF4F5] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFC1]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#36BFC1]/20 bg-white/95 backdrop-blur-md shadow-lg"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {businessConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="px-3.5 py-3 text-base font-medium text-[#153B52] rounded-2xl hover:bg-[#DDF4F5]/60 transition-colors duration-150 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-[#153B52]/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateToSection('#contact');
                  }}
                  className="w-full py-3 px-4 text-sm font-bold tracking-wide uppercase bg-gradient-to-r from-[#36BFC1] to-[#63D8D6] text-[#153B52] rounded-2xl hover:from-[#2AA8AA] hover:to-[#36BFC1] transition-colors duration-150 cursor-pointer"
                >
                  ENQUIRE NOW
                </button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
