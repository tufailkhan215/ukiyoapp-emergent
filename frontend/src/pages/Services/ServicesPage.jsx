import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import ServicesHero from './ServicesHero';
import ServicesIntro from './ServicesIntro';
import ServicesGrid from './ServicesGrid';
import ProgramsSection from './ProgramsSection';
import ProcessSection from './ProcessSection';

const ServicesPage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <ServicesHero />
        <ServicesIntro />
        <ServicesGrid />
        <ProgramsSection />
        <ProcessSection />
      </main>
    </PageTransition>
  );
};

export default ServicesPage;