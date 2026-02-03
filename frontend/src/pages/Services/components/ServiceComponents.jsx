import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

// Simple use case card
export const UseCaseCard = ({ useCase, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    className="group relative bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 hover:bg-white/[0.04] transition-all duration-500"
  >
    <div className="w-16 h-16 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6">
      <span className="text-3xl">{useCase.icon}</span>
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
    <p className="text-white/40 text-sm leading-relaxed mb-6">{useCase.description}</p>
    <div className="flex flex-wrap gap-2">
      {useCase.services.map((service, i) => (
        <span key={i} className="px-3 py-1 bg-white/[0.05] rounded-full text-xs text-white/50">{service}</span>
      ))}
    </div>
  </motion.div>
);

// Simple service tab
export const ServiceTab = ({ service, isActive, onClick }) => (
  <div onClick={onClick} className={`cursor-pointer p-4 border transition-all duration-300 ${isActive ? 'bg-white/[0.03] border-white/20' : 'bg-transparent border-white/[0.05] hover:border-white/10'}`}>
    <div className="flex items-center justify-between">
      <div>
        <h4 className="text-lg font-semibold text-white">{service.name}</h4>
        <p className="text-sm text-white/40">From {service.price}/mo</p>
      </div>
      <Link to={service.path} className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center hover:bg-white/10 transition-colors" onClick={(e) => e.stopPropagation()}>
        <ArrowUpRight className="w-4 h-4 text-white" />
      </Link>
    </div>
    {isActive && (
      <div className="mt-3 pt-3 border-t border-white/[0.05]">
        <p className="text-sm text-white/30">{service.description}</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {service.features.map((feature, fi) => (
            <span key={fi} className="flex items-center gap-1 text-xs text-white/40">
              <Check className="w-3 h-3" /> {feature}
            </span>
          ))}
        </div>
      </div>
    )}
  </div>
);

// Marquee
export const MarqueeText = ({ items }) => (
  <div className="overflow-hidden whitespace-nowrap border-y border-white/[0.05] py-6">
    <motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="inline-flex">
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
