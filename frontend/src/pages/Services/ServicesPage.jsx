import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import ServiceHero from './ServiceHero';
import ServicesIntro from './ServicesIntro';
import ServicesGrid from './ServicesGrid';
import ProgramsSection from './ProgramsSection';
import ProcessSection from './ProcessSection';

const ServicesPage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <ServiceHero />
        <ServicesIntro />
        <ServicesGrid />
        <ProgramsSection />
        <ProcessSection />
      </main>
    </PageTransition>
  );
};

export default ServicesPage;