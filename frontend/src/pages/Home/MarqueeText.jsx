import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MarqueeText = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [0, -500]);
  const x2 = useTransform(scrollYProgress, [0, 1], [-500, 0]);

  const items = ['STRATEGY', '•', 'BRANDING', '•', 'AUTOMATION', '•', 'CONTENT', '•', 'DESIGN', '•'];

  return (
    <section ref={sectionRef} className="relative py-16 lg:py-24 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Row 1 */}
      <motion.div
        style={{ x: x1 }}
        className="flex whitespace-nowrap mb-6"
      >
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center">
            {items.map((item, index) => (
              <span
                key={`${setIndex}-${index}`}
                className={`mx-6 text-4xl md:text-6xl lg:text-7xl font-bold ${
                  item === '•' ? 'text-white/20' : 'text-white/[0.06] hover:text-white/20 transition-colors duration-500'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Row 2 */}
      <motion.div
        style={{ x: x2 }}
        className="flex whitespace-nowrap"
      >
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex items-center">
            {items.map((item, index) => (
              <span
                key={`${setIndex}-${index}`}
                className={`mx-6 text-4xl md:text-6xl lg:text-7xl font-bold ${
                  item === '•' ? 'text-white/10' : 'text-transparent stroke-text'
                }`}
                style={item !== '•' ? { WebkitTextStroke: '1px rgba(255,255,255,0.08)' } : {}}
              >
                {item}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default MarqueeText;