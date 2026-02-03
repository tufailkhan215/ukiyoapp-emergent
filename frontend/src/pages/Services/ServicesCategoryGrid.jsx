import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Palette, Globe, Film, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServicesCategoryGrid = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden" data-testid="services-category-grid">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-white/[0.01] blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px]" />
      </div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Services)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Grow</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">12 specialized services across 6 categories, each designed to accelerate your business growth.</p>
        </motion.div>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Brand Strategy */}
          <CategoryCard 
            icon={Sparkles} 
            name="Brand Strategy" 
            desc="Define your edge and steer your company into the future"
            num="01"
            services={[
              { name: 'Company Agent Builder', path: '/services/company-agent-builder', price: '$5,000' },
              { name: 'Partnership & Collaboration Engine', path: '/services/partnership-collaboration', price: '$3,500' }
            ]}
          />
          
          {/* AI Automations */}
          <CategoryCard 
            icon={Zap} 
            name="AI Automations" 
            desc="Streamline operations with intelligent solutions"
            num="02"
            services={[
              { name: 'AI Revenue Concierge Chatbot', path: '/services/ai-revenue-concierge', price: '$2,500' }
            ]}
          />
          
          {/* Brand Identity */}
          <CategoryCard 
            icon={Palette} 
            name="Brand Identity" 
            desc="Stand out visually with distinctive design systems"
            num="03"
            services={[
              { name: 'Graphic Design & Brand Identity', path: '/services/graphic-design', price: '$8,000' }
            ]}
          />
          
          {/* Digital Experience */}
          <CategoryCard 
            icon={Globe} 
            name="Digital Experience" 
            desc="Captivate audiences with immersive experiences"
            num="04"
            services={[
              { name: 'Website & Web Development', path: '/services/web-development', price: '$15,000' },
              { name: 'Mobile & App Development', path: '/services/mobile-app-development', price: '$25,000' }
            ]}
          />
          
          {/* Content Production */}
          <CategoryCard 
            icon={Film} 
            name="Content Production" 
            desc="Visual storytelling that resonates"
            num="05"
            services={[
              { name: 'Monthly Content Calendar', path: '/services/monthly-content-calendar', price: '$2,000' },
              { name: 'Pinterest SEO Services', path: '/services/pinterest-seo', price: '$1,500' },
              { name: 'SEO Blog Services', path: '/services/seo-blog', price: '$3,000' }
            ]}
          />
          
          {/* Growth Marketing */}
          <CategoryCard 
            icon={TrendingUp} 
            name="Growth Marketing" 
            desc="Data-driven strategies for sustainable growth"
            num="06"
            services={[
              { name: 'Klaviyo Flows Services', path: '/services/klaviyo-flows', price: '$3,500' },
              { name: 'Paid Ads Creative System', path: '/services/paid-ads-creative', price: '$4,000' },
              { name: 'Virtual Assistance & Admin', path: '/services/virtual-assistance', price: '$1,500' }
            ]}
          />
        </div>
      </div>
    </section>
  );
};

const CategoryCard = ({ icon: Icon, name, desc, num, services }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.8 }}
    className="relative"
  >
    <div className="relative bg-white/[0.01] border border-white/[0.05] p-8 lg:p-12 overflow-hidden hover:border-white/10 transition-all duration-500">
      <span className="absolute -right-4 -top-8 text-[120px] font-bold text-white/[0.015] leading-none select-none">{num}</span>
      
      <div className="relative z-10">
        <div className="flex items-start gap-4 mb-8">
          <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-white/50" />
          </div>
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">{name}</h3>
            <p className="text-white/40 text-sm">{desc}</p>
          </div>
        </div>
        
        <div className="space-y-0">
          {services.length > 0 && <ServiceLink service={services[0]} />}
          {services.length > 1 && <ServiceLink service={services[1]} />}
          {services.length > 2 && <ServiceLink service={services[2]} />}
        </div>
      </div>
    </div>
  </motion.div>
);

const ServiceLink = ({ service }) => (
  <Link 
    to={service.path}
    className="group flex items-center justify-between py-4 border-b border-white/[0.05] hover:border-white/20 transition-all"
  >
    <div className="flex-1">
      <h4 className="text-lg font-semibold text-white group-hover:text-gray-200 transition-colors">{service.name}</h4>
    </div>
    <div className="flex items-center gap-3">
      <span className="text-sm text-white/30 hidden sm:block">From {service.price}</span>
      <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.05] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:bg-white/[0.08]">
        <ArrowUpRight className="w-4 h-4 text-white" />
      </div>
    </div>
  </Link>
);

export default ServicesCategoryGrid;
