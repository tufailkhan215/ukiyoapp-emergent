import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

// Use case card with rotating border
const UseCaseCard = ({ useCase, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className="absolute -inset-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.1),transparent)]"
        />
      </div>
      
      <div className="relative bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 h-full group-hover:bg-white/[0.04] transition-all duration-500">
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1, rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6"
        >
          <span className="text-3xl">{useCase.icon}</span>
        </motion.div>
        
        <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed mb-6">{useCase.description}</p>
        
        <div className="flex flex-wrap gap-2">
          {useCase.services.map((service, i) => (
            <span key={i} className="px-3 py-1 bg-white/[0.05] rounded-full text-xs text-white/50">
              {service}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Service category section
const CategorySection = ({ category, index, isReversed }) => {
  const [activeService, setActiveService] = useState(0);
  
  return (
    <section className="relative py-32">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={isReversed ? 'lg:order-2' : ''}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                <category.icon className="w-6 h-6 text-white/50" />
              </div>
              <span className="text-6xl font-black text-white/[0.05]">{category.num}</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.name}</h2>
            <p className="text-white/40 leading-relaxed mb-8">{category.description}</p>
            
            <div className="space-y-3">
              {category.services.map((service, i) => (
                <ServiceTab 
                  key={service.name} 
                  service={service} 
                  isActive={activeService === i}
                  onClick={() => setActiveService(i)}
                />
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={isReversed ? 'lg:order-1' : ''}
          >
            <CategoryVisual category={category} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ServiceTab = ({ service, isActive, onClick }) => (
  <div
    onClick={onClick}
    className={`cursor-pointer p-4 border transition-all duration-300 ${
      isActive ? 'bg-white/[0.03] border-white/20' : 'bg-transparent border-white/[0.05] hover:border-white/10'
    }`}
  >
    <div className="flex items-center justify-between">
      <div>
        <h4 className="text-lg font-semibold text-white">{service.name}</h4>
        <p className="text-sm text-white/40">From {service.price}/mo</p>
      </div>
      <Link 
        to={service.path}
        className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center hover:bg-white/10 transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        <ArrowUpRight className="w-4 h-4 text-white" />
      </Link>
    </div>
    
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="overflow-hidden"
        >
          <p className="text-sm text-white/30 mt-3 pt-3 border-t border-white/[0.05]">
            {service.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-3">
            {service.features.map((feature, fi) => (
              <span key={fi} className="flex items-center gap-1 text-xs text-white/40">
                <Check className="w-3 h-3" /> {feature}
              </span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const CategoryVisual = ({ category }) => (
  <div className="relative aspect-square">
    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/[0.05] rounded-3xl overflow-hidden">
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale mix-blend-luminosity"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      
      <div className="absolute bottom-8 left-8 right-8">
        <div className="grid grid-cols-2 gap-4">
          {category.stats.map((stat, i) => (
            <div key={i} className="bg-black/50 backdrop-blur-sm border border-white/10 p-4 rounded-xl">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-white/40">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// Marquee component
const MarqueeText = ({ items }) => (
  <div className="overflow-hidden whitespace-nowrap border-y border-white/[0.05] py-6">
    <motion.div
      animate={{ x: ['0%', '-50%'] }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      className="inline-flex"
    >
      {[...Array(2)].map((_, setIndex) => (
        <div key={setIndex} className="flex">
          {items.map((item, i) => (
            <span key={`${setIndex}-${i}`} className="text-lg text-white/20 uppercase tracking-[0.2em] mx-12 flex items-center gap-4">
              {item} <span className="w-2 h-2 rounded-full bg-white/20" />
            </span>
          ))}
        </div>
      ))}
    </motion.div>
  </div>
);

export { UseCaseCard, CategorySection, MarqueeText };
