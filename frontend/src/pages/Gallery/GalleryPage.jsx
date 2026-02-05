import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Camera, Video, Palette, Target, Users, TrendingUp, Award, Sparkles, X, ChevronLeft, ChevronRight, Play, Eye, Heart, Share2 } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { brandActivationsData as mockBrandActivationsData } from '../../data/caseStudiesData';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';
import { AnimatedCounter } from '../../components/common/CinematicEffects';
import { useSectionContent } from '../../context/PageContentContext';

// ================== AURORA BACKGROUND ==================
const GalleryBackground = () => {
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
      time += 0.002;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Gradient orbs
      const orbs = [
        { x: 0.2, y: 0.3, color: 'rgba(245,158,11,0.08)' },
        { x: 0.8, y: 0.7, color: 'rgba(239,68,68,0.06)' },
        { x: 0.5, y: 0.5, color: 'rgba(139,92,246,0.05)' }
      ];
      
      orbs.forEach((orb, i) => {
        const x = canvas.width * (orb.x + Math.sin(time + i * 2) * 0.1);
        const y = canvas.height * (orb.y + Math.cos(time * 0.7 + i) * 0.1);
        
        const g = ctx.createRadialGradient(x, y, 0, x, y, canvas.width * 0.4);
        g.addColorStop(0, orb.color);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, canvas.width * 0.4, 0, Math.PI * 2);
        ctx.fill();
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

// ================== STAT BLOCK ==================
const StatBlock = ({ value, suffix = '', label, icon: Icon, color }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      className="text-center"
    >
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-4`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <div className="text-4xl font-black text-white mb-1">
        <AnimatedCounter end={value} suffix={suffix} duration={2} />
      </div>
      <div className="text-white/40 text-sm">{label}</div>
    </motion.div>
  );
};

// ================== SERVICE HIGHLIGHT ==================
const ServiceHighlight = ({ icon: Icon, title, description, stats, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group relative"
  >
    <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 blur-xl transition-all duration-500`} />
    <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/10 group-hover:border-white/20 transition-all duration-300 h-full">
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/50 text-sm leading-relaxed mb-6">{description}</p>
      {stats && (
        <div className="flex gap-6 pt-4 border-t border-white/10">
          {stats.map((stat, i) => (
            <div key={i}>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-white/40 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  </motion.div>
);

// ================== GALLERY ITEM ==================
const GalleryItem = ({ item, index, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(item)}
      className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
    >
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
      
      {/* Category badge */}
      <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
        <span className="text-xs text-white/70">{item.category}</span>
      </div>
      
      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ opacity: isHovered ? 1 : 0 }}
      >
        <motion.div
          animate={{ scale: isHovered ? 1 : 0.8 }}
          className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30"
        >
          <Eye className="w-6 h-6 text-white" />
        </motion.div>
      </motion.div>
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
        <p className="text-white/50 text-sm line-clamp-2">{item.description}</p>
      </div>
    </motion.div>
  );
};

// ================== LIGHTBOX ==================
const Lightbox = ({ item, onClose, onNext, onPrev }) => {
  if (!item) return null;
  
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>
        
        {/* Navigation */}
        <button
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors z-10"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        {/* Content */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="max-w-5xl w-full mx-6"
        >
          <div className="relative rounded-2xl overflow-hidden">
            <img src={item.image} alt={item.name} className="w-full h-auto max-h-[70vh] object-contain" />
          </div>
          <div className="mt-6 text-center">
            <span className="text-amber-400 text-sm uppercase tracking-wider">{item.category}</span>
            <h3 className="text-2xl font-bold text-white mt-2">{item.name}</h3>
            <p className="text-white/50 mt-2 max-w-2xl mx-auto">{item.description}</p>
            <div className="flex justify-center gap-4 mt-6">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
                <Heart className="w-4 h-4" /> Save
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ================== MAIN COMPONENT ==================
const GalleryPage = () => {
  const [brandActivationsData, setBrandActivationsData] = useState(mockBrandActivationsData);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchBrandActivations = async () => {
      try {
        const backendData = await caseStudiesAPI.getBrandActivations();
        if (backendData && (backendData.brandShowcase?.length > 0 || backendData.travelExperience?.length > 0)) {
          setBrandActivationsData(caseStudiesAPI.transformBrandActivations(backendData));
        }
      } catch (err) {
        console.log('Backend unavailable, using mock data');
      }
      setLoading(false);
    };
    
    fetchBrandActivations();
  }, []);
  
  const allItems = [
    ...(brandActivationsData.brandShowcase || []),
    ...(brandActivationsData.travelExperience || [])
  ];
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [filter, setFilter] = useState('all');
  
  const filteredItems = filter === 'all' ? allItems : allItems.filter(item => item.category.toLowerCase().includes(filter));
  
  const categories = ['all', ...new Set(allItems.map(item => item.category.toLowerCase()))];
  
  const handleNext = () => {
    const currentIndex = allItems.findIndex(item => item.name === selectedItem.name);
    setSelectedItem(allItems[(currentIndex + 1) % allItems.length]);
  };
  
  const handlePrev = () => {
    const currentIndex = allItems.findIndex(item => item.name === selectedItem.name);
    setSelectedItem(allItems[(currentIndex - 1 + allItems.length) % allItems.length]);
  };
  
  const services = [
    {
      icon: Camera,
      title: 'Brand Photography',
      description: 'Capturing the essence of your brand through stunning visual storytelling that resonates with your audience.',
      stats: [{ value: '500+', label: 'Shoots' }, { value: '50+', label: 'Brands' }],
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: Video,
      title: 'Video Production',
      description: 'From concept to delivery, we create cinematic content that elevates your brand and drives engagement.',
      stats: [{ value: '200+', label: 'Videos' }, { value: '10M+', label: 'Views' }],
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Palette,
      title: 'Creative Direction',
      description: 'Strategic creative vision that aligns every visual element with your brand story and business goals.',
      stats: [{ value: '100+', label: 'Campaigns' }, { value: '30%', label: 'Avg ROI Lift' }],
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Target,
      title: 'Event Coverage',
      description: 'Immersive event documentation that captures the energy, emotion, and impact of your activations.',
      stats: [{ value: '75+', label: 'Events' }, { value: '25+', label: 'Countries' }],
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="gallery-page">
        <GalleryBackground />
        
        {/* HERO */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 mb-6"
              >
                <Camera className="w-4 h-4 text-amber-400" />
                <span className="text-sm text-amber-300">Brand Gallery</span>
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="block">BRAND</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">ACTIVATIONS</span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto">
                {brandActivationsData.heroDescription || 'A curated collection of brand partnerships and collaborations we have had the privilege to bring to life.'}
              </p>
            </motion.div>
          </div>
        </section>

        {/* IMPACT STATS */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <StatBlock value={150} suffix="+" label="Projects Completed" icon={Award} color="from-amber-500 to-orange-500" />
              <StatBlock value={50} suffix="+" label="Brand Partners" icon={Users} color="from-purple-500 to-pink-500" />
              <StatBlock value={25} suffix="+" label="Countries Reached" icon={Target} color="from-blue-500 to-cyan-500" />
              <StatBlock value={340} suffix="%" label="Avg Engagement Lift" icon={TrendingUp} color="from-emerald-500 to-teal-500" />
            </div>
          </div>
        </section>

        {/* WHY BRANDS CHOOSE US */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-amber-400 tracking-[0.3em] uppercase block mb-4">(What We Do)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Brands <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Choose Us</span></h2>
              <p className="text-white/50 max-w-2xl mx-auto">We transform brand visions into visual experiences that captivate, engage, and convert.</p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <ServiceHighlight key={service.title} {...service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED BRANDS */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Trusted By)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Brands We've Elevated</h2>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-8 items-center"
            >
              {['Polaroid', 'SXSW', 'Coachella', 'Wandrd', 'Adidas', 'Red Bull'].map((brand, i) => (
                <motion.div
                  key={brand}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="px-8 py-4 rounded-xl bg-white/[0.02] border border-white/10"
                >
                  <span className="text-xl font-bold text-white/40">{brand}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* GALLERY GRID */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-12"
            >
              <div>
                <span className="text-[10px] font-medium text-amber-400 tracking-[0.3em] uppercase block mb-2">(Our Work)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Projects</h2>
              </div>
              
              {/* Filter tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.slice(0, 5).map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      filter === cat 
                        ? 'bg-amber-500 text-black' 
                        : 'bg-white/5 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredItems.slice(0, 12).map((item, index) => (
                <GalleryItem key={item.name} item={item} index={index} onClick={setSelectedItem} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center p-12 rounded-3xl bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20"
            >
              <Sparkles className="w-12 h-12 text-amber-400 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Want to Be Featured?
              </h2>
              
              <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto">
                We're always looking for exciting brands and projects to collaborate with. Let's create something extraordinary together.
              </p>
              
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-black rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                <span>Start a Collaboration</span>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
        
        {/* Lightbox */}
        {selectedItem && (
          <Lightbox
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        )}
      </main>
    </PageTransition>
  );
};

export default GalleryPage;
