import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Different animation styles for service categories
const animationStyles = {
  'brand-strategy': {
    name: 'Strategic Flow',
    baseColor: [255, 255, 255],
    accentColor: [200, 180, 160],
    particleCount: 50,
    drawStyle: 'flow'
  },
  'ai-automations': {
    name: 'Neural Network',
    baseColor: [255, 255, 255],
    accentColor: [100, 180, 255],
    particleCount: 80,
    drawStyle: 'network'
  },
  'brand-identity': {
    name: 'Creative Burst',
    baseColor: [255, 255, 255],
    accentColor: [255, 150, 200],
    particleCount: 60,
    drawStyle: 'burst'
  },
  'digital-experience': {
    name: 'Digital Matrix',
    baseColor: [255, 255, 255],
    accentColor: [150, 255, 200],
    particleCount: 100,
    drawStyle: 'matrix'
  },
  'content-production': {
    name: 'Creative Waves',
    baseColor: [255, 255, 255],
    accentColor: [255, 200, 100],
    particleCount: 40,
    drawStyle: 'waves'
  },
  'growth-marketing': {
    name: 'Growth Pulse',
    baseColor: [255, 255, 255],
    accentColor: [100, 255, 150],
    particleCount: 70,
    drawStyle: 'pulse'
  }
};

// Default style
const defaultStyle = animationStyles['brand-strategy'];

