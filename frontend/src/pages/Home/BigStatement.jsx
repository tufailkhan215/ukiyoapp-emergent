import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const BigStatement = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const isInView = useInView(textRef, { once: true, margin: '-20%' });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100]);

  // Split text into words for animation
  const statement = "Brand strategy, identity, and experience built for growth at scale.";
  const words = statement.split(' ');

  return (
    <section ref={sectionRef} className="relative py-48 lg:py-64 bg-black overflow-hidden">
      {/* Animated background orb */}
      <motion.div
        style={{ scale, opacity }}
        className="absolute inset-0"
      >
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.02, 0.05, 0.02],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-white blur-[200px]"
        />
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-px bg-white/20 mx-auto mb-16 origin-center"
        />

        <blockquote ref={textRef} className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-medium leading-[1.15] tracking-tight">
          <span className="text-white/20">"</span>
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{
                duration: 0.8,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={`inline-block mr-[0.25em] ${
                ['growth', 'scale.'].includes(word) 
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500' 
                  : 'text-white'
              }`}
            >
              {word}
            </motion.span>
          ))}
          <span className="text-white/20">"</span>
        </blockquote>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-24 h-px bg-white/20 mx-auto my-16 origin-center"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-sm text-white/30 tracking-[0.3em] uppercase"
        >
          Our Philosophy
        </motion.p>
      </motion.div>
    </section>
  );
};

export default BigStatement;