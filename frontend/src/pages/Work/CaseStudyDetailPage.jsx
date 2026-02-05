import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X, CheckCircle } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';

// ================== ANIMATED TEXT REVEAL ==================
const TextReveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 100 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

// ================== PARALLAX IMAGE ==================
const ParallaxImage = ({ src, alt, className = '', speed = 0.5 }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img 
        src={src} 
        alt={alt} 
        style={{ y }}
        className="w-full h-[120%] object-cover"
      />
    </div>
  );
};

// ================== MAGNETIC BUTTON ==================
const MagneticButton = ({ children, className = '', ...props }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (clientX - left - width / 2) * 0.3;
    const y = (clientY - top - height / 2) * 0.3;
    setPosition({ x, y });
  };
  
  const reset = () => setPosition({ x: 0, y: 0 });
  
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// ================== IMAGE LIGHTBOX ==================
const Lightbox = ({ images, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  
  const next = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center"
      onClick={onClose}
    >
      <motion.button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <X className="w-6 h-6 text-white" />
      </motion.button>
      
      <motion.button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-6 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.1, x: -5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronLeft className="w-8 h-8 text-white" />
      </motion.button>
      
      <motion.button
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-6 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        whileHover={{ scale: 1.1, x: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <ChevronRight className="w-8 h-8 text-white" />
      </motion.button>
      
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Gallery ${currentIndex + 1}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="max-w-[85vw] max-h-[85vh] object-contain rounded-2xl"
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-white w-8' : 'bg-white/30 hover:bg-white/50'}`}
          />
        ))}
      </div>
    </motion.div>
  );
};

