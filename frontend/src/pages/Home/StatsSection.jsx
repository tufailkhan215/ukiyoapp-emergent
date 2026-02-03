import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 50, prefix: '$', suffix: 'M+', label: 'Revenue Generated', desc: 'For clients through strategic campaigns' },
  { value: 340, prefix: '', suffix: '%', label: 'Average Growth', desc: 'Monthly revenue increase' },
  { value: 98, prefix: '', suffix: '%', label: 'Client Retention', desc: 'Long-term partnerships' },
  { value: 500, prefix: '$', suffix: 'K+', label: 'Annual Savings', desc: 'Through AI automation' },
];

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

  return (
    <span className="tabular-nums">
      {prefix}{count}{suffix}
    </span>
  );
};

const StatsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.02, 0.04, 0.02] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-white blur-[200px]"
        />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
            (Our Impact)
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Numbers that
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600"> matter</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-[2px] bg-white/[0.02]">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <div className="relative h-full bg-black p-10 lg:p-12 border border-white/[0.05] hover:bg-white/[0.02] hover:border-white/10 transition-all duration-700">
                {/* Background number */}
                <span className="absolute top-4 right-4 text-6xl font-bold text-white/[0.02] group-hover:text-white/[0.05] transition-colors duration-700">
                  0{index + 1}
                </span>

                <div className="relative z-10">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.3 + index * 0.15 }}
                    className="text-5xl lg:text-6xl font-bold text-white mb-4"
                  >
                    <AnimatedCounter 
                      value={stat.value} 
                      prefix={stat.prefix} 
                      suffix={stat.suffix}
                      isInView={isInView}
                    />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-white mb-2">{stat.label}</h3>
                  <p className="text-sm text-white/40">{stat.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;