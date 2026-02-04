import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

// Before/After Interactive Slider Component
const BeforeAfterSlider = ({ 
  beforeImage, 
  afterImage, 
  beforeLabel = 'Before', 
  afterLabel = 'After',
  className = ''
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  
  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  
  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };
  
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };
  
  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };
  
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);
  
  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl cursor-ew-resize select-none ${className}`}
      onMouseDown={handleMouseDown}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
    >
      {/* After Image (Full width, bottom layer) */}
      <div className="relative aspect-video">
        <img 
          src={afterImage} 
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        
        {/* Before Image (Clipped) */}
        <div 
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img 
            src={beforeImage} 
            alt={beforeLabel}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ 
              width: `${100 / (sliderPosition / 100)}%`,
              maxWidth: 'none'
            }}
            draggable={false}
          />
        </div>
        
        {/* Slider Line */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
          style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
        >
          {/* Slider Handle */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center">
            <div className="flex items-center gap-1">
              <svg className="w-3 h-3 text-gray-600 rotate-180" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              <svg className="w-3 h-3 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
          </div>
        </div>
        
        {/* Labels */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-white text-sm font-medium">
          {beforeLabel}
        </div>
        <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-black text-sm font-medium">
          {afterLabel}
        </div>
      </div>
    </div>
  );
};

// Vertical Before/After Slider
const BeforeAfterVertical = ({ 
  beforeImage, 
  afterImage, 
  beforeLabel = 'Before', 
  afterLabel = 'After',
  className = ''
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);
  
  const handleMove = (clientY) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const y = clientY - rect.top;
    const percentage = Math.max(0, Math.min(100, (y / rect.height) * 100));
    setSliderPosition(percentage);
  };
  
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientY);
  };
  
  useEffect(() => {
    if (isDragging) {
      const handleUp = () => setIsDragging(false);
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleUp);
      };
    }
  }, [isDragging]);
  
  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl cursor-ns-resize select-none ${className}`}
      onMouseDown={() => setIsDragging(true)}
    >
      <div className="relative aspect-[3/4]">
        <img 
          src={afterImage} 
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
        
        <div 
          className="absolute inset-x-0 top-0 overflow-hidden"
          style={{ height: `${sliderPosition}%` }}
        >
          <img 
            src={beforeImage} 
            alt={beforeLabel}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ 
              height: `${100 / (sliderPosition / 100)}%`,
              maxHeight: 'none'
            }}
            draggable={false}
          />
        </div>
        
        <div 
          className="absolute left-0 right-0 h-1 bg-white shadow-lg z-10"
          style={{ top: `${sliderPosition}%`, transform: 'translateY(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center">
            <div className="flex flex-col items-center gap-0.5">
              <svg className="w-3 h-3 text-gray-600 -rotate-90" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
              <svg className="w-3 h-3 text-gray-600 rotate-90" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </div>
          </div>
        </div>
        
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-white text-sm font-medium">
          {beforeLabel}
        </div>
        <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-black text-sm font-medium">
          {afterLabel}
        </div>
      </div>
    </div>
  );
};

// Showcase Section with multiple Before/After examples
const BeforeAfterShowcase = ({ items, title = "Transformations", subtitle }) => (
  <section className="relative py-24 lg:py-32">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Results)</span>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h2>
        {subtitle && <p className="text-white/50 max-w-xl mx-auto">{subtitle}</p>}
      </motion.div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <BeforeAfterSlider
              beforeImage={item.before}
              afterImage={item.after}
              beforeLabel={item.beforeLabel || 'Before'}
              afterLabel={item.afterLabel || 'After'}
            />
            {item.title && (
              <div className="mt-4">
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                {item.description && <p className="text-white/50 text-sm mt-1">{item.description}</p>}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export { BeforeAfterSlider, BeforeAfterVertical, BeforeAfterShowcase };
export default BeforeAfterSlider;
