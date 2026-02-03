import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Palette, Globe, Film, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';
import { UseCaseCard, ServiceTab, MarqueeText } from './components/ServiceComponents';

// Category visual component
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

// Category section component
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
  
  const useCases = [
    { icon: '🚀', title: 'Launch Your Startup', description: 'Complete branding, web presence, and growth infrastructure.', services: ['Brand Identity', 'Web Development', 'AI Automation'] },
    { icon: '📈', title: 'Scale Your E-Commerce', description: 'Automate customer acquisition and maximize lifetime value.', services: ['AI Chatbot', 'Email Flows', 'Paid Ads'] },
    { icon: '🎨', title: 'Rebrand & Refresh', description: 'Transform your visual identity for market evolution.', services: ['Brand Strategy', 'Graphic Design', 'Content'] },
    { icon: '🤖', title: 'Automate Operations', description: 'Free up 1000+ hours monthly with intelligent automation.', services: ['AI Agents', 'Process Automation', 'Analytics'] },
    { icon: '📱', title: 'Go Digital-First', description: 'Build engaging web and mobile experiences.', services: ['Web Development', 'Mobile Apps', 'UX Design'] },
    { icon: '🌐', title: 'Dominate Search', description: 'Own your market with SEO-driven content.', services: ['SEO Blog', 'Pinterest SEO', 'Content Calendar'] }
  ];
  
  const categories = [
    { num: '01', name: 'Brand Strategy', icon: Sparkles, description: 'Define your edge and steer your company into the future.', image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&q=80', stats: [{ value: '150+', label: 'Brands' }, { value: '3.5x', label: 'ROI' }], services: [{ name: 'Company Agent Builder', path: '/services/company-agent-builder', price: '$2,500', description: 'Build AI agents that embody your brand.', features: ['Brand Voice', 'Multi-Channel'] }, { name: 'Partnership Engine', path: '/services/partnership-collaboration', price: '$1,500', description: 'Manage strategic partnerships.', features: ['Discovery', 'Negotiation'] }] },
    { num: '02', name: 'AI Automations', icon: Zap, description: 'Streamline operations with intelligent solutions.', image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80', stats: [{ value: '$2k→$100k', label: 'Scaled' }, { value: '1000hrs', label: 'Saved' }], services: [{ name: 'AI Revenue Concierge', path: '/services/ai-revenue-concierge', price: '$1,500', description: 'Website + Instagram DM automation.', features: ['Lead Qualification', 'Cart Recovery'] }] },
    { num: '03', name: 'Brand Identity', icon: Palette, description: 'Stand out visually with distinctive design systems.', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80', stats: [{ value: '500+', label: 'Brands' }, { value: '30%', label: 'Engagement' }], services: [{ name: 'Graphic Design & Identity', path: '/services/graphic-design', price: '$3,500', description: 'Complete visual systems.', features: ['Logo System', 'Color Architecture'] }] },
    { num: '04', name: 'Digital Experience', icon: Globe, description: 'Captivate audiences with immersive experiences.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', stats: [{ value: '200+', label: 'Sites' }, { value: '<2s', label: 'Load Time' }], services: [{ name: 'Web Development', path: '/services/web-development', price: '$5,000', description: 'Custom websites that convert.', features: ['Custom Design', 'SEO'] }, { name: 'Mobile Apps', path: '/services/mobile-app-development', price: '$15,000', description: 'Native and cross-platform apps.', features: ['iOS + Android', 'Push Notifications'] }] },
    { num: '05', name: 'Content Production', icon: Film, description: 'Visual storytelling that resonates.', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80', stats: [{ value: '30+', label: 'Posts/Mo' }, { value: '156%', label: 'Engagement' }], services: [{ name: 'Content Calendar', path: '/services/monthly-content-calendar', price: '$1,200', description: 'Done-for-you content planning.', features: ['Strategy', 'Multi-Platform'] }, { name: 'Pinterest SEO', path: '/services/pinterest-seo', price: '$800', description: 'Turn Pinterest into traffic.', features: ['Optimization', 'Design'] }, { name: 'SEO Blog', path: '/services/seo-blog', price: '$1,500', description: 'Content that ranks.', features: ['Keywords', 'Long-form'] }] },
    { num: '06', name: 'Growth Marketing', icon: TrendingUp, description: 'Data-driven strategies for sustainable growth.', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80', stats: [{ value: '340%', label: 'Growth' }, { value: '98%', label: 'Retention' }], services: [{ name: 'Klaviyo Flows', path: '/services/klaviyo-flows', price: '$1,500', description: 'Email automation that prints money.', features: ['Welcome Series', 'Cart Recovery'] }, { name: 'Paid Ads Creative', path: '/services/paid-ads-creative', price: '$2,000', description: 'High-converting ad creative.', features: ['Strategy', 'A/B Testing'] }, { name: 'Virtual Assistance', path: '/services/virtual-assistance', price: '$800', description: 'Dedicated support.', features: ['Admin', 'Email'] }] }
  ];
  
  const marqueeItems = ['Brand Strategy', 'AI Automation', 'Web Development', 'Content Production', 'Growth Marketing', 'Mobile Apps', 'Email Flows', 'SEO'];

  return (
    <PageTransition>
      <main className="bg-black relative" data-testid="services-page">
        {/* HERO */}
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

        {/* USE CASES */}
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

        {/* CATEGORIES */}
        {categories.map((category, index) => <CategorySection key={category.name} category={category} index={index} isReversed={index % 2 === 1} />)}

        {/* CTA */}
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
