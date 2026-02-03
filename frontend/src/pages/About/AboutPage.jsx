import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import AboutHero from './AboutHero';
import StorySection from './StorySection';
import { ValuesSection, TeamSection } from './AboutSections';

const AboutPage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <AboutHero />
        <StorySection />
        <ValuesSection />
        <TeamSection />
      </main>
    </PageTransition>
  );
};

export default AboutPage;