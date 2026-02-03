import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const ServiceHero = () => {
  const canvasRef = useRef(null);

  // Marble / Lava lamp effect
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
      { x: 0.2, y: 0.3, radius: 0.3, speed: 0.0002 },
      { x: 0.8, y: 0.5, radius: 0.25, speed: 0.00025 },
      { x: 0.5, y: 0.7, radius: 0.22, speed: 0.0003 },
      { x: 0.3, y: 0.8, radius: 0.18, speed: 0.00022 },
      { x: 0.7, y: 0.2, radius: 0.2, speed: 0.00028 },
    ];

    const animate = () => {
      time += 1;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      blobs.forEach((blob, i) => {
        const x = canvas.width * (blob.x + Math.sin(time * blob.speed + i * 2) * 0.15);
        const y = canvas.height * (blob.y + Math.cos(time * blob.speed * 1.2 + i * 2) * 0.12);
        const radius = Math.min(canvas.width, canvas.height) * blob.radius;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
        gradient.addColorStop(0.4, 'rgba(180, 180, 180, 0.03)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Noise texture
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
        const noise = (Math.random() - 0.5) * 12;
        data[i] += noise;
        data[i + 1] += noise;
        data[i + 2] += noise;
      }
      ctx.putImageData(imageData, 0, 0);

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.7 }}
      />

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black opacity-50" />

      {/* Large Background Text */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.02 }}
          transition={{ duration: 2 }}
          className="text-[20vw] font-bold text-white whitespace-nowrap"
        >
          SERVICES
        </motion.span>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 pt-32 pb-20">
        <div className="text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 mb-10"
          >
            <span className="w-12 h-px bg-white/30" />
            <span className="text-xs font-medium text-white/50 tracking-[0.3em] uppercase">Our Services</span>
            <span className="w-12 h-px bg-white/30" />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-white leading-[0.95] mb-8"
          >
            Let's Plant
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">
              Your Flag
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            We work with founders, CEOs, and leadership teams to shape defining ideas
            and build the strategy and design systems that carry them through growth,
            complexity, and scale.
          </motion.p>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col items-center gap-3 mt-20"
          >
            <span className="text-[10px] text-white/30 tracking-[0.3em] uppercase">(Scroll)</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <ArrowDown className="w-5 h-5 text-white/30" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHero;