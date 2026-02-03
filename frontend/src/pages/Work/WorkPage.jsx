import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Filter, X, Play, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

// Trippy particle canvas
const ParticleCanvas = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    // Create particles
    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.1
      });
    }
    
    const animate = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity})`;
        ctx.fill();
      });
      
      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.03 * (1 - dist / 100)})`;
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
    };
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

// Project card with hover reveal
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
      className={`group relative ${sizeClasses[size]} overflow-hidden bg-white/[0.02] border border-white/[0.05]`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image */}
      <motion.img
        animate={{ scale: isHovered ? 1.05 : 1 }}
        transition={{ duration: 0.7 }}
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
      />
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
      
      {/* Category tag */}
      <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full">
        <span className="text-xs text-white uppercase tracking-wider">{project.category}</span>
      </div>
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="mb-2"
        >
          <span className="text-sm text-white/60">{project.client}</span>
        </motion.div>
        
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 leading-tight">{project.title}</h3>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0.6 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="text-white/50 text-sm mb-4 line-clamp-2"
        >
          {project.description}
        </motion.p>
        
        {/* Results */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-4"
        >
          {project.results.slice(0, 3).map((result, i) => (
            <span key={i} className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/80">
              {result}
            </span>
          ))}
        </motion.div>
        
        {/* CTA */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <span className="text-sm uppercase tracking-wider">View Case Study</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Gallery item for branding section
const BrandingItem = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.05 }}
    className="group relative aspect-square overflow-hidden bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all"
  >
    <img
      src={item.image}
      alt={item.title}
      className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
      <span className="text-white text-sm font-medium">{item.title}</span>
    </div>
  </motion.div>
);

