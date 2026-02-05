import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSectionContent } from '../../context/PageContentContext';

const HeroSection = () => {
  const canvasRef = useRef(null);
  
  // Get CMS content with fallbacks
  const { fields, enabled } = useSectionContent('home', 'hero');
  
  // Default content (fallback if CMS data not loaded)
  const content = {
    headline: fields.headline || 'WE BUILD BRANDS',
    subheadline: fields.subheadline || 'THAT PRINT MONEY',
    description: fields.description || 'Premium brand development, AI automation, and content production for businesses ready to dominate their market.',
    ctaText: fields.cta_text || 'Start Your Project',
    ctaLink: fields.cta_link || '/contact',
    secondaryCtaText: fields.secondary_cta_text || 'View Our Work',
    secondaryCtaLink: fields.secondary_cta_link || '/work',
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
      
      // Deep black base
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mouse-following glow
      const mx = mouseX * canvas.width;
      const my = mouseY * canvas.height;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 350);
      mg.addColorStop(0, 'rgba(255,255,255,0.04)');
      mg.addColorStop(0.5, 'rgba(200,200,200,0.02)');
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Marble blob 1 - Large slow moving
      const x1 = canvas.width * (0.25 + Math.sin(time * 0.0002) * 0.15);
      const y1 = canvas.height * (0.35 + Math.cos(time * 0.00025) * 0.1);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, canvas.width * 0.45);
      g1.addColorStop(0, 'rgba(255,255,255,0.06)');
      g1.addColorStop(0.3, 'rgba(180,180,180,0.03)');
      g1.addColorStop(0.6, 'rgba(100,100,100,0.015)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(x1, y1, canvas.width * 0.45, 0, Math.PI * 2);
      ctx.fill();

      // Marble blob 2 - Medium organic movement
      const x2 = canvas.width * (0.75 + Math.sin(time * 0.00028 + 2) * 0.12);
      const y2 = canvas.height * (0.55 + Math.cos(time * 0.00022 + 2) * 0.12);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, canvas.width * 0.38);
      g2.addColorStop(0, 'rgba(255,255,255,0.05)');
      g2.addColorStop(0.4, 'rgba(150,150,150,0.025)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x2, y2, canvas.width * 0.38, 0, Math.PI * 2);
      ctx.fill();

      // Marble blob 3 - Smaller accent
      const x3 = canvas.width * (0.5 + Math.sin(time * 0.0003 + 4) * 0.18);
      const y3 = canvas.height * (0.75 + Math.cos(time * 0.00035 + 4) * 0.1);
      const g3 = ctx.createRadialGradient(x3, y3, 0, x3, y3, canvas.width * 0.28);
      g3.addColorStop(0, 'rgba(255,255,255,0.04)');
      g3.addColorStop(0.5, 'rgba(130,130,130,0.02)');
      g3.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g3;
      ctx.beginPath();
      ctx.arc(x3, y3, canvas.width * 0.28, 0, Math.PI * 2);
      ctx.fill();

      // Marble veins effect
      ctx.strokeStyle = 'rgba(255,255,255,0.015)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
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

      // Subtle noise grain
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 16) {
        const noise = (Math.random() - 0.5) * 8;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
      }
      ctx.putImageData(imageData, 0, 0);

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  // If section is disabled in CMS, don't render
  if (enabled === false) return null;

  return (
    <section className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-black" data-testid="hero-section">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
      
      {/* Gradient overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-10"
        >
          <div className="inline-flex items-center gap-4">
            <motion.span 
              className="w-14 h-px bg-gradient-to-r from-transparent to-white/30"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-[11px] font-medium text-white/50 tracking-[0.35em] uppercase">Creative Branding Agency</span>
            <motion.span 
              className="w-14 h-px bg-gradient-to-l from-transparent to-white/30"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>

        <div className="overflow-hidden mb-8">
          <motion.h1 
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[9rem] font-bold leading-[0.9] tracking-tight"
            data-cms-field="headline"
          >
            <span className="text-white">{content.headline}</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">{content.subheadline}</span>
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-base md:text-lg lg:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed font-light"
          data-cms-field="description"
        >
          {content.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link to={content.ctaLink}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold text-base overflow-hidden"
              data-testid="hero-cta-primary"
              data-cms-field="cta_text"
            >
              <span className="relative z-10 flex items-center gap-2">
                {content.ctaText}
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </motion.button>
          </Link>
          <Link to={content.secondaryCtaLink}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group px-8 py-4 border border-white/20 text-white rounded-full font-semibold text-base hover:bg-white/5 transition-all"
              data-testid="hero-cta-secondary"
              data-cms-field="secondary_cta_text"
            >
              <span className="flex items-center gap-2">
                {content.secondaryCtaText}
                <ArrowUpRight className="w-5 h-5" />
              </span>
            </motion.button>
          </Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] text-white/30 tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5"
        >
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 bg-white/50 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
