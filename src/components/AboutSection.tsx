import React from 'react';
import { Check, MapPin } from 'lucide-react';
import { businessConfig } from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

export const AboutSection: React.FC = () => {
  const { about, brand } = businessConfig;

  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-gradient-to-br from-[#E7F7F0]/55 via-white/60 to-[#EFE9FF]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Clean Folded Laundry Photograph */}
          <div className="lg:col-span-6 order-2 lg:order-1 flex relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-br from-white/95 to-[#DDF4F5]/80 border border-[#36BFC1]/30 z-10 pointer-events-none"
            />
            <div className="w-full min-h-[300px] sm:min-h-[380px] rounded-[2rem] overflow-hidden border-2 border-white bg-white/80 shadow-md">
              <ResilientImage
                src={about.image}
                alt={about.imageAlt}
                fallbackLabel="Freshly Folded Laundry"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Column: Story Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-center bg-white/85 backdrop-blur-xs rounded-[2rem] border border-[#153B52]/8 p-7 sm:p-10 shadow-xs">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#28A6A8] mb-2">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#153B52] text-balance mb-6">
              {about.heading}
            </h2>

            <div className="space-y-4 text-base text-[#303B43] leading-relaxed">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#153B52]/10">
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#153B52]/75 mb-3">
                Serving The Community In {brand.suburb}, {brand.city}
              </p>
              <ul className="space-y-2.5 text-sm text-[#303B43]">
                {about.audienceHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-xl bg-[#DDF4F5] flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5 text-[#153B52]" aria-hidden="true" />
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#153B52]">
                <MapPin className="w-4 h-4 text-[#36BFC1] shrink-0" aria-hidden="true" />
                <span>{brand.fullLocation}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
