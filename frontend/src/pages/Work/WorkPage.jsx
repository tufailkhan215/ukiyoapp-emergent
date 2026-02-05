import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Filter, X, ChevronLeft, ChevronRight, Heart, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';
import TrustedBySection from '../Home/TrustedBySection';
import WorkInfographics from './WorkInfographics';
import DynamicCTA from '../../components/common/DynamicCTA';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';

// ================== BRAND LIGHTBOX MODAL ==================
const BrandLightbox = ({ brand, onClose, currentIndex, setCurrentIndex }) => {
  const images = brand.images && brand.images.length > 0 ? brand.images : [brand.image];
  
  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = 'auto';
    };
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex"
      onClick={onClose}
    >
      {/* Close Button */}
      <motion.button
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
      >
        <X className="w-6 h-6 text-white" />
      </motion.button>
      
      {/* Navigation Arrows */}
      {images.length > 1 && (
        <>
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
          >
            <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white" />
          </motion.button>
          
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
          >
            <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
          </motion.button>
        </>
      )}
      
      {/* Main Content */}
      <div className="flex flex-col lg:flex-row w-full h-full items-center justify-center p-4 lg:p-12 gap-8" onClick={(e) => e.stopPropagation()}>
        {/* Image */}
        <div className="flex-1 flex items-center justify-center max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              alt={brand.name}
              initial={{ opacity: 0, scale: 0.9, x: 100 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, x: -100 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
              className="max-w-full max-h-[70vh] lg:max-h-[80vh] object-contain rounded-2xl"
            />
          </AnimatePresence>
        </div>
        
        {/* Info Panel */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:w-80 flex-shrink-0"
        >
          <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs text-white/70 uppercase tracking-wider mb-4">
            {brand.category}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{brand.name}</h2>
          <p className="text-white/50 leading-relaxed mb-6">{brand.description}</p>
          
          {/* Image Counter */}
          {images.length > 1 && (
            <div className="flex items-center gap-2 mb-6">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-white w-8' : 'bg-white/30 w-4 hover:bg-white/50'}`}
                />
              ))}
            </div>
          )}
          
          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 transition-colors">
              <Heart className="w-4 h-4" />
              <span>Save</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-white/70 hover:bg-white/20 transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Marble Canvas Background
const MarbleCanvas = () => {
  const canvasRef = useRef(null);
  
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
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 350);
      mg.addColorStop(0, 'rgba(255,255,255,0.04)');
      mg.addColorStop(0.5, 'rgba(200,200,200,0.02)');
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Marble blob 1
      const x1 = canvas.width * (0.3 + Math.sin(time * 0.0003) * 0.1);
      const y1 = canvas.height * (0.4 + Math.cos(time * 0.0004) * 0.1);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, canvas.width * 0.4);
      g1.addColorStop(0, 'rgba(255,255,255,0.05)');
      g1.addColorStop(0.4, 'rgba(150,150,150,0.02)');
      g1.addColorStop(1, 'transparent');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(x1, y1, canvas.width * 0.4, 0, Math.PI * 2);
      ctx.fill();
      
      // Marble blob 2
      const x2 = canvas.width * (0.7 + Math.sin(time * 0.00025 + 2) * 0.1);
      const y2 = canvas.height * (0.6 + Math.cos(time * 0.0003 + 2) * 0.1);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, canvas.width * 0.35);
      g2.addColorStop(0, 'rgba(255,255,255,0.04)');
      g2.addColorStop(0.5, 'rgba(150,150,150,0.015)');
      g2.addColorStop(1, 'transparent');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x2, y2, canvas.width * 0.35, 0, Math.PI * 2);
      ctx.fill();
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

// Project Card
const ProjectCard = ({ project, index, size = 'normal' }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const sizeClasses = {
    large: 'md:col-span-2 aspect-[16/9]',
    normal: 'aspect-[4/3]',
    tall: 'aspect-[3/4] md:row-span-2'
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      layout
      className={`group relative ${sizeClasses[size]} overflow-hidden glass-card`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.img
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.7 }}
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
      
      <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
        <span className="text-xs text-white uppercase tracking-wider">{project.category}</span>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }} transition={{ duration: 0.3 }} className="mb-2">
          <span className="text-sm text-white/60">{project.client}</span>
        </motion.div>
        
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">{project.title}</h3>
        
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0.6 }} transition={{ duration: 0.3, delay: 0.1 }} className="text-white/50 text-sm mb-4 line-clamp-2">
          {project.description}
        </motion.p>
        
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }} transition={{ duration: 0.3, delay: 0.15 }} className="flex flex-wrap gap-2 mb-4">
          {project.results.slice(0, 3).map((result, i) => (
            <span key={i} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 border border-white/10">{result}</span>
          ))}
        </motion.div>
        
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }} transition={{ duration: 0.3, delay: 0.2 }}>
          <Link to={`/work/${project.slug}`} className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors">
            <span className="text-sm uppercase tracking-wider">View Case Study</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Gallery Item
