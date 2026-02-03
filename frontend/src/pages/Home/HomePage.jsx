import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import HeroSection from './HeroSection';
import MarqueeLogos from './MarqueeLogos';
import BigStatement from './BigStatement';
import TransformationSection from './TransformationSection';
import ServicesSection from './ServicesSection';
import ValueStackSection from './ValueStackSection';
import WorkSection from './WorkSection';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import GuaranteeSection from './GuaranteeSection';
import LeadMagnetSection from './LeadMagnetSection';
import UrgencySection from './UrgencySection';
import AboutSection from './AboutSection';

const HomePage = () => {
  return (
    <PageTransition>
      <main className="bg-[#fafafa]">
        <HeroSection />
        <MarqueeLogos />
        <BigStatement />
        <TransformationSection />
        <ServicesSection />
        <ValueStackSection />
        <WorkSection />
        <StatsSection />
        <TestimonialsSection />
        <GuaranteeSection />
        <LeadMagnetSection />
        <UrgencySection />
        <AboutSection />
      </main>
    </PageTransition>
  );
};

export default HomePage;