const ServiceHeroCanvas = ({ category = 'brand-strategy' }) => {
  const canvasRef = useRef(null);
  const style = animationStyles[category] || defaultStyle;
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let particles = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };
    
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < style.particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          alpha: Math.random() * 0.5 + 0.2
        });
      }
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    const handleMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const drawFlow = () => {
      // Flowing marble effect
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.3 + i * 0.2 + Math.sin(time * 0.0002 + i) * 0.15);
        const y = canvas.height * (0.4 + Math.cos(time * 0.00025 + i * 2) * 0.2);
        const g = ctx.createRadialGradient(x, y, 0, x, y, canvas.width * 0.4);
        g.addColorStop(0, `rgba(${style.baseColor.join(',')},0.06)`);
        g.addColorStop(0.3, `rgba(${style.accentColor.join(',')},0.02)`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, canvas.width * 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    
    const drawNetwork = () => {
      // AI Neural network effect
      particles.forEach((p, i) => {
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
        ctx.fillStyle = `rgba(${style.accentColor.join(',')},${p.alpha * 0.3})`;
        ctx.fill();
        
        // Connect nearby particles
        particles.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${style.accentColor.join(',')},${0.1 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      
      // Central glow
      const cx = canvas.width * (0.5 + Math.sin(time * 0.0003) * 0.1);
      const cy = canvas.height * (0.5 + Math.cos(time * 0.0004) * 0.1);
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, canvas.width * 0.4);
      cg.addColorStop(0, `rgba(${style.accentColor.join(',')},0.08)`);
      cg.addColorStop(0.5, `rgba(${style.baseColor.join(',')},0.03)`);
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, canvas.width * 0.4, 0, Math.PI * 2);
      ctx.fill();
    };
    
    const drawBurst = () => {
      // Creative burst effect
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2 + time * 0.0003;
        const distance = 200 + Math.sin(time * 0.002 + i) * 100;
        const x = cx + Math.cos(angle) * distance;
        const y = cy + Math.sin(angle) * distance;
        
        const g = ctx.createRadialGradient(x, y, 0, x, y, 150);
        g.addColorStop(0, `rgba(${style.accentColor.join(',')},0.08)`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 150, 0, Math.PI * 2);
        ctx.fill();
      }
      
      // Central glow
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, canvas.width * 0.3);
      cg.addColorStop(0, `rgba(${style.baseColor.join(',')},0.06)`);
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, canvas.width * 0.3, 0, Math.PI * 2);
      ctx.fill();
    };
    
    const drawMatrix = () => {
      // Digital matrix effect - falling characters
      ctx.font = '14px monospace';
      for (let i = 0; i < 30; i++) {
        const x = (i * 50 + time * 0.5) % canvas.width;
        const yOffset = (time * 0.3 + i * 100) % canvas.height;
        
        for (let j = 0; j < 15; j++) {
          const y = (yOffset + j * 20) % canvas.height;
          const alpha = 0.03 - (j * 0.002);
          if (alpha > 0) {
            ctx.fillStyle = `rgba(${style.accentColor.join(',')},${alpha})`;
            ctx.fillText(String.fromCharCode(0x30A0 + Math.random() * 96), x, y);
          }
        }
      }
      
      // Overlay glow
      const g = ctx.createRadialGradient(canvas.width / 2, canvas.height / 2, 0, canvas.width / 2, canvas.height / 2, canvas.width * 0.5);
      g.addColorStop(0, `rgba(${style.accentColor.join(',')},0.05)`);
      g.addColorStop(0.5, `rgba(${style.baseColor.join(',')},0.02)`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };
    
    const drawWaves = () => {
      // Creative waves effect
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height / 2);
        
        for (let x = 0; x < canvas.width; x += 10) {
          const y = canvas.height / 2 + 
            Math.sin(x * 0.01 + time * 0.002 + i * 0.5) * (50 + i * 20) +
            Math.sin(x * 0.02 + time * 0.003) * 30;
          ctx.lineTo(x, y);
        }
        
        ctx.strokeStyle = `rgba(${style.accentColor.join(',')},${0.08 - i * 0.015})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      
      // Add glowing orbs
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.2 + i * 0.3 + Math.sin(time * 0.0003 + i) * 0.1);
        const y = canvas.height * (0.5 + Math.cos(time * 0.0004 + i * 2) * 0.2);
        const g = ctx.createRadialGradient(x, y, 0, x, y, 200);
        g.addColorStop(0, `rgba(${style.baseColor.join(',')},0.06)`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 200, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    
    const drawPulse = () => {
      // Growth pulse effect
      const cx = canvas.width / 2;
      const cy = canvas.height / 2;
      
      // Pulsing rings
      for (let i = 0; i < 5; i++) {
        const pulsePhase = (time * 0.002 + i * 0.5) % (Math.PI * 2);
        const radius = 100 + Math.sin(pulsePhase) * 300;
        const alpha = Math.max(0, 0.1 - (radius / 3000));
        
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${style.accentColor.join(',')},${alpha})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      
      // Rising particles
      particles.forEach((p, i) => {
        p.y -= 0.5;
        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${style.accentColor.join(',')},${p.alpha * 0.4})`;
        ctx.fill();
      });
      
      // Central glow
      const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, canvas.width * 0.4);
      cg.addColorStop(0, `rgba(${style.accentColor.join(',')},0.08)`);
      cg.addColorStop(0.5, `rgba(${style.baseColor.join(',')},0.03)`);
      cg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(cx, cy, canvas.width * 0.4, 0, Math.PI * 2);
      ctx.fill();
    };
    
    const animate = () => {
      time++;
      
      // Clear with black
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Mouse glow (always present)
      const mx = mouseX * canvas.width;
      const my = mouseY * canvas.height;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 350);
      mg.addColorStop(0, `rgba(${style.baseColor.join(',')},0.05)`);
      mg.addColorStop(0.5, `rgba(${style.accentColor.join(',')},0.02)`);
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Draw based on style
      switch (style.drawStyle) {
        case 'network':
          drawNetwork();
          break;
        case 'burst':
          drawBurst();
          break;
        case 'matrix':
          drawMatrix();
          break;
        case 'waves':
          drawWaves();
          break;
        case 'pulse':
          drawPulse();
          break;
        case 'flow':
        default:
          drawFlow();
          break;
      }
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [style]);
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

// Floating decorative elements
const FloatingElements = ({ category }) => {
  const style = animationStyles[category] || defaultStyle;
  const color = style.accentColor.join(',');
  
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Floating orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: 4 + Math.random() * 8,
            height: 4 + Math.random() * 8,
            background: `rgba(${color},0.3)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
};

export { ServiceHeroCanvas, FloatingElements, animationStyles };
