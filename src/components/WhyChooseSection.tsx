import React from 'react';
import { Clock, Layers, Smile, Sparkles } from 'lucide-react';
import { businessConfig, WhyChooseItem } from '../config/businessConfig';

const renderFeatureIcon = (icon: WhyChooseItem['icon']) => {
  const cls = 'w-5 h-5 text-[#153B52]';
  switch (icon) {
    case 'clock':
      return <Clock className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'smile':
      return <Smile className={cls} aria-hidden="true" />;
    case 'layers':
    default:
      return <Layers className={cls} aria-hidden="true" />;
  }
};

const getCardSurface = (tone: WhyChooseItem['surfaceTone']) => {
  switch (tone) {
    case 'sky':
      return 'bg-[#DDF4F5]/90 border-[#36BFC1]/30';
    case 'mint':
      return 'bg-[#E7F7F0]/90 border-[#36BFC1]/25';
    case 'light':
      return 'bg-[#EFE9FF]/85 border-[#153B52]/12';
    case 'white':
    default:
      return 'bg-[#FFEFE8]/85 border-[#153B52]/12';
  }
};

export const WhyChooseSection: React.FC = () => {
  const { heading, subtitle, items } = businessConfig.whyChooseSection;

  return (
    <section id="why-choose-us" className="py-16 lg:py-24 bg-white/55 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#28A6A8] mb-2">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#153B52] text-balance">
            {heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#303B43] leading-relaxed">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <article
              key={item.id}
              className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 shadow-xs ${getCardSurface(
                item.surfaceTone
              )}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-xs font-semibold text-[#153B52]/75 tabular-nums">
                    {item.number}
                  </span>
                  <div className="w-11 h-11 rounded-2xl bg-white/95 border border-[#153B52]/10 flex items-center justify-center shrink-0 shadow-xs">
                    {renderFeatureIcon(item.icon)}
                  </div>
                </div>

                <h3 className="font-display text-xl font-bold text-[#153B52] mb-2.5">
                  {item.title}
                </h3>

                <p className="text-sm sm:text-base text-[#303B43] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
