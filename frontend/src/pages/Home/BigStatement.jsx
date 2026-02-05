import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSectionContent } from '../../context/PageContentContext';

const defaultStatements = [
  {
    label: 'Our Philosophy',
    quote: 'Brand strategy, identity, and experience built for growth at scale.',
    subtext: 'We believe in creating brands that don\'t just look good—they perform.'
  },
  {
    label: 'Our Mission',
    quote: 'To empower bold brands with AI-driven innovation and creative excellence.',
    subtext: 'We exist to turn ambitious ideas into market-defining realities.'
  },
  {
    label: 'Our Standard',
    quote: 'Excellence isn\'t optional. We deliver legendary work or we don\'t deliver at all.',
    subtext: 'Every project receives our full dedication—no shortcuts, no compromises.'
  }
];

const BigStatement = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('home', 'big_statement');
  
  // Use CMS statement or defaults
  const statements = fields.statement ? [{
    label: 'Our Philosophy',
    quote: fields.statement,
    subtext: fields.subtext || ''
  }] : defaultStatements;
  
  useEffect(() => {
    if (statements.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % statements.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [statements.length]);

  // If section disabled, don't render
  if (enabled === false) return null;

  const current = statements[currentIndex];

  return (
    <section className="relative py-40 lg:py-56 bg-black overflow-hidden" data-testid="big-statement" data-cms-section="big_statement">
      {/* Animated background orbs */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.02, 0.05, 0.02],
          x: [0, 30, 0],
          y: [0, -20, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-white blur-[200px]"
      />
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20],
              x: [-10, 10],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        {/* Carousel navigation dots */}
        <div className="flex justify-center gap-3 mb-14">
          {statements.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'w-10 bg-white' 
                  : 'w-3 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-20 h-px bg-white/20 mx-auto mb-14 origin-center"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
          >
            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-medium leading-[1.2] tracking-tight">
              <span className="text-white/20">"</span>
              <span className="text-white">{current.quote.split(' ').slice(0, 4).join(' ')}</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                {' '}{current.quote.split(' ').slice(4).join(' ')}
              </span>
              <span className="text-white/20">"</span>
            </blockquote>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/40 text-lg mt-8 max-w-xl mx-auto"
            >
              {current.subtext}
            </motion.p>
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-20 h-px bg-white/20 mx-auto my-14 origin-center"
        />

        <AnimatePresence mode="wait">
          <motion.p
            key={`label-${currentIndex}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="text-sm text-white/30 tracking-[0.3em] uppercase"
          >
            {current.label}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BigStatement;
