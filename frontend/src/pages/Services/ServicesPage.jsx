import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import ServiceHero from './ServiceHero';
import ServiceDetail from './ServiceDetail';
import ProcessSection from './ProcessSection';
import { services } from '../../data/mock';

const ServicesPage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <ServiceHero />
        {services.map((service, index) => (
          <ServiceDetail
            key={service.id}
            service={service}
            index={index}
            isReversed={index % 2 !== 0}
          />
        ))}
        <ProcessSection />
      </main>
    </PageTransition>
  );
};

export default ServicesPage;