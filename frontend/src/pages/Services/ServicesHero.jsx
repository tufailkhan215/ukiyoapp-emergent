import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useSectionContent } from '../../context/PageContentContext';

const ServicesHero = () => {
  const canvasRef = useRef(null);
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('services', 'hero');
  
  const content = {
    headline: fields.headline || 'OUR SERVICES',
    subheadline: fields.subheadline || 'Full-service brand development for the digital age. Strategy, design, technology, and growth.',
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      time++;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mouse glow
      const mx = mouseX * canvas.width;
      const my = mouseY * canvas.height;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 400);
      mg.addColorStop(0, 'rgba(255,255,255,0.05)');
      mg.addColorStop(0.5, 'rgba(200,200,200,0.02)');
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Marble blob 1
      const x1 = canvas.width * (0.2 + Math.sin(time * 0.0003) * 0.1);
      const y1 = canvas.height * (0.3 + Math.cos(time * 0.0004) * 0.1);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, canvas.width * 0.4);
      g1.addColorStop(0, 'rgba(255,255,255,0.06)');
      g1.addColorStop(0.5, 'rgba(150,150,150,0.02)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(x1, y1, canvas.width * 0.4, 0, Math.PI * 2);
      ctx.fill();

      // Marble blob 2
      const x2 = canvas.width * (0.8 + Math.sin(time * 0.0004 + 2) * 0.1);
      const y2 = canvas.height * (0.6 + Math.cos(time * 0.0003 + 2) * 0.1);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, canvas.width * 0.35);
      g2.addColorStop(0, 'rgba(255,255,255,0.05)');
      g2.addColorStop(0.4, 'rgba(150,150,150,0.02)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x2, y2, canvas.width * 0.35, 0, Math.PI * 2);
      ctx.fill();

      // Marble veins
      ctx.strokeStyle = 'rgba(255,255,255,0.015)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const startX = Math.sin(time * 0.0001 + i) * canvas.width * 0.3 + canvas.width * 0.5;
        const startY = Math.cos(time * 0.00012 + i * 0.5) * canvas.height * 0.2;
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(
          startX + 200, startY + 300 + Math.sin(time * 0.0002) * 50,
          startX - 100, startY + 600 + Math.cos(time * 0.00015) * 80,
          startX + 50, canvas.height
        );
        ctx.stroke();
      }

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black" data-testid="services-hero">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.span
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 0.02, scale: 1 }}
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
            <span className="w-12 h-px bg-gradient-to-r from-transparent to-white/30" />
            <span className="text-[11px] font-medium text-white/50 tracking-[0.35em] uppercase">Our Services</span>
            <span className="w-12 h-px bg-gradient-to-l from-transparent to-white/30" />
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
          className="text-base md:text-lg text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed"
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
