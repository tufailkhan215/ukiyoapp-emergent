import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Rocket, Building2, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProgramCard = ({ icon: Icon, title, desc, ideal }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.8 }}
    className="group"
  >
    <div className="relative h-full bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/[0.08] p-8 lg:p-10 overflow-hidden hover:border-white/15 transition-all duration-500">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.02] rounded-full blur-3xl group-hover:bg-white/[0.04] transition-colors duration-700" />
      
      <div className="relative z-10">
        <div className="w-14 h-14 mb-6 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
          <Icon className="w-6 h-6 text-white/60" />
        </div>
        
        <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
        <p className="text-white/40 leading-relaxed mb-6">{desc}</p>
        
        <div className="border-t border-white/[0.08] pt-6 mb-6">
          <span className="text-[10px] text-white/30 tracking-[0.2em] uppercase block mb-3">Ideal For</span>
          <p className="text-white/50 text-sm">{ideal}</p>
        </div>
        
        <Link to="/contact" className="inline-flex items-center gap-2 text-white font-medium hover:text-white/70 transition-colors group/link">
          <span>Learn More</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
        </Link>
      </div>
    </div>
  </motion.div>
);

const ProgramsSection = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-black" data-testid="programs-section">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(How We Work)</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Engagement Models</h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">Choose the partnership structure that fits your growth stage and goals.</p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <ProgramCard
            icon={Rocket}
            title="Launch"
            desc="For startups and new brands looking to establish a strong foundation. Complete brand identity and digital presence in 6-8 weeks."
            ideal="Early-stage startups, new product launches, brand pivots"
          />
          <ProgramCard
            icon={Building2}
            title="Scale"
            desc="For growing companies ready to expand. Comprehensive brand evolution and growth marketing systems built for scale."
            ideal="Series A-C companies, expanding teams, market leaders"
          />
          <ProgramCard
            icon={Layers}
            title="Transform"
            desc="For established organizations seeking reinvention. Full brand transformation and digital ecosystem redesign."
            ideal="Enterprise rebrand, M&A integration, legacy modernization"
          />
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
