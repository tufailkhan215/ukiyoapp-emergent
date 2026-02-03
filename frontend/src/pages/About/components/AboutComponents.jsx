import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Mail } from 'lucide-react';

// Animated counter
export const AnimatedCounter = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const startTime = Date.now();
          
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, hasAnimated]);
  
  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight">
        {typeof end === 'string' && end.includes('$') ? '$' : ''}{count}{suffix}
      </div>
      <p className="text-white/40 text-sm mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
};

// Team member card
export const TeamMember = ({ member, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white/[0.02] border border-white/[0.05]">
        <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />
        
        <AnimatePresence>
          {isHovered && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute bottom-4 left-4 right-4 flex gap-2">
              <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-5">
        <h3 className="text-xl font-bold text-white">{member.name}</h3>
        <p className="text-white/50 text-sm mb-3">{member.role}</p>
        <p className="text-white/30 text-sm leading-relaxed">{member.bio}</p>
      </div>
    </motion.div>
  );
};

// Culture item
export const CultureItem = ({ number, title, description }) => (
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: number * 0.1 }}
    className="group border-b border-white/[0.05] py-8 hover:border-white/10 transition-colors"
  >
    <div className="flex items-start gap-6">
      <span className="text-6xl font-black text-white/[0.05] group-hover:text-white/10 transition-colors">
        {String(number).padStart(2, '0')}
      </span>
      <div className="pt-2">
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/40 leading-relaxed max-w-xl">{description}</p>
      </div>
    </div>
  </motion.div>
);

// Accomplishment card
export const AccomplishmentCard = ({ icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="group p-8 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-500"
  >
    <div className="w-12 h-12 rounded-full bg-white/[0.05] flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
      <img src={icon} alt="" className="w-6 h-6 invert opacity-60" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-white/40 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

// Marquee
export const MarqueeText = ({ text, direction = 'left', speed = 30 }) => (
  <div className="overflow-hidden whitespace-nowrap py-4">
    <motion.div
      animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      className="inline-flex"
    >
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-[12vw] font-black text-white/[0.03] uppercase tracking-tighter mx-8">
          {text}
        </span>
      ))}
    </motion.div>
  </div>
);