// Stats showcase
const StatItem = ({ stat, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="text-center"
  >
    <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2">{stat.value}</div>
    <p className="text-white/40 text-sm uppercase tracking-wider">{stat.label}</p>
  </motion.div>
);

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  
  const categories = ['All', 'Branding', 'AI & Automation', 'Web Development', 'Content Production', 'Case Studies'];
  
  const caseStudies = [
    {
      slug: 'techventure-ai-transformation',
      client: 'TechVenture AI',
      category: 'AI & Automation',
      title: 'Revolutionizing Customer Experience with AI',
      description: 'Complete brand transformation and AI automation implementation that increased customer engagement by 340%.',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
      results: ['340% engagement', '$2.4M revenue', '85% automation'],
      size: 'large'
    },
    {
      slug: 'luxe-lifestyle-brand',
      client: 'Luxe Lifestyle',
      category: 'Branding',
      title: 'Building a Premium Brand Identity',
      description: 'End-to-end branding and content strategy that positioned a startup as a market leader.',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80',
      results: ['500K+ followers', 'Featured in Vogue', '12x ROI'],
      size: 'normal'
    },
    {
      slug: 'greentech-digital-innovation',
      client: 'GreenTech Solutions',
      category: 'Case Studies',
      title: 'Sustainable Growth Through Digital',
      description: 'Comprehensive digital transformation combining automation, content, and lead generation.',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80',
      results: ['200% leads', 'Carbon neutral', 'Award-winning'],
      size: 'tall'
    },
    {
      slug: 'urban-eats-expansion',
      client: 'Urban Eats',
      category: 'Branding',
      title: 'From Local to National Recognition',
      description: 'Strategic branding and social media management that expanded a local restaurant chain nationwide.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      results: ['50 locations', '1M+ followers', 'Press coverage'],
      size: 'normal'
    },
    {
      slug: 'fintech-pro-website',
      client: 'Fintech Pro',
      category: 'Web Development',
      title: 'High-Converting Financial Platform',
      description: 'Custom web application with AI-driven analytics that tripled lead conversion rates.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      results: ['3x conversion', '<1.5s load', '99.9% uptime'],
      size: 'large'
    },
    {
      slug: 'wandrd-content-campaign',
      client: 'Wandrd',
      category: 'Content Production',
      title: 'Adventure Content at Scale',
      description: 'Multi-platform content strategy that captured the spirit of adventure travel.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
      results: ['2M+ views', '45% engagement', 'Global reach'],
      size: 'normal'
    },
    {
      slug: 'polaroid-brand-activation',
      client: 'Polaroid',
      category: 'Branding',
      title: 'Nostalgia Meets Modern',
      description: 'Brand activation campaign that bridged classic Polaroid aesthetics with contemporary audiences.',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80',
      results: ['Viral campaign', 'Gen-Z reach', 'Brand refresh'],
      size: 'normal'
    },
    {
      slug: 'adidas-collaboration',
      client: 'Adidas',
      category: 'Case Studies',
      title: 'Streetwear Meets Performance',
      description: 'Collaborative campaign merging streetwear culture with athletic performance branding.',
      image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80',
      results: ['Limited edition', 'Sold out', 'Cultural impact'],
      size: 'normal'
    }
  ];
  
  const brandingGallery = [
    { image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&q=80', title: 'Brand Identity' },
    { image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80', title: 'Logo Design' },
    { image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&q=80', title: 'Packaging' },
    { image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80', title: 'Print Materials' },
    { image: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?w=400&q=80', title: 'Social Media' },
    { image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&q=80', title: 'Brand Strategy' },
    { image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&q=80', title: 'Creative Direction' },
    { image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&q=80', title: 'Digital Assets' }
  ];
  
  const stats = [
    { value: '150+', label: 'Projects Delivered' },
    { value: '$50M+', label: 'Revenue Generated' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '40+', label: 'Brand Partners' }
  ];
  
  const filteredProjects = activeFilter === 'All'
    ? caseStudies
    : caseStudies.filter(p => p.category === activeFilter);

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid="work-page">
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
          <ParticleCanvas />
          
          <motion.div
            style={{ opacity: heroOpacity }}
            className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Our Work)</span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">
                  ACTIVATIONS &
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-200 via-gray-500 to-gray-800">
                  CASE STUDIES
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-12">
                Discover our diverse projects and activations tailored to meet your needs. We're committed to delivering innovative solutions that drive success.
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
                {stats.map((stat, index) => (
                  <StatItem key={stat.label} stat={stat} index={index} />
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* BRANDING SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Branding)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                  Brand <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Activations</span>
                </h2>
                <p className="text-white/40 leading-relaxed">
                  Branding is key to a standout identity and success. We activate your brand with powerful social media content, strategic partnerships, and engaging articles. With experience in the U.S. and Asia, we boost brand awareness, attract customers, and create new marketing opportunities.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex justify-end"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </motion.div>
            </div>
            
            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {brandingGallery.map((item, index) => (
                <BrandingItem key={item.title} item={item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CASE STUDIES SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12"
            >
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Case Studies)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Projects</span>
                </h2>
              </div>
              
              {/* Filter pills */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
                <Filter className="w-4 h-4 text-white/40 flex-shrink-0" />
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                      activeFilter === category
                        ? 'bg-white text-black'
                        : 'bg-white/[0.03] text-white/60 border border-white/10 hover:bg-white/[0.05]'
                    }`}
                  >
                    {category}
                  </motion.button>
                ))}
                {activeFilter !== 'All' && (
                  <button
                    onClick={() => setActiveFilter('All')}
                    className="p-2 rounded-full bg-white/[0.03] text-white/60 hover:bg-white/[0.05] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </motion.div>
            
            {/* Projects Grid */}
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    index={index}
                    size={project.size}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
            
            {filteredProjects.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-white/40 text-lg">No projects found in this category.</p>
              </motion.div>
            )}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          
          <div className="relative max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Let's Create Something Extraordinary
              </h2>
              <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
                Ready to transform your brand? Let's discuss how we can help you achieve results that matter.
              </p>
              <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg"
                >
                  <span className="flex items-center gap-3">
                    Start Your Project
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </motion.button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default WorkPage;
