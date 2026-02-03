import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MarqueeText = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -1000]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-1000, 0]);

  const items = [
    'STRATEGY',
    '•',
    'BRANDING',
    '•',
    'AUTOMATION',
    '•',
    'CONTENT',
    '•',
    'DESIGN',
    '•',
    'PRODUCTION',
    '•'
  ];

  return (
    <section ref={sectionRef} className="relative py-16 lg:py-24 bg-black overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      {/* Marquee Row 1 */}
      <motion.div
        style={{ x: x1 }}
        className="flex whitespace-nowrap mb-6"
      >
        {[...Array(4)].map((_, setIndex) => (
          <div key={`row1-${setIndex}`} className="flex items-center">
            {items.map((item, index) => (
              <span
                key={`row1-${setIndex}-${index}`}
                className={`mx-6 text-4xl md:text-6xl lg:text-7xl font-bold ${
                  item === '•'
                    ? 'text-violet-500'
                    : 'text-white/10 hover:text-white/30 transition-colors duration-300'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Marquee Row 2 */}
      <motion.div
        style={{ x: x2 }}
        className="flex whitespace-nowrap"
      >
        {[...Array(4)].map((_, setIndex) => (
          <div key={`row2-${setIndex}`} className="flex items-center">
            {items.map((item, index) => (
              <span
                key={`row2-${setIndex}-${index}`}
                className={`mx-6 text-4xl md:text-6xl lg:text-7xl font-bold ${
                  item === '•'
                    ? 'text-fuchsia-500'
                    : 'text-transparent bg-clip-text bg-gradient-to-r from-violet-400/20 to-fuchsia-400/20 hover:from-violet-400/40 hover:to-fuchsia-400/40 transition-all duration-300'
                }`}
                style={{ WebkitTextStroke: item === '•' ? 'none' : '1px rgba(255,255,255,0.1)' }}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    </section>
  );
};

export default MarqueeText;