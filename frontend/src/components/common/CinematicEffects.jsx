import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';

// ================== ANIMATED COUNTER ==================
export const AnimatedCounter = ({ end, suffix = '', prefix = '', duration = 2, decimals = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    if (!isInView) return;
    
    let startTime;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentValue = easeOutExpo * end;
      
      setDisplayValue(decimals > 0 ? currentValue.toFixed(decimals) : Math.floor(currentValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [isInView, end, duration, decimals]);
  
  return (
    <span ref={ref}>
      {prefix}{displayValue}{suffix}
    </span>
  );
};

// ================== FLOATING ORBS ==================
export const FloatingOrbs = ({ count = 5, colors = ['#3B82F6', '#8B5CF6', '#EC4899'] }) => {
  const orbs = Array.from({ length: count }, (_, i) => ({
    id: i,
    width: 200 + Math.random() * 300,
    color: colors[i % colors.length],
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 10 + Math.random() * 10
  }));
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full blur-3xl"
          style={{
            width: `${orb.width}px`,
            height: `${orb.width}px`,
            background: `radial-gradient(circle, ${orb.color}20, transparent 70%)`,
            left: `${orb.left}%`,
            top: `${orb.top}%`,
          }}
          animate={{
            x: [0, 50, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// ================== SCROLL REVEAL TEXT ==================
export const ScrollRevealText = ({ text, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const words = text.split(' ');
  
  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
};

export default { AnimatedCounter, FloatingOrbs, ScrollRevealText };
