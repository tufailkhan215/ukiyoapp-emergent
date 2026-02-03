import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import HeroSection from './HeroSection';
import ClientLogosMarquee from './ClientLogosMarquee';
import BigStatementSection from './BigStatementSection';
import ServicesPreview from './ServicesPreview';
import MarqueeText from './MarqueeText';
import WorkShowcase from './WorkShowcase';
import StatsSection from './StatsSection';
import TestimonialsSection from './TestimonialsSection';
import AboutPreview from './AboutPreview';

const HomePage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <HeroSection />
        <ClientLogosMarquee />
        <BigStatementSection />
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