// ================== SERVICE CARD - ANIMATED ==================
const ServiceCard = ({ service, index }) => {
  const features = service.features || [];
  const isEven = index % 2 === 0;
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  
  return (
    <motion.div 
      ref={ref}
      style={{ opacity }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-20 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}
    >
      {/* Image with Parallax */}
      <motion.div 
        style={{ y: isEven ? y : undefined }}
        className={`relative overflow-hidden rounded-3xl ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <div className="aspect-[4/3] relative group cursor-pointer">
          <motion.img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div 
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>
      
      {/* Content */}
      <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <TextReveal delay={0.1}>
          <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 block">0{index + 1}</span>
        </TextReveal>
        <TextReveal delay={0.2}>
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">{service.title}</h3>
        </TextReveal>
        <TextReveal delay={0.3}>
          <p className="text-white/50 leading-relaxed mb-8 text-lg">{service.description}</p>
        </TextReveal>
        <ul className="space-y-4">
          {features.map((f, j) => (
            <TextReveal key={j} delay={0.4 + j * 0.1}>
              <li className="flex items-start gap-4">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-white/60" />
                </div>
                <span className="text-white/60">{f}</span>
              </li>
            </TextReveal>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

// ================== ANIMATED STAT ==================
const AnimatedStat = ({ stat, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="text-center group"
    >
      <motion.div 
        className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-3"
        whileHover={{ scale: 1.1 }}
        transition={{ type: "spring", stiffness: 400 }}
      >
        {stat.value}
      </motion.div>
      <div className="text-white/70 font-medium text-lg">{stat.label}</div>
      {stat.desc && (
        <div className="text-white/40 text-sm mt-1">{stat.desc}</div>
      )}
    </motion.div>
  );
};

// Hook for scroll-based animations
const useInView = (ref, options) => {
  const [isInView, setIsInView] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (options?.once) observer.disconnect();
      }
    }, { threshold: 0.1, ...options });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options?.once]);
  
  return isInView;
};

// ================== MAIN COMPONENT ==================
const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  
  const heroScale = useTransform(smoothProgress, [0, 0.3], [1, 1.2]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(smoothProgress, [0, 0.3], [0, 200]);
  
  useEffect(() => {
    const fetchCaseStudy = async () => {
      try {
        const backendData = await caseStudiesAPI.getCaseStudy(caseStudyId);
        if (backendData) {
          setCaseStudy(caseStudiesAPI.transformCaseStudy(backendData));
        } else {
          setCaseStudy(getCaseStudyBySlug(caseStudyId));
        }
      } catch (err) {
        setCaseStudy(getCaseStudyBySlug(caseStudyId));
      }
      setLoading(false);
    };
    fetchCaseStudy();
  }, [caseStudyId]);
  
  const openLightbox = (index) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };
  
  if (loading) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen flex items-center justify-center">
          <motion.div 
            className="w-12 h-12 border-2 border-white/20 border-t-white rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </main>
      </PageTransition>
    );
  }
  
  if (!caseStudy) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen flex items-center justify-center">
          <div className="text-center px-6">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-bold text-white mb-6"
            >
              Not Found
            </motion.h1>
            <MagneticButton>
              <Link to="/work" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Work</span>
              </Link>
            </MagneticButton>
          </div>
        </main>
      </PageTransition>
    );
  }

  const galleryImages = caseStudy.galleryImages || [];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen overflow-x-hidden" data-testid={`case-study-${caseStudyId}`}>
        
        {/* Lightbox */}
        <AnimatePresence>
          {lightboxOpen && (
            <Lightbox 
              images={galleryImages} 
              initialIndex={lightboxIndex} 
              onClose={() => setLightboxOpen(false)} 
            />
          )}
        </AnimatePresence>
        
        {/* BACK BUTTON - Animated */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="fixed top-6 left-6 z-40"
        >
          <MagneticButton>
            <Link 
              to="/work" 
              className="inline-flex items-center gap-2 px-5 py-3 bg-black/50 backdrop-blur-xl text-white/80 hover:text-white rounded-full border border-white/10 hover:border-white/30 transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm font-medium">Back</span>
            </Link>
          </MagneticButton>
        </motion.div>

        {/* HERO - Full Screen with Parallax */}
        <motion.section 
          ref={heroRef}
          className="relative h-screen overflow-hidden"
          style={{ opacity: heroOpacity }}
        >
          <motion.div 
            className="absolute inset-0"
            style={{ scale: heroScale, y: heroY }}
          >
            <img 
              src={caseStudy.heroImage} 
              alt={caseStudy.title} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/20" />
          </motion.div>
          
          <div className="absolute inset-0 flex items-end pb-20 lg:pb-32">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/80 mb-6"
              >
                {caseStudy.category}
              </motion.span>
              
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 max-w-4xl leading-[0.9]"
              >
                {caseStudy.client}
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-xl md:text-2xl text-white/60 max-w-2xl"
              >
                {caseStudy.title}
              </motion.p>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
            >
              <motion.div className="w-1.5 h-3 bg-white/50 rounded-full" />
            </motion.div>
          </motion.div>
        </motion.section>

        {/* GALLERY GRID - Masonry Style */}
        <section className="py-20 lg:py-32">
          <div className="max-w-[1600px] mx-auto px-4 lg:px-8">
            <TextReveal className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white text-center">Project Gallery</h2>
            </TextReveal>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {galleryImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                  className={`overflow-hidden rounded-2xl cursor-pointer group ${
                    index === 0 ? 'col-span-2 row-span-2' : 
                    index === 3 || index === 6 ? 'col-span-2' : ''
                  }`}
                  onClick={() => openLightbox(index)}
                >
                  <motion.div 
                    className="relative aspect-square overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.4 }}
                  >
                    <img 
                      src={img} 
                      alt={`${caseStudy.client} ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <motion.div 
                      className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center"
                    >
                      <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileHover={{ opacity: 1, scale: 1 }}
                        className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <ArrowUpRight className="w-5 h-5 text-white" />
                      </motion.div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DID - Split Section */}
        <section className="py-20 lg:py-40 bg-zinc-950">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <TextReveal>
              <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 block">The Project</span>
            </TextReveal>
            <TextReveal delay={0.1}>
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-16">What we did</h2>
            </TextReveal>
            
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Challenge */}
              <div>
                <TextReveal delay={0.2}>
                  <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-white/30" />
                    The Challenge
                  </h3>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="text-white/50 leading-relaxed text-lg">
                    {caseStudy.overview?.challenge}
                  </p>
                </TextReveal>
                
                {caseStudy.expectations && caseStudy.expectations.length > 0 && (
                  <div className="mt-10">
                    <TextReveal delay={0.4}>
                      <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-6">Client Goals</h4>
                    </TextReveal>
                    <ul className="space-y-4">
                      {caseStudy.expectations.map((exp, i) => (
                        <TextReveal key={i} delay={0.5 + i * 0.1}>
                          <li className="flex items-start gap-4 text-white/60">
                            <span className="text-white/30 font-bold text-xl">0{i + 1}</span>
                            <span>{exp}</span>
                          </li>
                        </TextReveal>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              
              {/* Solution */}
              <div>
                <TextReveal delay={0.2}>
                  <h3 className="text-2xl font-semibold text-white mb-6 flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-white/30" />
                    Our Solution
                  </h3>
                </TextReveal>
                <TextReveal delay={0.3}>
                  <p className="text-white/50 leading-relaxed text-lg">
                    {caseStudy.overview?.solution}
                  </p>
                </TextReveal>
                
                {caseStudy.outcomes && caseStudy.outcomes.length > 0 && (
                  <div className="mt-10">
                    <TextReveal delay={0.4}>
                      <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-6">Delivered Results</h4>
                    </TextReveal>
                    <ul className="space-y-4">
                      {caseStudy.outcomes.map((out, i) => (
                        <TextReveal key={i} delay={0.5 + i * 0.1}>
                          <li className="flex items-start gap-4">
                            <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                            <span className="text-white/60">{out}</span>
                          </li>
                        </TextReveal>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        {caseStudy.services && caseStudy.services.length > 0 && (
          <section className="py-20 lg:py-40">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <TextReveal className="text-center mb-20">
                <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 block">Services</span>
                <h2 className="text-4xl md:text-6xl font-bold text-white">How we delivered</h2>
              </TextReveal>
              
              <div className="space-y-32 lg:space-y-48">
                {caseStudy.services.map((service, index) => (
                  <ServiceCard key={index} service={service} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* STATS SECTION - Animated */}
        {caseStudy.stats && caseStudy.stats.length > 0 && (
          <section className="py-20 lg:py-40 bg-zinc-950 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <TextReveal className="text-center mb-16">
                <span className="text-xs uppercase tracking-[0.3em] text-white/40 mb-4 block">Impact</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white">The Results</h2>
              </TextReveal>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {caseStudy.stats.map((stat, index) => (
                  <AnimatedStat key={index} stat={stat} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIAL - Cinematic */}
        {caseStudy.testimonial && caseStudy.testimonial.quote && (
          <section className="py-20 lg:py-40 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-900 to-black" />
            
            <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center relative z-10">
              <TextReveal>
                <motion.p 
                  className="text-3xl md:text-4xl lg:text-5xl text-white font-light leading-relaxed mb-12"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  "{caseStudy.testimonial.quote}"
                </motion.p>
              </TextReveal>
              
              <TextReveal delay={0.3}>
                <div className="flex items-center justify-center gap-4">
                  {caseStudy.testimonial.image && (
                    <motion.img 
                      src={caseStudy.testimonial.image} 
                      alt={caseStudy.testimonial.author}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white/20"
                      whileHover={{ scale: 1.1 }}
                    />
                  )}
                  <div className="text-left">
                    <div className="text-white font-semibold text-lg">{caseStudy.testimonial.author}</div>
                    <div className="text-white/50">
                      {caseStudy.testimonial.role}{caseStudy.testimonial.company && `, ${caseStudy.testimonial.company}`}
                    </div>
                  </div>
                </div>
              </TextReveal>
            </div>
          </section>
        )}

        {/* CTA SECTION - Magnetic */}
        <section className="py-20 lg:py-40 border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 text-center">
            <TextReveal>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8">
                Let's create something
                <br />
                <span className="text-white/40">extraordinary</span>
              </h2>
            </TextReveal>
            
            <TextReveal delay={0.2}>
              <p className="text-white/50 text-xl mb-12 max-w-2xl mx-auto">
                Ready to elevate your brand? Let's collaborate and bring your vision to life.
              </p>
            </TextReveal>
            
            <TextReveal delay={0.4}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton>
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
                  >
                    <span>Start Your Project</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </MagneticButton>
                
                <MagneticButton>
                  <Link 
                    to="/work" 
                    className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white/5 text-white rounded-full font-semibold text-lg border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <span>View More Work</span>
                  </Link>
                </MagneticButton>
              </div>
            </TextReveal>
          </div>
        </section>

      </main>
    </PageTransition>
  );
};

export default CaseStudyDetailPage;
