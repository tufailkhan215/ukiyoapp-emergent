import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ContactHero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-[#fafafa]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.02),transparent_60%)]" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-black/[0.02] blur-[100px]"
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 pt-32 pb-20 text-center">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="inline-block text-sm font-medium text-black/40 tracking-wider uppercase mb-6">
          Get in Touch
        </motion.span>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-[0.95] mb-8">
          Let's create
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">something great</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg md:text-xl text-black/50 max-w-2xl mx-auto">
          Ready to transform your brand? Book a free consultation and let's discuss how we can help.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default ContactHero;
