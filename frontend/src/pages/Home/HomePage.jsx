import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import HeroSection from './HeroSection';
import MarqueeLogos from './MarqueeLogos';
import BigStatement from './BigStatement';
import ServicesSection from './ServicesSection';
import WorkSection from './WorkSection';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import AboutSection from './AboutSection';

const HomePage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <HeroSection />
        <MarqueeLogos />
        <BigStatement />
        <ServicesSection />
        <WorkSection />
        <StatsSection />
        <TestimonialsSection />
        <AboutSection />
      </main>
    </PageTransition>
  );
};

export default HomePage;