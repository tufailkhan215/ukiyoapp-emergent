import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';
import { brandActivationsData } from '../../data/caseStudiesData';

// Marble Canvas Background
const MarbleCanvas = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight * 2;
    };
    resize();
    window.addEventListener('resize', resize);
    
    const animate = () => {
      time++;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.3 + Math.sin(time * 0.0002 + i * 2) * 0.2);
        const y = canvas.height * (0.2 + i * 0.25 + Math.cos(time * 0.0003 + i) * 0.05);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, canvas.width * 0.35);
        gradient.addColorStop(0, 'rgba(255,255,255,0.025)');
        gradient.addColorStop(0.5, 'rgba(150,150,150,0.01)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, canvas.width * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" />;
};

// Editorial Text Reveal Animation
const RevealText = ({ children, className = '', delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div
        initial={{ y: "100%" }}
        animate={isInView ? { y: 0 } : { y: "100%" }}
        transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Staggered Fade In
const FadeInStagger = ({ children, index = 0, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Gallery Item Card
const GalleryCard = ({ item, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <FadeInStagger index={index}>
      <motion.div
        className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
        whileHover={{ scale: 0.98 }}
        transition={{ duration: 0.3 }}
      >
        <motion.img
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.7 }}
          src={item.image}
          alt={item.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
          <span className="text-xs text-white/70">{item.category}</span>
        </div>
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0.8 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
            <p className="text-white/50 text-sm line-clamp-2">{item.description}</p>
          </motion.div>
          
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="mt-4"
          >
            <span className="inline-flex items-center gap-2 text-white/70 text-sm">
              <span>View Details</span>
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </FadeInStagger>
  );
};

// Lightbox Modal
const Lightbox = ({ item, allItems, currentIndex, onClose, onNavigate }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate(-1);
      if (e.key === 'ArrowRight') onNavigate(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNavigate]);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-50"
      >
        <X className="w-6 h-6" />
      </button>
      
      {/* Navigation */}
      <button
        onClick={(e) => { e.stopPropagation(); onNavigate(-1); }}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      
      <button
        onClick={(e) => { e.stopPropagation(); onNavigate(1); }}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      
      {/* Content */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-5xl w-full mx-6 flex flex-col md:flex-row gap-8 items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden">
          <img 
            src={item.image} 
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs text-white/70 mb-4">
            {item.category}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{item.name}</h2>
          <p className="text-white/60 text-lg mb-6">{item.description}</p>
          <div className="text-white/40 text-sm">
            {currentIndex + 1} of {allItems.length}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const GalleryPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [currentSection, setCurrentSection] = useState('all');
  
  // Combine all gallery items
  const allItems = [
    ...brandActivationsData.brandShowcase,
    ...brandActivationsData.travelExperience
  ];
  
  const getFilteredItems = () => {
    if (currentSection === 'all') return allItems;
    if (currentSection === 'brands') return brandActivationsData.brandShowcase;
    if (currentSection === 'travel') return brandActivationsData.travelExperience;
    return allItems;
  };
  
  const filteredItems = getFilteredItems();
  
  const handleNavigate = (direction) => {
    if (!selectedItem) return;
    const currentIndex = filteredItems.findIndex(i => i.name === selectedItem.name);
    const nextIndex = (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
  };

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="gallery-page">
        <MarbleCanvas />
        
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-[70vh] flex items-end overflow-hidden">
          <motion.div 
            style={{ opacity: heroOpacity }} 
            className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 pt-32 w-full"
          >
            <div className="text-center">
              <RevealText className="mb-6">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">
                  (Brand Gallery)
                </span>
              </RevealText>
              
              <RevealText delay={0.1}>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-4">
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/40">
                    BRAND
                  </span>
                </h1>
              </RevealText>
              
              <RevealText delay={0.2}>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/60 via-white/40 to-white/20">
                    ACTIVATIONS
                  </span>
                </h1>
              </RevealText>
              
              <FadeInStagger className="max-w-2xl mx-auto">
                <p className="text-lg md:text-xl text-white/50">
                  A curated collection of brand partnerships, collaborations, and activations 
                  we&apos;ve had the privilege to work on. Each project tells a unique story.
                </p>
              </FadeInStagger>
            </div>
          </motion.div>
        </section>

        {/* FILTERS */}
        <section className="relative py-8 border-y border-white/5">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-center justify-center gap-4">
              {[
                { id: 'all', label: 'All Activations' },
                { id: 'brands', label: 'Brand Showcase' },
                { id: 'travel', label: 'Travel & Experience' }
              ].map((filter) => (
                <motion.button
                  key={filter.id}
                  onClick={() => setCurrentSection(filter.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    currentSection === filter.id 
                      ? 'bg-white text-black' 
                      : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {filter.label}
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY GRID */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div 
              layout
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, index) => (
                  <GalleryCard
                    key={item.name}
                    item={item}
                    index={index}
                    onClick={() => setSelectedItem(item)}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <RevealText>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Want to Be{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                  Featured?
                </span>
              </h2>
            </RevealText>
            
            <FadeInStagger className="mb-8">
              <p className="text-white/50 text-lg">
                We&apos;re always looking for exciting brands and projects to collaborate with. 
                Let&apos;s create something remarkable together.
              </p>
            </FadeInStagger>
            
            <FadeInStagger index={1}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                <span>Start a Collaboration</span>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </FadeInStagger>
          </div>
        </section>

        {/* LIGHTBOX */}
        <AnimatePresence>
          {selectedItem && (
            <Lightbox
              item={selectedItem}
              allItems={filteredItems}
              currentIndex={filteredItems.findIndex(i => i.name === selectedItem.name)}
              onClose={() => setSelectedItem(null)}
              onNavigate={handleNavigate}
            />
          )}
        </AnimatePresence>
      </main>
    </PageTransition>
  );
};

export default GalleryPage;
