import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { businessConfig } from '../config/businessConfig';
import { BubbleBackdropPattern } from './Logo';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onNavigateToSection: (href: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateToSection }) => {
  const { hero, brand } = businessConfig;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#DDF4F5]/65 via-[#E7F7F0]/45 to-[#EFE9FF]/55 pt-10 pb-14 lg:pt-16 lg:pb-20"
    >
      <BubbleBackdropPattern className="hidden lg:block absolute -top-10 -right-10 w-[460px] h-[460px] opacity-90 animate-bubble-sway" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Core Editorial Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6"
          >
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#28A6A8] mb-3">
              {hero.tagline}
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.3vw,3.85rem)] font-bold tracking-tight leading-[1.06] text-[#153B52] text-balance mb-5">
              {hero.headline}
            </h1>

            <p className="font-display text-lg sm:text-xl font-semibold text-[#153B52] leading-snug max-w-xl mb-4">
              {hero.supportingHeadline}
            </p>

            <p className="text-base text-[#303B43] leading-relaxed max-w-xl mb-8">
              {hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateToSection('#services')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold tracking-wide uppercase bg-gradient-to-r from-[#36BFC1] to-[#6CE1DF] text-[#153B52] rounded-2xl hover:from-[#2AA8AA] hover:to-[#36BFC1] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#153B52]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigateToSection('#contact')}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold tracking-wide uppercase bg-white/90 text-[#153B52] border border-[#153B52]/20 rounded-2xl hover:bg-[#EFE9FF]/75 hover:border-[#36BFC1] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFC1]"
              >
                {hero.secondaryCta}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Bright Laundromat Photography with Bubbly Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex relative"
          >
            {/* Subtle decorative pastel soap bubbles around frame */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-4 -left-4 w-14 h-14 rounded-full bg-gradient-to-br from-white/90 via-[#DDF4F5]/75 to-[#EFE9FF]/75 border border-[#36BFC1]/35 shadow-xs z-20 animate-bubble-sway pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br from-white/90 via-[#E7F7F0]/80 to-[#FFEFE8]/75 border border-[#36BFC1]/35 shadow-xs z-20 pointer-events-none"
            />

            <div className="relative w-full min-h-[320px] sm:min-h-[400px] lg:min-h-[480px] rounded-[2rem] overflow-hidden border-2 border-white bg-white/80 shadow-md">
              <ResilientImage
                src={hero.heroImage}
                alt={hero.heroImageAlt}
                fallbackLabel="SOAPS 'N SUDS · Hunters Retreat"
                className="w-full h-full object-cover object-[78%_48%]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#153B52]/75 via-[#153B52]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-white text-xs sm:text-sm font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#7CE8E6] shrink-0" aria-hidden="true" />
                  <span>{brand.fullLocation}</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Pastel Context Strip Below Hero Split */}
        <div className="mt-10 pt-6 border-t border-[#153B52]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="rounded-2xl bg-white/80 border border-[#36BFC1]/20 px-4 py-3.5">
            <p className="font-display font-semibold text-[#153B52]">Local Neighbourhood Focus</p>
            <p className="text-[#303B43]/85 mt-0.5">Hunters Retreat, Gqeberha</p>
          </div>
          <div className="rounded-2xl bg-[#E7F7F0]/75 border border-[#36BFC1]/20 px-4 py-3.5">
            <p className="font-display font-semibold text-[#153B52]">Everyday Garment Care</p>
            <p className="text-[#303B43]/85 mt-0.5">Washing, drying, folding &amp; ironing</p>
          </div>
          <div className="rounded-2xl bg-[#EFE9FF]/65 border border-[#153B52]/10 px-4 py-3.5">
            <p className="font-display font-semibold text-[#153B52]">Household &amp; Linen</p>
            <p className="text-[#303B43]/85 mt-0.5">Bedding, sheets &amp; bulky item enquiries</p>
          </div>
          <div className="rounded-2xl bg-[#FFEFE8]/75 border border-[#153B52]/10 px-4 py-3.5">
            <p className="font-display font-semibold text-[#153B52]">Simple Enquiry Process</p>
            <p className="text-[#303B43]/85 mt-0.5">Confirm options &amp; arrangements directly</p>
          </div>
        </div>
      </div>
    </section>
  );
};
