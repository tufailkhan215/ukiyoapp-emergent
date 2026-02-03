import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const ServicesHero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      time++;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Blob 1
      const x1 = canvas.width * (0.2 + Math.sin(time * 0.0003) * 0.1);
      const y1 = canvas.height * (0.3 + Math.cos(time * 0.0004) * 0.1);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, canvas.width * 0.4);
      g1.addColorStop(0, 'rgba(255,255,255,0.06)');
      g1.addColorStop(0.5, 'rgba(200,200,200,0.02)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(x1, y1, canvas.width * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Blob 2
      const x2 = canvas.width * (0.8 + Math.sin(time * 0.0004 + 2) * 0.1);
      const y2 = canvas.height * (0.6 + Math.cos(time * 0.0003 + 2) * 0.1);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, canvas.width * 0.35);
      g2.addColorStop(0, 'rgba(255,255,255,0.05)');
      g2.addColorStop(0.5, 'rgba(180,180,180,0.02)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x2, y2, canvas.width * 0.35, 0, Math.PI * 2);
      ctx.fill();

      // Blob 3
      const x3 = canvas.width * (0.5 + Math.sin(time * 0.00035 + 4) * 0.12);
      const y3 = canvas.height * (0.75 + Math.cos(time * 0.00045 + 4) * 0.1);
      const g3 = ctx.createRadialGradient(x3, y3, 0, x3, y3, canvas.width * 0.3);
      g3.addColorStop(0, 'rgba(255,255,255,0.04)');
      g3.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g3;
      ctx.beginPath();
      ctx.arc(x3, y3, canvas.width * 0.3, 0, Math.PI * 2);
      ctx.fill();

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black" data-testid="services-hero">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />

      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.span
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.015, scale: 1 }}
          transition={{ duration: 2 }}
          className="text-[20vw] font-bold text-white whitespace-nowrap tracking-tighter select-none"
        >
          SERVICES
        </motion.span>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-4">
            <span className="w-12 h-px bg-white/30" />
            <span className="text-[11px] font-medium text-white/50 tracking-[0.35em] uppercase">Our Services</span>
            <span className="w-12 h-px bg-white/30" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-8"
        >
          Let's Plant
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">
            Your Flag
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-base md:text-lg text-white/40 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          We work with founders, CEOs, and leadership teams to shape defining ideas and build strategy and design systems for growth at scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-[10px] text-white/30 tracking-[0.4em] uppercase">(Scroll to explore)</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-white/30" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;
