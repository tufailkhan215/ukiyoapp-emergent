import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  { num: '01', title: 'Discovery', desc: 'We dive deep into your brand, audience, goals, and competitive landscape to uncover key opportunities.' },
  { num: '02', title: 'Strategy', desc: 'We develop a comprehensive roadmap tailored to your unique needs and business objectives.' },
  { num: '03', title: 'Creation', desc: 'Our team brings the strategy to life with exceptional creative execution and attention to detail.' },
  { num: '04', title: 'Launch', desc: 'We deploy, monitor, and optimize for maximum impact and measurable business results.' }
];

const ProcessSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-20%' });

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.01, 0.03, 0.01] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-white blur-[200px]"
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
          >
            (Our Process)
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-white"
          >
            How we <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">work</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-white/[0.02]">
          {steps.map((step, i) => (
            <StepCard key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StepCard = ({ step, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10%' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative h-full bg-black border border-white/[0.05] p-10 lg:p-12 hover:bg-white/[0.02] hover:border-white/10 transition-all duration-700">
        {/* Background number */}
        <span className="absolute top-4 right-4 text-7xl font-bold text-white/[0.02] group-hover:text-white/[0.05] transition-colors duration-700">
          {step.num}
        </span>

        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            className="text-sm font-medium text-white/30 block mb-6"
          >
            {step.num}
          </motion.span>
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
            {step.title}
          </h3>
          <p className="text-white/40 leading-relaxed">{step.desc}</p>
        </div>

        {/* Connector line (not for last item) */}
        {index < steps.length - 1 && (
          <div className="hidden lg:block absolute top-1/2 -right-px w-8 h-px bg-gradient-to-r from-white/10 to-transparent" />
        )}
      </div>
    </motion.div>
  );
};

export default ProcessSection;