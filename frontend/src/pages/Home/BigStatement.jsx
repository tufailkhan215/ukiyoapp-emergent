import React from 'react';
import { motion } from 'framer-motion';

const BigStatement = () => {
  return (
    <section className="relative py-40 lg:py-56 bg-[#fafafa] overflow-hidden" data-testid="big-statement">
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.01, 0.03, 0.01],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-black blur-[200px]"
      />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-20 h-px bg-black/10 mx-auto mb-14 origin-center"
        />

        <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium leading-[1.2] tracking-tight">
          <span className="text-black/10">"</span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-black"
          >
            Brand strategy, identity, and experience
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-transparent bg-clip-text bg-gradient-to-r from-black to-black/40"
          >
            {' '}built for growth at scale.
          </motion.span>
          <span className="text-black/10">"</span>
        </blockquote>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-20 h-px bg-black/10 mx-auto my-14 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-sm text-black/30 tracking-[0.3em] uppercase"
        >
          Our Philosophy
        </motion.p>
      </div>
    </section>
  );
};

export default BigStatement;
