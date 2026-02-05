import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useSectionContent } from '../../context/PageContentContext';

// Different animation variants for each page
const animationVariants = {
  home: {
    bg: 'radial-gradient(ellipse at 50% 50%, rgba(255,255,255,0.04), transparent 60%)',
    particles: true,
    orbits: true,
  },
  about: {
    bg: 'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.03), transparent 50%)',
    waves: true,
  },
  work: {
    bg: 'linear-gradient(135deg, rgba(255,255,255,0.02) 0%, transparent 50%, rgba(255,255,255,0.02) 100%)',
    grid: true,
  },
  services: {
    bg: 'radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.05), transparent 60%)',
    pulse: true,
  },
  contact: {
    bg: 'radial-gradient(circle at center, rgba(255,255,255,0.03), transparent 70%)',
    glow: true,
  },
  blog: {
    bg: 'linear-gradient(180deg, rgba(255,255,255,0.02) 0%, transparent 100%)',
    lines: true,
  }
};

// Floating Particles
const Particles = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(30)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-white/30 rounded-full"
        style={{
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          y: [0, -100, 0],
          x: [0, Math.random() * 50 - 25, 0],
          opacity: [0, 0.5, 0],
          scale: [0, 1, 0],
        }}
        transition={{
          duration: 4 + Math.random() * 3,
          repeat: Infinity,
          delay: Math.random() * 3,
        }}
      />
    ))}
  </div>
);

// Orbiting elements
const Orbits = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      animate={{ rotate: 360 }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
    >
      <div className="relative w-[600px] h-[600px]">
        <div className="absolute inset-0 rounded-full border border-white/[0.05]" />
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/20"
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.div>
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      animate={{ rotate: -360 }}
      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
    >
      <div className="relative w-[450px] h-[450px]">
        <div className="absolute inset-0 rounded-full border border-dashed border-white/[0.03]" />
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-white/30"
        />
      </div>
    </motion.div>
  </div>
);

// Wave animation
const Waves = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(3)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute bottom-0 left-0 right-0 h-32"
        style={{
          background: `linear-gradient(180deg, transparent, rgba(255,255,255,${0.02 - i * 0.005}))`,
        }}
        animate={{
          y: [0, -10, 0],
          scaleY: [1, 1.2, 1],
        }}
        transition={{
          duration: 4 + i,
          repeat: Infinity,
          delay: i * 0.5,
        }}
      />
    ))}
  </div>
);

// Grid pattern
const Grid = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
    <div 
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
    <motion.div
      className="absolute inset-0"
      animate={{
        backgroundPosition: ['0 0', '60px 60px'],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
      }}
    />
  </div>
);

// Pulsing center
const Pulse = () => (
  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
    {[...Array(3)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full border border-white/10"
        animate={{
          scale: [1, 2, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: i * 1.3,
        }}
        style={{
          width: 200 + i * 100,
          height: 200 + i * 100,
        }}
      />
    ))}
  </div>
);

// Glow effect
const Glow = () => (
  <div className="absolute inset-0 pointer-events-none">
    <motion.div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.1, 0.2, 0.1],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
      }}
      style={{
        background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
        filter: 'blur(40px)',
      }}
    />
  </div>
);

// Animated lines
const Lines = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    {[...Array(5)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
        style={{ top: `${20 + i * 15}%`, width: '100%' }}
        animate={{
          x: ['-100%', '100%'],
          opacity: [0, 1, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          delay: i * 1.5,
        }}
      />
    ))}
  </div>
);

const DynamicCTA = ({ 
  variant = 'home',
  title: propTitle,
  subtitle: propSubtitle,
  buttonText: propButtonText,
  buttonLink: propButtonLink
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const config = animationVariants[variant] || animationVariants.home;
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('home', 'cta');
  
  // Use CMS content or props or defaults
  const title = propTitle || fields.title || "Let's create something great";
  const subtitle = propSubtitle || fields.subtitle || "Ready to transform your brand?";
  const buttonText = propButtonText || fields.button_text || "Book Free Consultation";
  const buttonLink = propButtonLink || fields.button_link || "https://tidycal.com/salesautomateiq";
  
  // If section disabled, don't render
  if (enabled === false) return null;

  return (
    <section 
      ref={ref}
      className="relative py-32 lg:py-48 bg-black overflow-hidden"
      data-testid="dynamic-cta"
      data-cms-section="cta"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Dynamic background based on variant */}
      <div className="absolute inset-0" style={{ background: config.bg }} />
      
      {/* Animated elements based on variant */}
      {config.particles && <Particles />}
      {config.orbits && <Orbits />}
      {config.waves && <Waves />}
      {config.grid && <Grid />}
      {config.pulse && <Pulse />}
      {config.glow && <Glow />}
      {config.lines && <Lines />}

      <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase mb-6"
          >
            (Ready to Rally Around Your Big Idea?)
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {title.split(' ').map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                className={i > 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600' : ''}
              >
                {word}{' '}
              </motion.span>
            ))}
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6 }}
            className="text-lg text-white/50 mb-10 max-w-xl mx-auto"
          >
            {subtitle}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <a 
              href={buttonLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg relative overflow-hidden"
              >
                {/* Button shimmer effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                />
                <span className="relative flex items-center gap-3">
                  {buttonText}
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </motion.button>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DynamicCTA;
