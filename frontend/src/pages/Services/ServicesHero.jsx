import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const ServicesHero = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 400]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  // Marble/lava lamp canvas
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

    const blobs = [
      { x: 0.15, y: 0.25, r: 0.35, s: 0.00025, p: 0 },
      { x: 0.85, y: 0.45, r: 0.3, s: 0.0003, p: 2 },
      { x: 0.5, y: 0.75, r: 0.28, s: 0.00035, p: 4 },
      { x: 0.25, y: 0.65, r: 0.22, s: 0.0002, p: 1 },
      { x: 0.75, y: 0.2, r: 0.25, s: 0.00028, p: 3 },
    ];

    const animate = () => {
      time++;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      blobs.forEach((b) => {
        const x = canvas.width * (b.x + Math.sin(time * b.s + b.p) * 0.15);
        const y = canvas.height * (b.y + Math.cos(time * b.s * 1.2 + b.p) * 0.12);
        const r = Math.min(canvas.width, canvas.height) * b.r;

        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, 'rgba(255,255,255,0.08)');
        g.addColorStop(0.5, 'rgba(180,180,180,0.03)');
        g.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Noise
      const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const d = img.data;
      for (let i = 0; i < d.length; i += 16) {
        const n = (Math.random() - 0.5) * 10;
        d[i] += n; d[i+1] += n; d[i+2] += n;
      }
      ctx.putImageData(img, 0, 0);

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />

      {/* Giant background text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.span
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 0.015, scale: 1 }}
          transition={{ duration: 2 }}
          className="text-[22vw] font-bold text-white whitespace-nowrap tracking-tighter"
        >
          SERVICES
        </motion.span>
      </div>

      <motion.div style={{ y, opacity, scale }} className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-4">
            <span className="w-16 h-px bg-white/30" />
            <span className="text-[11px] font-medium text-white/50 tracking-[0.35em] uppercase">Our Services</span>
            <span className="w-16 h-px bg-white/30" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-[clamp(3rem,9vw,9rem)] font-bold text-white leading-[0.95] tracking-tight mb-8"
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
          className="text-lg md:text-xl text-white/40 max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          We work with founders, CEOs, and leadership teams to shape defining ideas and build the strategy and design systems that carry them through growth, complexity, and scale.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-[10px] text-white/30 tracking-[0.4em] uppercase">(Scroll to explore)</span>
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5 text-white/30" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default ServicesHero;