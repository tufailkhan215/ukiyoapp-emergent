import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, useSpring, useTransform, AnimatePresence } from 'framer-motion';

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
      
      // Easing function (ease-out-expo)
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

// ================== CINEMATIC BACKGROUND - AURORA ==================
export const AuroraBackground = ({ variant = 'default' }) => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    
    const colors = {
      default: ['rgba(59,130,246,0.15)', 'rgba(139,92,246,0.12)', 'rgba(236,72,153,0.1)'],
      emerald: ['rgba(16,185,129,0.15)', 'rgba(20,184,166,0.12)', 'rgba(6,182,212,0.1)'],
      amber: ['rgba(245,158,11,0.15)', 'rgba(249,115,22,0.12)', 'rgba(239,68,68,0.1)'],
      purple: ['rgba(139,92,246,0.15)', 'rgba(168,85,247,0.12)', 'rgba(236,72,153,0.1)']
    };
    
    const colorSet = colors[variant] || colors.default;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    const animate = () => {
      time += 0.002;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Aurora waves
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.3 + i * 0.2 + Math.sin(time + i) * 0.1);
        const y = canvas.height * (0.3 + Math.cos(time * 0.7 + i * 2) * 0.2);
        const radius = canvas.width * (0.3 + Math.sin(time * 0.5 + i) * 0.1);
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, colorSet[i % colorSet.length]);
        gradient.addColorStop(0.5, colorSet[(i + 1) % colorSet.length].replace('0.1', '0.05'));
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Noise/grain overlay
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 4) {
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
    };
  }, [variant]);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

// ================== PARTICLE FIELD BACKGROUND ==================
export const ParticleField = ({ color = 'white', density = 50 }) => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let mouseX = 0;
    let mouseY = 0;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };
    
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < density; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        // Mouse interaction
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          p.vx -= dx * 0.0001;
          p.vy -= dy * 0.0001;
        }
        
        p.x += p.vx;
        p.y += p.vy;
        
        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
        
        // Draw connections
        particles.slice(i + 1).forEach(p2 => {
          const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.1 * (1 - d / 100)})`;
            ctx.stroke();
          }
        });
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [color, density]);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

// ================== FLOATING ORB BACKGROUND ==================
export const FloatingOrbs = ({ count = 5, colors = ['#3B82F6', '#8B5CF6', '#EC4899'] }) => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl"
          style={{
            width: `${200 + Math.random() * 300}px`,
            height: `${200 + Math.random() * 300}px`,
            background: `radial-gradient(circle, ${colors[i % colors.length]}20, transparent 70%)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// ================== GRID LINES BACKGROUND ==================
export const GridBackground = ({ color = 'white', opacity = 0.03 }) => {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(255,255,255,${opacity}) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,${opacity}) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px'
      }}
    />
  );
};

// ================== INTERACTIVE TECH STACK MODAL ==================
export const TechStackModal = ({ isOpen, onClose, tech }) => {
  if (!tech) return null;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 p-6"
          >
            <div className={`relative rounded-3xl bg-gradient-to-br ${tech.gradient} p-[1px]`}>
              <div className="bg-black rounded-3xl p-8 overflow-hidden">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  ✕
                </button>
                
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center`}>
                    <tech.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{tech.name}</h3>
                    <p className="text-white/50">{tech.category}</p>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-white/70 text-lg leading-relaxed mb-8">{tech.description}</p>
                
                {/* Features */}
                <div className="space-y-4 mb-8">
                  <h4 className="text-white font-semibold text-sm uppercase tracking-wider">Key Features</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {tech.features?.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2 text-white/60"
                      >
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${tech.gradient}`} />
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Stats */}
                {tech.stats && (
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                    {tech.stats.map((stat, i) => (
                      <div key={i} className="text-center">
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-white/40 text-xs">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ================== INTERACTIVE TECH CARD ==================
export const InteractiveTechCard = ({ tech, onClick, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="group relative text-left w-full"
    >
      {/* Glow effect */}
      <motion.div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${tech.gradient} opacity-0 blur-xl`}
        animate={{ opacity: isHovered ? 0.3 : 0 }}
        transition={{ duration: 0.3 }}
      />
      
      <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 group-hover:border-white/20 group-hover:bg-white/[0.04] transition-all duration-300">
        <div className="flex items-center gap-4 mb-4">
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            <tech.icon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h4 className="text-white font-semibold group-hover:text-white transition-colors">{tech.name}</h4>
            <p className="text-white/40 text-sm">{tech.category}</p>
          </div>
        </div>
        
        <p className="text-white/50 text-sm line-clamp-2 mb-4">{tech.shortDesc}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {tech.tags?.slice(0, 2).map((tag, i) => (
              <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/40">{tag}</span>
            ))}
          </div>
          <motion.span 
            className="text-white/40 text-sm"
            animate={{ x: isHovered ? 5 : 0 }}
          >
            Learn more →
          </motion.span>
        </div>
      </div>
    </motion.button>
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

// ================== MAGNETIC BUTTON ==================
export const MagneticButton = ({ children, className = '', ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setPosition({
      x: (e.clientX - centerX) * 0.2,
      y: (e.clientY - centerY) * 0.2
    });
  };
  
  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };
  
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default { AnimatedCounter, AuroraBackground, ParticleField, FloatingOrbs, GridBackground, TechStackModal, InteractiveTechCard, ScrollRevealText, MagneticButton };
