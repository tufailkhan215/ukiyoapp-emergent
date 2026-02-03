import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const BigStatementSection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);

  return (
    <section ref={sectionRef} className="relative py-40 lg:py-56 bg-black overflow-hidden">
      {/* Background Marble Effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.02, 0.04, 0.02],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] rounded-full bg-white blur-[200px]"
        />
      </div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center"
      >
        {/* Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium text-white leading-[1.15] tracking-tight"
        >
          <span className="text-white/30">“</span>
          Brand strategy, identity, and experience built for
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500"> growth at scale</span>.
          <span className="text-white/30">”</span>
        </motion.blockquote>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-24 h-px bg-white/20 mx-auto my-12"
        />

        {/* Attribution */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm text-white/40 tracking-wider uppercase"
        >
          Our Philosophy at Ukiyo
        </motion.p>
      </motion.div>
    </section>
  );
};

export default BigStatementSection;