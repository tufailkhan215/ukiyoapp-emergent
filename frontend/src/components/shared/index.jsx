import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CustomCursor = () => {
  return null; // Custom cursor can be added later for extra polish
};

const Preloader = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 1.5 }}
      onAnimationComplete={() => {}}
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-16 h-16 border-2 border-white/20 border-t-violet-500 rounded-full mx-auto mb-6"
        />
        <span className="text-2xl font-bold text-white tracking-tighter">UKIYO</span>
      </motion.div>
    </motion.div>
  );
};

const SectionDivider = ({ variant = 'default' }) => {
  const variants = {
    default: 'from-transparent via-white/20 to-transparent',
    gradient: 'from-violet-500/50 via-fuchsia-500/50 to-pink-500/50',
    subtle: 'from-transparent via-white/10 to-transparent'
  };

  return (
    <div className={`h-px w-full bg-gradient-to-r ${variants[variant]}`} />
  );
};

const AnimatedText = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.span>
  );
};

const GradientText = ({ children, className = '' }) => {
  return (
    <span className={`bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  );
};

const Button = ({ children, variant = 'primary', href, to, className = '', ...props }) => {
  const baseClasses = 'group inline-flex items-center gap-2 font-semibold transition-all duration-300';
  
  const variants = {
    primary: 'px-6 py-3 bg-white text-black rounded-full hover:bg-violet-500 hover:text-white',
    secondary: 'px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/5',
    ghost: 'text-white hover:text-violet-400',
    gradient: 'px-6 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-full hover:opacity-90'
  };

  const content = (
    <>
      {children}
      <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
    </>
  );

  if (to) {
    return (
      <Link to={to}>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`${baseClasses} ${variants[variant]} ${className}`}
          {...props}
        >
          {content}
        </motion.button>
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={`${baseClasses} ${variants[variant]} ${className}`}
          {...props}
        >
          {content}
        </motion.button>
      </a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export { CustomCursor, Preloader, SectionDivider, AnimatedText, GradientText, Button };