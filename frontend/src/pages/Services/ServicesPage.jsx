import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import ServicesHero from './ServicesHero';
import ServicesIntro from './ServicesIntro';
import ServicesCategoryGrid from './ServicesCategoryGrid';

const ServicesPage = () => {
  return (
    <PageTransition>
      <main className="bg-[#fafafa]" data-testid="services-page">
        <ServicesHero />
        <ServicesIntro />
        <ServicesCategoryGrid />
      </main>
    </PageTransition>
  );
};

export default ServicesPage;
