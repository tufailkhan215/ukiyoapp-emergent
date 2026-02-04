import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Filter, X, Check, ShoppingCart, Workflow, GraduationCap, Bot, Layout } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { 
  shopCategories, 
  automationTemplates, 
  courses, 
  aiAgents, 
  shopifySections 
} from '../../data/membershipData';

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
      
      // Flowing marble blobs
      for (let i = 0; i < 2; i++) {
        const x = canvas.width * (0.3 + Math.sin(time * 0.0002 + i * 2) * 0.2);
        const y = canvas.height * (0.2 + i * 0.3 + Math.cos(time * 0.0003 + i) * 0.05);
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
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Product Card for Automation Templates, Courses, AI Agents
const ProductCard = ({ item, index, showPrice = true }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <FadeInStagger index={index}>
      <motion.div
        className="group relative h-full rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-testid={`product-card-${item.id}`}
      >
        {/* Image */}
        <div className="aspect-[4/3] relative overflow-hidden">
          <motion.img
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.6 }}
            src={item.image}
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          
          {/* Price Badge */}
          {showPrice && (
            <div className="absolute top-4 right-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
              <span className="text-sm font-bold text-white">
                {item.price === 0 ? 'Free' : `$${item.price}`}
              </span>
            </div>
          )}
          
          {/* Category Badge */}
          {item.level && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
              <span className="text-xs text-white/70">{item.level}</span>
            </div>
          )}
        </div>
        
        {/* Content */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-white/90 transition-colors">
            {item.name}
          </h3>
          <p className="text-white/50 text-sm mb-4 line-clamp-2">{item.description}</p>
          
          {/* Features/Outcomes */}
          {(item.features || item.outcomes || item.capabilities) && (
            <ul className="space-y-2 mb-4">
              {(item.features || item.outcomes || item.capabilities)?.slice(0, 3).map((feature, i) => (
                <li key={i} className="flex items-start gap-2 text-white/40 text-sm">
                  <Check className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="line-clamp-1">{feature}</span>
                </li>
              ))}
            </ul>
          )}
          
          {/* CTA */}
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors text-sm"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    </FadeInStagger>
  );
};

// Shopify Section Card (simpler design)
const ShopifySectionCard = ({ section, index }) => (
  <FadeInStagger index={index}>
    <div 
      className="group p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-300"
      data-testid={`section-card-${section.id}`}
    >
      <h4 className="text-white font-medium mb-2 text-sm">{section.name}</h4>
      <p className="text-white/40 text-xs mb-3 line-clamp-2">{section.pattern}</p>
      <div className="flex items-center justify-between">
        <span className="text-white/30 text-xs">{section.intent?.split(',')[0]}</span>
        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white/40 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  </FadeInStagger>
);

const ShopCategoryPage = () => {
  const { categorySlug } = useParams();
  const [activeSubFilter, setActiveSubFilter] = useState('All');
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  // Find current category
  const category = shopCategories.find(c => c.slug === categorySlug) || shopCategories[0];
  
  // Get items based on category
  const getItems = () => {
    switch (categorySlug) {
      case 'automation-templates':
        return { items: automationTemplates, type: 'product' };
      case 'courses':
        return { items: courses, type: 'product' };
      case 'ai-agents':
        return { items: aiAgents, type: 'product' };
      case 'shopify-sections':
        return { items: shopifySections, type: 'sections' };
      default:
        return { items: automationTemplates, type: 'product' };
    }
  };
  
  const { items, type } = getItems();
  
  // Get sub-filters for Shopify sections
  const getSubFilters = () => {
    if (type === 'sections') {
      return ['All', ...Object.keys(items).map(k => k.charAt(0).toUpperCase() + k.slice(1))];
    }
    return [];
  };
  
  const subFilters = getSubFilters();
  
  // Filter sections based on sub-filter
  const getFilteredSections = () => {
    if (type !== 'sections') return [];
    if (activeSubFilter === 'All') {
      return Object.entries(items).flatMap(([category, sections]) => 
        sections.map(s => ({ ...s, category }))
      );
    }
    const categoryKey = activeSubFilter.toLowerCase();
    return (items[categoryKey] || []).map(s => ({ ...s, category: categoryKey }));
  };
  
  const iconMap = {
    'Workflow': Workflow,
    'GraduationCap': GraduationCap,
    'Bot': Bot,
    'Layout': Layout
  };
  const CategoryIcon = iconMap[category.icon] || Workflow;

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid={`shop-${categorySlug}-page`}>
        <MarbleCanvas />
        
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-[60vh] flex items-end overflow-hidden">
          <motion.div 
            style={{ opacity: heroOpacity }} 
            className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pb-16 pt-32 w-full"
          >
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <Link 
                to="/membership" 
                className="inline-flex items-center gap-2 text-white/40 hover:text-white/60 transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Membership</span>
              </Link>
            </motion.div>
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <RevealText className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <CategoryIcon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">
                    ({category.itemCount}+ Items)
                  </span>
                </RevealText>
                
                <RevealText delay={0.1}>
                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">
                    {category.name}
                  </h1>
                </RevealText>
                
                <FadeInStagger className="max-w-xl">
                  <p className="text-lg text-white/50">{category.description}</p>
                </FadeInStagger>
              </div>
              
              {/* Membership CTA */}
              <FadeInStagger index={2}>
                <Link
                  to="/membership"
                  className="inline-flex items-center gap-3 px-6 py-3 bg-white/10 border border-white/20 text-white rounded-full font-medium hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Get Membership Access</span>
                </Link>
              </FadeInStagger>
            </div>
          </motion.div>
        </section>

        {/* SUB-FILTERS (for Shopify Sections) */}
        {subFilters.length > 0 && (
          <section className="relative py-8 border-y border-white/5">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                <Filter className="w-4 h-4 text-white/40 flex-shrink-0" />
                {subFilters.map((filter) => (
                  <motion.button
                    key={filter}
                    onClick={() => setActiveSubFilter(filter)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      activeSubFilter === filter 
                        ? 'bg-white text-black' 
                        : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {filter}
                  </motion.button>
                ))}
                {activeSubFilter !== 'All' && (
                  <button 
                    onClick={() => setActiveSubFilter('All')} 
                    className="p-2 rounded-full bg-white/5 text-white/60 hover:bg-white/10 transition-colors border border-white/10"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* PRODUCTS GRID */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            {type === 'product' ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {items.map((item, index) => (
                    <ProductCard 
                      key={item.id} 
                      item={item} 
                      index={index}
                      showPrice={categorySlug !== 'courses' || item.price > 0}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                <AnimatePresence mode="popLayout">
                  {getFilteredSections().map((section, index) => (
                    <ShopifySectionCard key={section.id} section={section} index={index} />
                  ))}
                </AnimatePresence>
              </div>
            )}
            
            {/* Empty State */}
            {((type === 'product' && items.length === 0) || 
              (type === 'sections' && getFilteredSections().length === 0)) && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-white/50 text-lg">No items found in this category.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* MEMBERSHIP CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <RevealText>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Want Unlimited{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                  Access?
                </span>
              </h2>
            </RevealText>
            
            <FadeInStagger className="mb-8">
              <p className="text-white/50">
                Get all {category.itemCount}+ {category.name.toLowerCase()} plus our entire library 
                with a membership. Download anything, anytime.
              </p>
            </FadeInStagger>
            
            <FadeInStagger index={1}>
              <Link
                to="/membership"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                <span>View Membership Plans</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </FadeInStagger>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ShopCategoryPage;
