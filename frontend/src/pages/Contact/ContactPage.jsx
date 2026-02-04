import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import ContactHero from './ContactHero';
import ContactForm from './ContactForm';
import ContactInfo from './ContactInfo';
import TrustedBySection from '../Home/TrustedBySection';

const ContactPage = () => {
  return (
    <PageTransition>
      <main className="bg-black min-h-screen liquid-marble">
        <ContactHero />
        
        <section className="py-16 lg:py-24 border-t border-white/5 relative z-10">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
              <div className="lg:col-span-2">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>
        
        <TrustedBySection />
      </main>
    </PageTransition>
  );
};

export default ContactPage;
