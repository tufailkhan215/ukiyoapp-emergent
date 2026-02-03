import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0.5, y: 0.5 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, 400]), { stiffness: 100, damping: 30 });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -100]);

  // Mouse tracking for interactive blob
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Lava lamp canvas animation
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
      { x: 0.2, y: 0.3, radius: 0.35, speed: 0.0003, phase: 0 },
      { x: 0.8, y: 0.6, radius: 0.28, speed: 0.0004, phase: 2 },
      { x: 0.5, y: 0.8, radius: 0.25, speed: 0.0005, phase: 4 },
      { x: 0.15, y: 0.7, radius: 0.2, speed: 0.00035, phase: 1 },
      { x: 0.85, y: 0.25, radius: 0.22, speed: 0.00045, phase: 3 },
    ];

    const animate = () => {
      time += 1;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Mouse-following blob
      const mouseGradient = ctx.createRadialGradient(
        mousePosition.x * canvas.width,
        mousePosition.y * canvas.height,
        0,
        mousePosition.x * canvas.width,
        mousePosition.y * canvas.height,
        300
      );
      mouseGradient.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      mouseGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = mouseGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Animated blobs
      blobs.forEach((blob) => {
        const x = canvas.width * (blob.x + Math.sin(time * blob.speed + blob.phase) * 0.12);
        const y = canvas.height * (blob.y + Math.cos(time * blob.speed * 1.3 + blob.phase) * 0.1);
        const radius = Math.min(canvas.width, canvas.height) * blob.radius;

        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.07)');
        gradient.addColorStop(0.5, 'rgba(200, 200, 200, 0.03)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Subtle noise
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 16) {
        const noise = (Math.random() - 0.5) * 8;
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
  }, [mousePosition]);

  const titleWords = ['We', 'Create', 'Exceptional', 'Brand', 'Experiences'];

  return (
    <section ref={containerRef} className="relative min-h-[120vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

      {/* Grid */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }}
      />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 text-center"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-12"
        >
          <div className="inline-flex items-center gap-4">
            <motion.span 
              className="w-16 h-px bg-gradient-to-r from-transparent to-white/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <span className="text-[11px] font-medium text-white/50 tracking-[0.35em] uppercase">Creative Branding Agency</span>
            <motion.span 
              className="w-16 h-px bg-gradient-to-l from-transparent to-white/40"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Main Title with staggered word animation */}
        <motion.div style={{ y: textY }} className="overflow-hidden mb-10">
          <h1 className="text-[clamp(3rem,10vw,10rem)] font-bold leading-[0.9] tracking-tight">
            {titleWords.map((word, index) => (
              <motion.span
                key={index}
                initial={{ y: 200, opacity: 0, rotateX: -80 }}
                animate={{ y: 0, opacity: 1, rotateX: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.4 + index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`inline-block mr-[0.2em] ${
                  index >= 2 ? 'text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600' : 'text-white'
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="text-lg md:text-xl lg:text-2xl text-white/40 max-w-3xl mx-auto mb-16 leading-relaxed font-light"
        >
          Through strategy, creativity, and cutting-edge automation—delivering
          impactful results that transform businesses.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative px-10 py-5 bg-white text-black rounded-full font-semibold text-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Book Discovery Call
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-gray-200 to-white"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </Link>
          <Link to="/work">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group px-10 py-5 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-white/5 transition-all"
            >
              <span className="flex items-center gap-3">
                View Case Studies
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileHover={{ opacity: 1, x: 0 }}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </motion.span>
              </span>
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] text-white/30 tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 bg-white/50 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;