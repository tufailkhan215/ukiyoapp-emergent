import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import HeroSection from './HeroSection';
import TrustedBySection from './TrustedBySection';
import BigStatement from './BigStatement';
import TransformationSection from './TransformationSection';
import ServicesSection from './ServicesSection';
import ServiceBundleSection from './ServiceBundleSection';
import FunnyInfographic from './FunnyInfographic';
import WorkSection from './WorkSection';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import GuaranteeSection from './GuaranteeSection';
import LeadMagnetSection from './LeadMagnetSection';
import UrgencySection from './UrgencySection';
import AboutSection from './AboutSection';
import AssholesPopup from './AssholesPopup';
import DynamicCTA from '../../components/common/DynamicCTA';

const HomePage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <HeroSection />
        <TrustedBySection />
        <BigStatement />
        <TransformationSection />
        <ServicesSection />
        <ServiceBundleSection />
        <FunnyInfographic />
        <WorkSection />
        <StatsSection />
        <TestimonialsSection />
        <GuaranteeSection />
        <LeadMagnetSection />
        <UrgencySection />
        <AboutSection />
        <DynamicCTA 
          variant="home" 
          title="Let's create something legendary"
          subtitle="Ready to transform your brand into a market leader?"
        />
        <AssholesPopup />
      </main>
    </PageTransition>
  );
};

export default HomePage;