const BrandingItem = ({ item, index }) => (
  <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.05 }} className="group relative aspect-square overflow-hidden glass-card">
    <img src={item.image} alt={item.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
      <span className="text-white text-sm font-medium">{item.title}</span>
    </div>
  </motion.div>
);

// Stat Item
const StatItem = ({ stat, index }) => (
  <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center">
    <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2">{stat.value}</div>
    <p className="text-white/40 text-sm uppercase tracking-wider">{stat.label}</p>
  </motion.div>
);

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [projectFilter, setProjectFilter] = useState('All');
  const [caseStudies, setCaseStudies] = useState([]);
  const [brandActivations, setBrandActivations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  // Fetch case studies and brand activations from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch case studies
        const csData = await caseStudiesAPI.getPublicCaseStudies();
        if (csData && csData.length > 0) {
          const transformed = csData.map((cs, index) => ({
            slug: cs.slug,
            client: cs.client,
            category: cs.category || 'Case Studies',
            title: cs.title,
            description: cs.overview?.challenge || cs.subtitle || '',
            image: cs.hero_image || cs.thumbnail_image || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
            results: cs.stats?.slice(0, 3).map(s => `${s.value} ${s.label}`) || [],
            size: index === 0 ? 'large' : (index % 5 === 2 ? 'tall' : 'normal')
          }));
          setCaseStudies(transformed);
        } else {
          setCaseStudies(fallbackCaseStudies);
        }
        
        // Fetch brand activations
        const baData = await caseStudiesAPI.getBrandActivations();
        if (baData && (baData.brandShowcase?.length > 0 || baData.travelExperience?.length > 0)) {
          const allActivations = [
            ...(baData.brandShowcase || []),
            ...(baData.travelExperience || [])
          ];
          setBrandActivations(allActivations);
        } else {
          setBrandActivations(fallbackBrandActivations);
        }
      } catch (err) {
        console.log('Backend unavailable, using fallback data');
        setCaseStudies(fallbackCaseStudies);
        setBrandActivations(fallbackBrandActivations);
      }
      setLoading(false);
    };
    
    fetchData();
  }, []);
  
  const categories = ['All', 'Branding', 'E-commerce', 'Hospitality', 'AI & Automation', 'Web Development', 'Content Production', 'Case Studies'];
  
  // Project filter categories for brand activations
  const projectCategories = ['All', 'Brand Partnership', 'Adventure Travel', 'Energy & Lifestyle', 'Fashion & Lifestyle', 'E-commerce', 'Technology', 'Streetwear', 'Travel & Experience', 'Media & Culture', 'Culinary', 'Hospitality', 'Entertainment'];
  
  // Fallback brand activations
  const fallbackBrandActivations = [
    { name: 'POLAROID', category: 'Brand Partnership', image: 'https://ukiyoprod.com/cdn/shop/files/DSCF7109_3532ce56-01d4-42c1-ba19-6401dd0bff36.jpg?v=1742368474&width=800', description: 'Nostalgic brand activation campaign bridging classic aesthetics with contemporary audiences.' },
    { name: 'WANDRD', category: 'Adventure Travel', image: 'https://ukiyoprod.com/cdn/shop/files/25930044-A454-4EE9-BF1C-43FA0D5EA00E.jpg?v=1742390575&width=800', description: 'Multi-platform content strategy capturing the spirit of adventure travel.' },
    { name: 'MONSTER', category: 'Energy & Lifestyle', image: 'https://ukiyoprod.com/cdn/shop/files/IMG_3161.jpg?v=1742391102&width=800', description: 'High-energy brand content and experiential marketing campaigns.' },
    { name: 'POPPY.CALIFORNIA', category: 'Fashion & Lifestyle', image: 'https://ukiyoprod.com/cdn/shop/files/881aa52d7f9f162bb4287643d39aa4e9-xxlarge.jpg?v=1742393594&width=800', description: 'California-inspired brand storytelling and visual identity development.' },
    { name: 'FURTRADERS', category: 'E-commerce', image: 'https://ukiyoprod.com/cdn/shop/files/7ee553585c4b70132ae17d870bb3c04d-xxlarge.jpg?v=1742393765&width=800', description: 'Complete brand refresh with content strategy and e-commerce optimization.' },
    { name: 'SUPRAMOOD', category: 'Lifestyle & Wellness', image: 'https://ukiyoprod.com/cdn/shop/files/5fec0ac657f0b96ee14ef5886cb9b06e-xxlarge.jpg?v=1742393985&width=800', description: 'Comprehensive brand strategy with podcast series and affiliate program.' },
    { name: 'DJI', category: 'Technology', image: 'https://ukiyoprod.com/cdn/shop/files/elmurorosa_drone_shot_of_tropical_island_--ar_916_--style_raw_a4bea9bc-922d-4f57-b454-57f5fe4564c6.png?v=1742395237&width=800', description: 'Aerial photography and drone content creation partnership.' },
    { name: 'CLSC', category: 'Streetwear', image: 'https://ukiyoprod.com/cdn/shop/files/DSC_29323129.jpg?v=1742396120&width=800', description: 'Urban streetwear brand activation and cultural marketing.' },
    { name: 'MAVERICK HELICOPTERS', category: 'Travel & Experience', image: 'https://ukiyoprod.com/cdn/shop/files/IMG_6776.jpg?v=1742395931&width=800', description: 'Luxury travel experience content and brand storytelling.' },
    { name: 'HIGHSNOBIETY', category: 'Media & Culture', image: 'https://ukiyoprod.com/cdn/shop/files/IMG_9657_1.jpg?v=1742396474&width=800', description: 'Editorial content partnership and cultural brand activation.' },
    { name: 'JI RESTAURANT | BALI INDONESIA', category: 'Culinary', image: 'https://ukiyoprod.com/cdn/shop/files/29.jpg?v=1742391620&width=800', description: 'Balinese fine dining experience captured through visual storytelling.' },
    { name: 'SATORI | MAUI', category: 'Hospitality', image: 'https://ukiyoprod.com/cdn/shop/files/DSCF9519_1.jpg?v=1742391260&width=800', description: 'Hawaiian wellness retreat brand development and content creation.' }
  ];
  
  // Fallback case studies if backend unavailable
  const fallbackCaseStudies = [
    { slug: 'resiklo', client: 'Resiklo', category: 'E-commerce', title: 'E-commerce Website Redesign & UI/UX Improvements', description: 'Complete platform migration with automation integration that increased conversion by 340%.', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80', results: ['340% Conversion Increase', '85% Time Saved', '4x Email Engagement'], size: 'large' },
    { slug: 'fur-traders', client: 'Fur Traders', category: 'E-commerce', title: 'E-commerce Website Design & SEO Optimization', description: 'Complete brand refresh with content strategy and e-commerce optimization.', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80', results: ['500% Traffic Increase', '280% Revenue Growth', '45% Engagement Rate'], size: 'normal' },
    { slug: 'the-place-on-south-pine', client: 'The Place on South Pine', category: 'Hospitality', title: 'Website Design & Content Strategy', description: 'Digital footprint refresh with visual storytelling and automated marketing.', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', results: ['3x Reservations', '200% Social Growth', '4.9 Rating'], size: 'tall' },
    { slug: 'dynamic-autoworks', client: 'Dynamic Autoworks', category: 'E-commerce', title: 'Premier Automotive Parts E-commerce Platform', description: 'Large-scale catalog with nationwide shipping supporting 1.5M+ products.', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80', results: ['1.5M+ Products', '<2s Search Time', '50 States'], size: 'normal' },
    { slug: 'supramood', client: 'Supramood', category: 'Branding', title: 'SEO Optimization & Digital Content Creation', description: 'Comprehensive brand strategy with podcast series and affiliate program.', image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80', results: ['10K+ Podcast Downloads', '350% Email Growth', '$200K+ Affiliate Revenue'], size: 'large' }
  ];
  
  const stats = [
    { value: '150+', label: 'Projects Delivered' },
    { value: '$50M+', label: 'Revenue Generated' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '40+', label: 'Brand Partners' }
  ];
  
  // Filter brand activations
  const filteredBrandActivations = projectFilter === 'All' 
    ? brandActivations 
    : brandActivations.filter(p => p.category.toLowerCase().includes(projectFilter.toLowerCase()));
  
  const filteredProjects = activeFilter === 'All' ? caseStudies : caseStudies.filter(p => p.category === activeFilter);

  if (loading) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </main>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="work-page">
        <MarbleCanvas />
        
        {/* Brand Lightbox Modal */}
        <AnimatePresence>
          {selectedBrand && (
            <BrandLightbox 
              brand={selectedBrand} 
              onClose={() => setSelectedBrand(null)}
              currentIndex={currentImageIndex}
              setCurrentIndex={setCurrentImageIndex}
            />
          )}
        </AnimatePresence>
        
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
          <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Our Work)</span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/40">ACTIVATIONS &</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white/60 via-white/40 to-white/20">CASE STUDIES</span>
              </h1>
              <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12">
                Discover our diverse projects and activations tailored to meet your needs. We're committed to delivering innovative solutions that drive success.
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                {stats.map((stat, index) => <StatItem key={stat.label} stat={stat} index={index} />)}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* FEATURED PROJECTS - Brand Activations */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Work)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Projects</span></h2>
              </div>
              
              <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
                <Filter className="w-4 h-4 text-white/40 flex-shrink-0" />
                {['All', 'Brand Partnership', 'Adventure Travel', 'Energy & Lifestyle', 'Fashion & Lifestyle', 'Culinary', 'Hospitality'].map((category) => (
                  <motion.button 
                    key={category} 
                    onClick={() => setProjectFilter(category)} 
                    whileHover={{ scale: 1.02 }} 
                    whileTap={{ scale: 0.98 }} 
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${projectFilter === category ? 'bg-white text-black' : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'}`}
                  >
                    {category}
                  </motion.button>
                ))}
                {projectFilter !== 'All' && (
                  <button onClick={() => setProjectFilter('All')} className="p-2 rounded-full bg-white/5 text-white/60 hover:bg-white/10 transition-colors border border-white/10">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
            
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredBrandActivations.map((project, index) => (
                  <motion.div
                    key={project.name}
                    layout
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors cursor-pointer"
                    onClick={() => { setSelectedBrand(project); setCurrentImageIndex(0); }}
                  >
                    <motion.img 
                      src={project.image} 
                      alt={project.name} 
                      className="absolute inset-0 w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80 border border-white/10">
                        {project.category}
                      </span>
                    </div>
                    
                    {/* Image Count Badge */}
                    {project.images && project.images.length > 1 && (
                      <div className="absolute top-4 right-4">
                        <span className="px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full text-xs text-white/80">
                          1/{project.images.length}
                        </span>
                      </div>
                    )}
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <h3 className="text-xl font-bold text-white mb-2 leading-tight">{project.name}</h3>
                      <motion.p 
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-white/50 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      >
                        {project.description}
                      </motion.p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            
            {filteredBrandActivations.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <p className="text-white/50 text-lg">No projects found in this category.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* CASE STUDIES */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Case Studies)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Projects</span></h2>
              </div>
              
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                <Filter className="w-4 h-4 text-white/40 flex-shrink-0" />
                {categories.map((category) => (
                  <motion.button key={category} onClick={() => setActiveFilter(category)} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${activeFilter === category ? 'bg-white text-black' : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'}`}>
                    {category}
                  </motion.button>
                ))}
                {activeFilter !== 'All' && (
                  <button onClick={() => setActiveFilter('All')} className="p-2 rounded-full bg-white/5 text-white/60 hover:bg-white/10 transition-colors border border-white/10">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
            
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} size={project.size} />)}
              </AnimatePresence>
            </motion.div>
            
            {filteredProjects.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <p className="text-white/50 text-lg">No projects found in this category.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* INFOGRAPHICS */}
        <WorkInfographics />

        {/* TRUSTED BY */}
        <TrustedBySection />

        {/* CTA */}
        <DynamicCTA 
          variant="work" 
          title="Let's build something extraordinary"
          subtitle="Ready to join our roster of successful brands?"
        />
      </main>
    </PageTransition>
  );
};

export default WorkPage;
