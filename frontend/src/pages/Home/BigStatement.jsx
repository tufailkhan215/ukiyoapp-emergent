import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSectionContent } from '../../context/PageContentContext';

const BigStatement = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('home', 'big_statement');
  
  // Always use 3 statements - pull from CMS or use defaults
  const statements = [
    {
      label: fields.label1 || 'Our Philosophy',
      quote: fields.quote1 || 'Brand strategy, identity, and experience built for growth at scale.',
      subtext: fields.subtext1 || 'We believe in creating brands that don\'t just look good—they perform.'
    },
    {
      label: fields.label2 || 'Our Mission',
      quote: fields.quote2 || 'To empower bold brands with AI-driven innovation and creative excellence.',
      subtext: fields.subtext2 || 'We exist to turn ambitious ideas into market-defining realities.'
    },
    {
      label: fields.label3 || 'Our Standard',
      quote: fields.quote3 || 'Excellence isn\'t optional. We deliver legendary work or we don\'t deliver at all.',
      subtext: fields.subtext3 || 'Every project receives our full dedication—no shortcuts, no compromises.'
    }
  ];
  
  // Auto-rotate carousel every 3 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % statements.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused, statements.length]);

  // If section disabled, don't render
  if (enabled === false) return null;

  const current = statements[currentIndex];
  
  const goToPrev = () => setCurrentIndex((prev) => (prev === 0 ? statements.length - 1 : prev - 1));
  const goToNext = () => setCurrentIndex((prev) => (prev + 1) % statements.length);

  return (
    <section 
      className="relative py-32 lg:py-48 bg-black overflow-hidden" 
      data-testid="big-statement" 
      data-cms-section="big_statement"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Animated background orb */}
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
        {[...Array(15)].map((_, i) => (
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

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Label at top */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`label-${currentIndex}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
            className="text-center text-sm text-white/40 tracking-[0.3em] uppercase mb-8"
            data-cms-field={`label${currentIndex + 1}`}
          >
            {current.label}
          </motion.p>
        </AnimatePresence>

        {/* Main quote carousel */}
        <div className="relative">
          {/* Navigation arrows */}
          <button 
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-16 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all opacity-0 group-hover:opacity-100 hover:opacity-100 z-20"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 text-white/60" />
          </button>
          
          <button 
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-16 p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all opacity-0 group-hover:opacity-100 hover:opacity-100 z-20"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 text-white/60" />
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              {/* Quote */}
              <blockquote 
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.3] tracking-tight mb-8"
                data-cms-field={`quote${currentIndex + 1}`}
              >
                <span className="text-white/30 text-4xl lg:text-6xl">"</span>
                <span className="text-white">{current.quote}</span>
                <span className="text-white/30 text-4xl lg:text-6xl">"</span>
              </blockquote>
              
              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white/50 text-base lg:text-lg max-w-2xl mx-auto"
                data-cms-field={`subtext${currentIndex + 1}`}
              >
                {current.subtext}
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel dots */}
        <div className="flex justify-center gap-3 mt-12">
          {statements.map((statement, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`relative h-2 rounded-full transition-all duration-500 ${
                idx === currentIndex 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={statement.label}
            >
              {idx === currentIndex && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 3, ease: 'linear' }}
                  className="absolute inset-0 bg-white/50 rounded-full origin-left"
                  style={{ display: isPaused ? 'none' : 'block' }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BigStatement;
