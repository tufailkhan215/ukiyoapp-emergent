import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useSectionContent } from '../../context/PageContentContext';

const AnimatedCounter = ({ value, prefix, suffix, isInView }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span className="tabular-nums">{prefix}{count}{suffix}</span>;
};

// Parse stat value like "$50M+" into { value: 50, prefix: "$", suffix: "M+" }
const parseStatValue = (str) => {
  if (!str) return { value: 0, prefix: '', suffix: '' };
  const match = str.match(/^([^0-9]*)(\d+)(.*)$/);
  if (match) {
    return { prefix: match[1], value: parseInt(match[2], 10), suffix: match[3] };
  }
  return { value: 0, prefix: '', suffix: str };
};

const StatCard = ({ value, prefix, suffix, label, desc, num, isInView }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={isInView ? { opacity: 1, y: 0 } : {}}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="group"
  >
    <div className="relative h-full glass-card p-8 lg:p-10 hover:bg-white/[0.05] transition-all duration-700">
      <span className="absolute top-4 right-4 text-5xl font-bold text-white/[0.02] group-hover:text-white/[0.05] transition-colors duration-700">{num}</span>

      <div className="relative z-10">
        <div className="text-4xl lg:text-5xl font-bold text-white mb-3" data-cms-field={`stat${num}_value`}>
          <AnimatedCounter value={value} prefix={prefix} suffix={suffix} isInView={isInView} />
        </div>
        <h3 className="text-base font-semibold text-white mb-1" data-cms-field={`stat${num}_label`}>{label}</h3>
        <p className="text-sm text-white/40">{desc}</p>
      </div>
    </div>
  </motion.div>
);

const StatsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('home', 'stats');
  
  // Parse CMS values or use defaults
  const stat1 = parseStatValue(fields.stat1_value || '$50M+');
  const stat2 = parseStatValue(fields.stat2_value || '150+');
  const stat3 = parseStatValue(fields.stat3_value || '98%');
  const stat4 = parseStatValue(fields.stat4_value || '24hr');
  
  // If section is disabled, don't render
  if (enabled === false) return null;

  return (
    <section ref={sectionRef} className="relative py-28 lg:py-40 bg-black overflow-hidden" data-testid="stats-section">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.02, 0.04, 0.02] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-white blur-[180px]"
      />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">(Our Impact)</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Numbers that <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">matter</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4" data-cms-section="stats">
          <StatCard 
            value={stat1.value} 
            prefix={stat1.prefix} 
            suffix={stat1.suffix} 
            label={fields.stat1_label || "Revenue Generated"} 
            desc="For clients through strategic campaigns" 
            num="01" 
            isInView={isInView} 
          />
          <StatCard 
            value={stat2.value} 
            prefix={stat2.prefix} 
            suffix={stat2.suffix} 
            label={fields.stat2_label || "Projects Delivered"} 
            desc="Successful campaigns" 
            num="02" 
            isInView={isInView} 
          />
          <StatCard 
            value={stat3.value} 
            prefix={stat3.prefix} 
            suffix={stat3.suffix} 
            label={fields.stat3_label || "Client Satisfaction"} 
            desc="Long-term partnerships" 
            num="03" 
            isInView={isInView} 
          />
          <StatCard 
            value={stat4.value} 
            prefix={stat4.prefix} 
            suffix={stat4.suffix} 
            label={fields.stat4_label || "Response Time"} 
            desc="Fast turnaround" 
            num="04" 
            isInView={isInView} 
          />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
