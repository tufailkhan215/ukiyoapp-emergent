import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import ServicesHero from './ServicesHero';
import ServicesIntro from './ServicesIntro';
import ServicesCategoryGrid from './ServicesCategoryGrid';
import ProgramsSection from './ProgramsSection';
import ProcessSection from './ProcessSection';

const ServicesPage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <ServicesHero />
        <ServicesIntro />
        <ServicesCategoryGrid />
        <ProgramsSection />
        <ProcessSection />
      </main>
    </PageTransition>
  );
};

export default ServicesPage;
