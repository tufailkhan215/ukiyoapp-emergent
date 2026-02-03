import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import HeroSection from './HeroSection';
import ServicesPreview from './ServicesPreview';
import WorkShowcase from './WorkShowcase';
import TestimonialsSection from './TestimonialsSection';
import StatsSection from './StatsSection';
import ClientLogosMarquee from './ClientLogosMarquee';
import AboutPreview from './AboutPreview';
import MarqueeText from './MarqueeText';

const HomePage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <HeroSection />
        <ClientLogosMarquee />
        <ServicesPreview />
        <MarqueeText />
        <WorkShowcase />
        <StatsSection />
        <TestimonialsSection />
        <AboutPreview />
      </main>
    </PageTransition>
  );
};

export default HomePage;