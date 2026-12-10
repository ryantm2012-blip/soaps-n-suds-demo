/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactEnquirySection } from './components/ContactEnquirySection';
import { FloatingBubbles } from './components/FloatingBubbles';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [selectionTimestamp, setSelectionTimestamp] = useState<number>(0);

  const handleNavigateToSection = useCallback((href: string) => {
    const id = href.replace(/^#/, '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectServiceForEnquiry = useCallback((serviceId: string) => {
    setPreselectedServiceId(serviceId);
    setSelectionTimestamp(Date.now());
    const formEl = document.getElementById('enquiry-form') || document.getElementById('contact');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-[#EDFBFD] via-[#F6FCF9] to-[#F4F1FF] text-[#303B43]">
      <FloatingBubbles />

      <Navbar onNavigateToSection={handleNavigateToSection} />

      <main className="relative z-10 flex-1">
        <HeroSection onNavigateToSection={handleNavigateToSection} />
        <ServicesSection onSelectServiceForEnquiry={handleSelectServiceForEnquiry} />
        <AboutSection />
        <WhyChooseSection />
        <HowItWorksSection />
        <ContactEnquirySection
          preselectedServiceId={preselectedServiceId}
          selectionTimestamp={selectionTimestamp}
          onClearPreselection={() => setPreselectedServiceId(null)}
        />
      </main>

      <Footer onNavigateToSection={handleNavigateToSection} />
    </div>
  );
}
