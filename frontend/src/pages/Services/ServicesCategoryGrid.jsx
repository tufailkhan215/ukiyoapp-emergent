import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Palette, Globe, Film, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesNavigation, serviceDetails } from '../../data/serviceDetails';

const categoryIcons = {
  'Brand Strategy': Sparkles,
  'AI Automations': Zap,
  'Brand Identity': Palette,
  'Digital Experience': Globe,
  'Content Production': Film,
  'Growth Marketing': TrendingUp
};

const ServiceLink = ({ service, index }) => {
  const details = serviceDetails[service.path.split('/').pop()];
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link 
        to={service.path}
        className="group flex items-center justify-between py-4 border-b border-white/[0.05] hover:border-white/20 transition-all"
      >
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white group-hover:text-gray-200 transition-colors mb-1">
            {service.name}
          </h4>
          {details && (
            <p className="text-sm text-white/40 line-clamp-1 max-w-md">{details.description}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {details?.pricing && (
            <span className="text-sm text-white/30 hidden sm:block">From {details.pricing.starting}</span>
          )}
          <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.05] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all group-hover:bg-white/[0.08]">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const CategorySection = ({ category, index }) => {
  const Icon = categoryIcons[category.category] || Sparkles;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="relative"
      id={category.category.toLowerCase().replace(/\s+/g, '-')}
    >
      <div className="relative bg-white/[0.01] border border-white/[0.05] p-8 lg:p-12 overflow-hidden hover:border-white/10 transition-all duration-500">
        {/* Background number */}
        <span className="absolute -right-4 -top-8 text-[120px] font-bold text-white/[0.015] leading-none select-none">
          0{index + 1}
        </span>
        
        <div className="relative z-10">
          {/* Category header */}
          <div className="flex items-start gap-4 mb-8">
            <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
              <Icon className="w-6 h-6 text-white/50" />
            </div>
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">{category.category}</h3>
              <p className="text-white/40 text-sm">
                {category.category === 'Brand Strategy' && 'Define your edge and steer your company into the future'}
                {category.category === 'AI Automations' && 'Streamline operations with intelligent solutions'}
                {category.category === 'Brand Identity' && 'Stand out visually with distinctive design systems'}
                {category.category === 'Digital Experience' && 'Captivate audiences with immersive experiences'}
                {category.category === 'Content Production' && 'Visual storytelling that resonates'}
                {category.category === 'Growth Marketing' && 'Data-driven strategies for sustainable growth'}
              </p>
            </div>
          </div>
          
          {/* Service links */}
          <div className="space-y-0">
            {category.items.map((item, idx) => (
              <ServiceLink key={idx} service={item} index={idx} />
            ))}
          </div>
          
          {/* Category CTA */}
          <Link to={category.path}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-8 group inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors"
            >
              View all {category.category} services
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const ServicesCategoryGrid = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden" data-testid="services-category-grid">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-white/[0.01] blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px]" />
      </div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Services)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Everything You Need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Grow</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">
            12 specialized services across 6 categories, each designed to accelerate your business growth.
          </p>
        </motion.div>
        
        {/* Quick nav */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {servicesNavigation.map((cat, i) => {
            const Icon = categoryIcons[cat.category] || Sparkles;
            return (
              <a
                key={i}
                href={`#${cat.category.toLowerCase().replace(/\s+/g, '-')}`}
                className="group flex items-center gap-2 px-4 py-2 border border-white/10 bg-white/[0.02] text-white/60 rounded-full text-sm hover:bg-white/[0.05] hover:border-white/20 hover:text-white transition-all"
              >
                <Icon className="w-4 h-4" />
                {cat.category}
              </a>
            );
          })}
        </motion.div>
        
        {/* Categories grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          {servicesNavigation.map((category, index) => (
            <CategorySection key={index} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCategoryGrid;
