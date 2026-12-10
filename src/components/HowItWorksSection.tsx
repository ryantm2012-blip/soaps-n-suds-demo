import React from 'react';
import { CheckCircle2, ClipboardList, MessageSquare, ShoppingBag } from 'lucide-react';
import { businessConfig, HowItWorksStep } from '../config/businessConfig';

const renderStepIcon = (icon: HowItWorksStep['icon']) => {
  const cls = 'w-5 h-5 text-[#153B52]';
  switch (icon) {
    case 'message':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'list':
      return <ClipboardList className={cls} aria-hidden="true" />;
    case 'check':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'bag':
    default:
      return <ShoppingBag className={cls} aria-hidden="true" />;
  }
};

const STEP_SURFACE_CLASSES = [
  'bg-[#DDF4F5]/75',
  'bg-[#E7F7F0]/80',
  'bg-[#EFE9FF]/75',
  'bg-[#FFEFE8]/75',
];

export const HowItWorksSection: React.FC = () => {
  const { heading, subtitle, steps } = businessConfig.howItWorksSection;

  return (
    <section
      id="how-it-works"
      className="py-16 lg:py-24 bg-gradient-to-br from-[#EFE9FF]/45 via-white/55 to-[#DDF4F5]/55"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#28A6A8] mb-2">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#153B52] text-balance">
            {heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#303B43] leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Desktop Horizontal Timeline / Mobile Vertical Timeline */}
        <div className="relative">
          {/* Desktop horizontal connector line */}
          <div
            className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-[3px] rounded-full bg-gradient-to-r from-[#36BFC1] via-[#7CE8E6] to-[#C8B6FF]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-6 relative">
            {steps.map((step, index) => (
              <div
                key={step.stepNumber}
                className="relative flex lg:flex-col items-start lg:items-stretch gap-5 lg:gap-0"
              >
                {/* Mobile vertical connector line */}
                {index < steps.length - 1 && (
                  <div
                    className="lg:hidden absolute left-6 top-12 -bottom-8 w-[3px] rounded-full bg-[#36BFC1]/45"
                    aria-hidden="true"
                  />
                )}

                {/* Step node */}
                <div className="relative z-10 flex items-center gap-3 lg:mb-6 shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#36BFC1] to-[#6CE1DF] text-[#153B52] border-2 border-white flex items-center justify-center font-mono font-bold text-sm tabular-nums shadow-sm">
                    {step.stepNumber}
                  </div>
                  <div className="hidden lg:flex w-10 h-10 rounded-2xl bg-white/95 border border-[#153B52]/10 items-center justify-center shadow-xs">
                    {renderStepIcon(step.icon)}
                  </div>
                </div>

                {/* Step body */}
                <div
                  className={`flex-1 rounded-3xl border border-[#153B52]/10 p-6 shadow-xs ${
                    STEP_SURFACE_CLASSES[index % STEP_SURFACE_CLASSES.length]
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-bold tracking-[0.12em] uppercase text-[#153B52]/75">
                      {step.label}
                    </span>
                    <span className="lg:hidden w-8 h-8 rounded-xl bg-white border border-[#153B52]/10 flex items-center justify-center">
                      {renderStepIcon(step.icon)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#153B52] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#303B43] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
