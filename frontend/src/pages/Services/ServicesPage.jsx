import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { UseCaseCard, ServiceTab, MarqueeText } from './components/ServiceComponents';
import { useCases, categories, marqueeItems } from './data/servicesPageData';

const CategoryVisual = ({ category }) => (
  <div className="relative aspect-square">
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/[0.05] rounded-3xl overflow-hidden">
      <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale mix-blend-luminosity" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-4">
        {category.stats.map((stat, i) => (
          <div key={i} className="bg-black/50 backdrop-blur-sm border border-white/10 p-4 rounded-xl">
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-white/40">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const CategorySection = ({ category, index, isReversed }) => {
  const [activeService, setActiveService] = useState(0);
  const Icon = category.icon;
  
  return (
    <section className="relative py-32">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: isReversed ? 50 : -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className={isReversed ? 'lg:order-2' : ''}>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                <Icon className="w-6 h-6 text-white/50" />
              </div>
              <span className="text-6xl font-black text-white/[0.05]">{category.num}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.name}</h2>
            <p className="text-white/40 leading-relaxed mb-8">{category.description}</p>
            <div className="space-y-3">
              {category.services.map((service, i) => (
                <ServiceTab key={service.name} service={service} isActive={activeService === i} onClick={() => setActiveService(i)} />
              ))}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: isReversed ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className={isReversed ? 'lg:order-1' : ''}>
            <CategoryVisual category={category} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServicesPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <PageTransition>
      <main className="bg-black relative" data-testid="services-page">
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(What We Do)</span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">LET'S BUILD</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-200 via-gray-500 to-gray-800">YOUR EMPIRE</span>
              </h1>
              <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto">We work with founders, CEOs, and leadership teams to shape defining ideas and build strategy.</p>
            </motion.div>
          </motion.div>
        </section>

        <MarqueeText items={marqueeItems} />

        <section className="relative py-32 lg:py-40">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Use Cases)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How We Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Help You</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {useCases.map((useCase, index) => <UseCaseCard key={useCase.title} useCase={useCase} index={index} />)}
            </div>
          </div>
        </section>

        {categories.map((category, index) => <CategorySection key={category.name} category={category} index={index} isReversed={index % 2 === 1} />)}

        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Ready to Get Started?</h2>
              <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">Book a free consultation to discuss how we can transform your brand.</p>
              <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg">
                  <span className="flex items-center gap-3">Book Free Consultation <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </motion.button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ServicesPage;
