import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedProject = ({ image, client, category, title, desc, results, num }) => (
  <motion.div
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
  >
    <Link to="/work" className="group block">
      <div className="relative bg-white/[0.02] border border-white/[0.05] overflow-hidden hover:border-white/10 transition-all duration-700">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[500px] overflow-hidden">
            <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
            <div className="absolute top-6 left-6">
              <span className="text-7xl font-bold text-white/10">{num}</span>
            </div>
          </div>

          <div className="p-8 lg:p-14 flex flex-col justify-center">
            <span className="text-[10px] font-medium text-white/30 tracking-[0.3em] uppercase block mb-5">{category}</span>
            <p className="text-sm text-white/40 mb-2">{client}</p>
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">{title}</h3>
            <p className="text-white/40 leading-relaxed mb-6">{desc}</p>
            
            <div className="flex flex-wrap gap-2 mb-8">
              <span className="px-3 py-1.5 text-xs font-medium uppercase tracking-wider bg-white/[0.03] text-white/50 border border-white/[0.05] rounded-full">{results[0]}</span>
              <span className="px-3 py-1.5 text-xs font-medium uppercase tracking-wider bg-white/[0.03] text-white/50 border border-white/[0.05] rounded-full">{results[1]}</span>
            </div>

            <span className="inline-flex items-center gap-2 text-white/40 group-hover:text-white transition-colors text-sm font-medium">
              View case study
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

const SmallProject = ({ image, category, title }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.8 }}
  >
    <Link to="/work" className="group block">
      <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-700">
        <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="text-[10px] font-medium text-white/40 tracking-[0.2em] uppercase block mb-2">{category}</span>
          <h3 className="text-xl font-bold text-white group-hover:text-gray-200 transition-colors">{title}</h3>
        </div>

        <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <ArrowUpRight className="w-5 h-5 text-white" />
        </div>
      </div>
    </Link>
  </motion.div>
);

const WorkSection = () => {
  return (
    <section className="relative py-28 lg:py-40 bg-black overflow-hidden" data-testid="work-section">
      <div className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap pointer-events-none select-none">
        <span className="text-[20vw] font-bold text-white/[0.015] leading-none">SELECTED WORK</span>
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5"
            >
              (Selected Work)
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.05]"
            >
              Recent
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">case studies</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link to="/work" className="group inline-flex items-center gap-2 text-white font-medium hover:text-white/70 transition-colors">
              View all projects
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        <div className="space-y-3 mb-3">
          <FeaturedProject
            image="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
            client="TechVenture AI"
            category="AI & Technology"
            title="Revolutionizing Customer Experience"
            desc="Complete brand transformation and AI automation implementation that increased customer engagement by 340%."
            results={['340% engagement', '$2.4M revenue']}
            num="01"
          />
          <FeaturedProject
            image="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
            client="Luxe Lifestyle"
            category="Lifestyle & Fashion"
            title="Building a Premium Brand Identity"
            desc="End-to-end branding and content strategy that positioned a startup as a market leader in luxury lifestyle."
            results={['500K+ followers', 'Featured in Vogue']}
            num="02"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <SmallProject
            image="https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80"
            category="Sustainability"
            title="Sustainable Growth Through Innovation"
          />
          <SmallProject
            image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
            category="Food & Beverage"
            title="From Local to National Recognition"
          />
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
