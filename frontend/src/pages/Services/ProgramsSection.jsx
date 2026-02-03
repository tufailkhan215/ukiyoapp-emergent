import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    name: 'QuickStart', category: 'Visual Identity', duration: '2-3 weeks',
    desc: 'An accelerated design sprint for startups and early-stage companies to establish core visual identity fast.',
    features: ['Visual Identity', 'Brand Guidelines', 'Core Assets', 'Launch Kit']
  },
  {
    name: 'Foundation', category: 'Strategy + Identity', duration: '4-6 weeks',
    desc: 'For brands that need clear strategy and positioning to move forward with focus, clarity, and confidence.',
    features: ['Landscape Audit', 'Leadership Workshops', 'Brand Strategy', 'Verbal Identity', 'Visual Identity']
  },
  {
    name: 'Flagship', category: 'Full Transformation', duration: '8-12 weeks',
    desc: 'For growing companies that need deeper work to refine positioning, messaging, and identity for what\'s next.',
    features: ['Full Strategy', 'Verbal Identity', 'Visual Identity', 'Brand Guidelines', 'Visual Assets', 'Launch Support']
  }
];

const ProgramsSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-20%' });

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full bg-white/[0.01] blur-[200px]" />

      {/* Giant background text */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap pointer-events-none overflow-hidden w-full">
        <motion.span
          animate={{ x: [0, -500] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="inline-block text-[15vw] font-bold text-white/[0.015] tracking-tight"
        >
          PROGRAMS • PROGRAMS • PROGRAMS • PROGRAMS •
        </motion.span>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="max-w-3xl mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
          >
            (Signature Programs)
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8"
          >
            Pick your path to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600"> progress</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-white/40 leading-relaxed"
          >
            Modern brands need more than a list of services. They need structure, expertise, and a clear path to ROI.
          </motion.p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-[2px] bg-white/[0.02]">
          {programs.map((p, i) => (
            <ProgramCard key={p.name} program={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProgramCard = ({ program, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10%' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative h-full bg-black border border-white/[0.05] p-10 lg:p-12 hover:bg-white/[0.02] hover:border-white/10 transition-all duration-700">
        {/* Category badge */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
          className="inline-block px-4 py-1.5 text-[10px] font-medium uppercase tracking-wider bg-white/[0.03] text-white/50 rounded-full mb-8 border border-white/[0.05]"
        >
          {program.category}
        </motion.span>

        {/* Name */}
        <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
          {program.name}
        </h3>

        {/* Description */}
        <p className="text-white/40 leading-relaxed mb-8">
          {program.desc}
        </p>

        {/* Features */}
        <div className="space-y-3 mb-10">
          {program.features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
              className="flex items-center gap-3"
            >
              <Check className="w-4 h-4 text-white/30" />
              <span className="text-sm text-white/50">{f}</span>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-8 border-t border-white/[0.05]">
          <div>
            <p className="text-[10px] text-white/30 uppercase tracking-wider mb-1">Duration</p>
            <p className="text-sm text-white/60">{program.duration}</p>
          </div>
          <Link to="/contact">
            <span className="inline-flex items-center gap-2 text-white/40 group-hover:text-white transition-colors">
              <span className="text-sm font-medium">Explore</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgramsSection;