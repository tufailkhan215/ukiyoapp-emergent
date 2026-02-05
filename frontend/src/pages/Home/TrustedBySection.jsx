import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useSectionContent } from '../../context/PageContentContext';

// Brand logos with their icons (using text representation for now - can be replaced with actual SVGs)
const defaultBrands = [
  { name: 'POLAROID', highlight: true },
  { name: 'SXSW', highlight: false },
  { name: 'COACHELLA', highlight: true },
  { name: 'WANDRD', highlight: false },
  { name: 'ADIDAS', highlight: true },
  { name: 'APPLE', highlight: false },
  { name: 'SPOTIFY', highlight: true },
  { name: 'NIKE', highlight: false },
];

const TrustedBySection = ({ variant = 'default' }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('home', 'trusted_by');
  
  // Parse logos from CMS or use defaults
  const logoString = fields.logos || '';
  const brands = logoString ? logoString.split(',').map((name, i) => ({ 
    name: name.trim(), 
    highlight: i % 2 === 0 
  })) : defaultBrands;
  
  const content = {
    title: fields.title || 'Brands That Trust Us',
    subtitle: fields.subtitle || "We've partnered with some of the most recognizable brands in the world.",
  };
  
  // If section disabled, don't render
  if (enabled === false) return null;

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 lg:py-28 bg-black overflow-hidden" 
      data-testid="trusted-by-section"
      data-cms-section="trusted_by"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            opacity: [0.02, 0.05, 0.02],
            scale: [1, 1.2, 1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-white blur-[150px]"
        />
        <motion.div
          animate={{
            opacity: [0.03, 0.06, 0.03],
            scale: [1.1, 1, 1.1],
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-white blur-[120px]"
        />
      </div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/[0.02] backdrop-blur-sm mb-6"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-white/50"
            />
            <span className="text-[11px] font-medium text-white/50 tracking-[0.3em] uppercase">Trusted By Industry Leaders</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-cms-field="title">
            {content.title.includes('Trust Us') ? (
              <>Brands That <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Trust Us</span></>
            ) : content.title}
          </h2>
          <p className="text-white/40 max-w-lg mx-auto" data-cms-field="subtitle">
            {content.subtitle}
          </p>
        </motion.div>

        {/* Animated logo grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative"
            >
              <div className="relative h-28 flex items-center justify-center glass-card overflow-hidden">
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                
                {/* Glow effect for highlighted brands */}
                {brand.highlight && (
                  <motion.div
                    animate={{ opacity: [0.1, 0.2, 0.1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
                  />
                )}
                
                <motion.span 
                  className={`text-2xl md:text-3xl font-bold transition-all duration-500 ${
                    brand.highlight 
                      ? 'text-white/40 group-hover:text-white/70' 
                      : 'text-white/20 group-hover:text-white/50'
                  }`}
                  style={{ 
                    textShadow: brand.highlight ? '0 0 40px rgba(255,255,255,0.2)' : 'none'
                  }}
                >
                  {brand.name}
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Animated scrolling marquee - Row 1 */}
        <div className="relative overflow-hidden py-4 mb-2">
          <motion.div 
            animate={{ x: [0, -1200] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="flex whitespace-nowrap"
          >
            {[...brands, ...brands, ...brands].map((brand, i) => (
              <span 
                key={`row1-${i}`} 
                className="mx-8 text-4xl md:text-5xl font-black text-white/[0.04] hover:text-white/10 transition-colors cursor-default"
              >
                {brand.name}
              </span>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
        </div>

        {/* Animated scrolling marquee - Row 2 (opposite direction) */}
        <div className="relative overflow-hidden py-4">
          <motion.div 
            animate={{ x: [-1200, 0] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="flex whitespace-nowrap"
          >
            {[...brands.reverse(), ...brands, ...brands].map((brand, i) => (
              <span 
                key={`row2-${i}`} 
                className="mx-8 text-4xl md:text-5xl font-black text-transparent hover:text-white/10 transition-colors cursor-default"
                style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}
              >
                {brand.name}
              </span>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default TrustedBySection;
