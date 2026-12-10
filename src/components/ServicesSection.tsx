import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Droplets,
  HelpCircle,
  Layers,
  Shirt,
  Sparkles,
  Wind,
} from 'lucide-react';
import {
  businessConfig,
  LaundryServiceItem,
  ServiceCategoryGroup,
  ServiceIconKey,
} from '../config/businessConfig';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceId: string) => void;
}

const FILTER_TABS: { id: ServiceCategoryGroup; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'wash-dry', label: 'Wash & Dry' },
  { id: 'fold-iron', label: 'Fold & Iron' },
  { id: 'bedding-bulky', label: 'Bedding & Bulky' },
  { id: 'general', label: 'Custom Enquiries' },
];

const CARD_PASTEL_THEMES: Record<string, { cardBg: string; iconBg: string }> = {
  'washing-services': {
    cardBg: 'bg-gradient-to-b from-white to-[#DDF4F5]/55',
    iconBg: 'bg-[#DDF4F5]',
  },
  'drying-services': {
    cardBg: 'bg-gradient-to-b from-white to-[#E7F7F0]/65',
    iconBg: 'bg-[#E7F7F0]',
  },
  'wash-dry-fold': {
    cardBg: 'bg-gradient-to-b from-white to-[#EFE9FF]/55',
    iconBg: 'bg-[#EFE9FF]',
  },
  'ironing-services': {
    cardBg: 'bg-gradient-to-b from-white to-[#E6F0FF]/65',
    iconBg: 'bg-[#E6F0FF]',
  },
  'bedding-and-linen': {
    cardBg: 'bg-gradient-to-b from-white to-[#FFEFE8]/65',
    iconBg: 'bg-[#FFEFE8]',
  },
  'bulky-items': {
    cardBg: 'bg-gradient-to-b from-white to-[#DDF4F5]/55',
    iconBg: 'bg-[#CCFBF1]',
  },
};

const renderServiceIcon = (icon: ServiceIconKey) => {
  const iconClass = 'w-5 h-5 text-[#153B52]';
  switch (icon) {
    case 'washing':
      return <Droplets className={iconClass} aria-hidden="true" />;
    case 'drying':
      return <Wind className={iconClass} aria-hidden="true" />;
    case 'fold':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'ironing':
      return <Shirt className={iconClass} aria-hidden="true" />;
    case 'bedding':
      return <BedDouble className={iconClass} aria-hidden="true" />;
    case 'bulky':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'enquiry':
    default:
      return <HelpCircle className={iconClass} aria-hidden="true" />;
  }
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForEnquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<ServiceCategoryGroup>('all');

  const enabledServices = useMemo(
    () => businessConfig.services.filter((service) => service.enabled),
    []
  );

  const filteredServices = useMemo(() => {
    if (activeFilter === 'all') {
      return enabledServices;
    }
    return enabledServices.filter((service) => service.categoryGroup === activeFilter);
  }, [activeFilter, enabledServices]);

  const { heading, subtitle, proposedNotice } = businessConfig.servicesSection;

  return (
    <section id="services" className="py-16 lg:py-24 bg-white/55 backdrop-blur-[2px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#28A6A8] mb-2">
              Our Proposed Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#153B52] text-balance">
              {heading}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#303B43] leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter laundry services"
            className="flex flex-wrap items-center gap-1 p-1.5 bg-[#DDF4F5]/55 rounded-2xl border border-[#36BFC1]/25 self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFC1] ${
                    isActive
                      ? 'bg-[#153B52] text-white shadow-xs'
                      : 'text-[#153B52] hover:bg-white/80'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quiet Transparency Line */}
        <p className="text-xs sm:text-sm text-[#303B43]/85 pb-6 mb-8 border-b border-[#153B52]/10">
          {proposedNotice}
        </p>

        {/* Services Bubbly Pastel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service: LaundryServiceItem) => {
            const isGeneral = service.id === 'general-laundry-enquiries';
            const pastelTheme = CARD_PASTEL_THEMES[service.id] || {
              cardBg: 'bg-white',
              iconBg: 'bg-[#DDF4F5]',
            };

            if (isGeneral) {
              return (
                <article
                  key={service.id}
                  className="md:col-span-2 lg:col-span-3 rounded-3xl bg-gradient-to-r from-[#153B52] via-[#1B4A67] to-[#215977] text-white p-7 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[#153B52] shadow-sm"
                >
                  <div className="max-w-2xl">
                    <div className="flex items-center gap-2 text-xs text-[#DDF4F5] mb-3">
                      <span className="font-mono font-semibold tabular-nums">
                        {service.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.verificationNote}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[#DDF4F5]/90 text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForEnquiry(service.id)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold tracking-wide uppercase bg-gradient-to-r from-[#36BFC1] to-[#6CE1DF] text-[#153B52] rounded-2xl hover:from-[#2AA8AA] hover:to-[#36BFC1] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <span>ENQUIRE ABOUT THIS SERVICE</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={service.id}
                className={`group rounded-3xl border border-[#153B52]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 shadow-xs ${pastelTheme.cardBg}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#DDF4F5]/40 relative">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt || service.title}
                    fallbackLabel={service.title}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      service.id === 'drying-services'
                        ? 'object-[82%_45%]'
                        : 'object-center'
                    }`}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2 text-xs text-[#303B43]/80">
                      <span className="font-mono font-semibold text-[#153B52] tabular-nums">
                        {service.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Proposed offering</span>
                    </div>
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border border-[#153B52]/8 ${pastelTheme.iconBg}`}
                    >
                      {renderServiceIcon(service.icon)}
                    </div>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#153B52] mb-2">
                    {service.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#303B43] leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectServiceForEnquiry(service.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold tracking-wide uppercase bg-white/95 text-[#153B52] border border-[#153B52]/15 rounded-2xl hover:bg-[#36BFC1] hover:border-[#36BFC1] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#36BFC1]"
                  >
                    <span>ENQUIRE ABOUT THIS SERVICE</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
