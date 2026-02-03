import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MarqueeLogos = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const clients = ['APPLE', 'GOOGLE', 'META', 'AMAZON', 'SPOTIFY', 'NIKE', 'ADOBE', 'TARGET'];

  return (
    <section ref={sectionRef} className="relative py-24 bg-black overflow-hidden">
      <motion.div style={{ opacity }}>
        {/* Top line */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        {/* Label */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] font-medium text-white/30 tracking-[0.4em] uppercase"
          >
            Trusted by Industry Leaders
          </motion.span>
        </div>

        {/* Row 1 */}
        <motion.div style={{ x: x1 }} className="flex whitespace-nowrap mb-6">
          {[...clients, ...clients, ...clients].map((client, index) => (
            <span
              key={index}
              className="mx-12 text-3xl md:text-4xl font-bold text-white/[0.06] hover:text-white/20 transition-colors duration-700 cursor-default"
            >
              {client}
            </span>
          ))}
        </motion.div>

        {/* Row 2 - Reverse */}
        <motion.div style={{ x: x2 }} className="flex whitespace-nowrap">
          {[...clients.reverse(), ...clients, ...clients].map((client, index) => (
            <span
              key={index}
              className="mx-12 text-3xl md:text-4xl font-bold text-transparent hover:text-white/10 transition-colors duration-700 cursor-default"
              style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}
            >
              {client}
            </span>
          ))}
        </motion.div>

        {/* Bottom line */}
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.div>
    </section>
  );
};

export default MarqueeLogos;