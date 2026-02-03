import React from 'react';
import { motion } from 'framer-motion';

const ClientLogosMarquee = () => {
  const clients = [
    'APPLE', 'ADOBE', 'GOOGLE', 'META', 'AMAZON', 'SPOTIFY', 'NIKE', 'TARGET',
    'APPLE', 'ADOBE', 'GOOGLE', 'META', 'AMAZON', 'SPOTIFY', 'NIKE', 'TARGET'
  ];

  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Label */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <span className="text-[10px] font-medium text-white/30 tracking-[0.4em] uppercase">
          Trusted by Industry Leaders
        </span>
      </motion.div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {clients.map((client, index) => (
            <span
              key={index}
              className="mx-12 text-2xl md:text-3xl font-bold text-white/10 hover:text-white/30 transition-colors duration-500 cursor-default"
            >
              {client}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
};

export default ClientLogosMarquee;