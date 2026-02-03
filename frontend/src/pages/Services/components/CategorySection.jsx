import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ServiceTab } from './ServiceComponents';

export const CategoryVisual = ({ category }) => (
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

export const CategorySection = ({ category, index, isReversed }) => {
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
