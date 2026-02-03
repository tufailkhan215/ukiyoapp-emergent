import React from 'react';
import { motion } from 'framer-motion';

const MarqueeLogos = () => {
  return (
    <section className="relative py-20 bg-black overflow-hidden" data-testid="marquee-logos">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="text-center mb-12">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-[10px] font-medium text-white/30 tracking-[0.4em] uppercase"
        >
          Trusted by Industry Leaders
        </motion.span>
      </div>

      <div className="relative">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap mb-4"
        >
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">APPLE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">GOOGLE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">META</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">AMAZON</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">SPOTIFY</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">NIKE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">ADOBE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">TARGET</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">APPLE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">GOOGLE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">META</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">AMAZON</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">SPOTIFY</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">NIKE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">ADOBE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-white/[0.06]">TARGET</span>
        </motion.div>

        <motion.div 
          animate={{ x: [-1000, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex whitespace-nowrap"
        >
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>NETFLIX</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>TESLA</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>AIRBNB</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>UBER</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>STRIPE</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>FIGMA</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>SLACK</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>NOTION</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>NETFLIX</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>TESLA</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>AIRBNB</span>
          <span className="mx-10 text-3xl md:text-4xl font-bold text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.06)' }}>UBER</span>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default MarqueeLogos;
