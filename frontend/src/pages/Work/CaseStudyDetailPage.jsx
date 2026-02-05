import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence, useInView } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';

// ================== CINEMATIC TEXT REVEAL ==================
const TextReveal = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80, filter: 'blur(10px)' }}
      animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
      transition={{ 
        duration: 1, 
        delay, 
        ease: [0.25, 0.1, 0, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ================== PARALLAX IMAGE WITH ZOOM ==================
const CinematicImage = ({ src, alt, className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);
  
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img 
        src={src} 
        alt={alt} 
        style={{ y, scale }}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

// ================== LIGHTBOX ==================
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
      className="fixed inset-0 z-50 bg-black flex items-center justify-center"
      onClick={onClose}
    >
      <motion.button
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
      >
        <X className="w-6 h-6 text-white" />
      </motion.button>
      
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-4 md:left-8 p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
      >
        <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white" />
      </motion.button>
      
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-4 md:right-8 p-3 md:p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
      >
        <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
      </motion.button>
      
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Gallery ${currentIndex + 1}`}
          initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0, 1] }}
          className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2"
      >
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`h-1 rounded-full transition-all duration-300 ${i === currentIndex ? 'bg-white w-8' : 'bg-white/30 w-4 hover:bg-white/50'}`}
          />
        ))}
      </motion.div>
    </motion.div>
  );
};

// ================== MAIN COMPONENT ==================
const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  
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
    window.scrollTo(0, 0);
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
            <h1 className="text-4xl font-bold text-white mb-6">Case Study Not Found</h1>
            <Link to="/work" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Work</span>
            </Link>
          </div>
        </main>
      </PageTransition>
    );
  }

  const galleryImages = caseStudy.galleryImages || [];
  const topGallery = galleryImages.slice(0, 4);
  const bottomGallery = galleryImages.slice(-3);

  return (
    <PageTransition>
      <main ref={containerRef} className="bg-black min-h-screen" data-testid={`case-study-${caseStudyId}`}>
        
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

        {/* BACK BUTTON - Cinematic Entrance */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0, 1] }}
          className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-8"
        >
          <Link 
            to="/work" 
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300"
          >
            <motion.div whileHover={{ x: -5 }} transition={{ duration: 0.2 }}>
              <ArrowLeft className="w-4 h-4" />
            </motion.div>
            <span>Back</span>
          </Link>
        </motion.div>

        {/* TOP GALLERY - Staggered Cinematic Entrance */}
        <section className="pt-8 pb-20">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {topGallery.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 100, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 1,
                    delay: 0.2 + index * 0.15,
                    ease: [0.25, 0.1, 0, 1]
                  }}
                  className="aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer group relative"
                  onClick={() => openLightbox(index)}
                >
                  <motion.img 
                    src={img} 
                    alt={`${caseStudy.client} ${index + 1}`}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
                  />
                  <motion.div 
                    className="absolute inset-0 bg-black/0 group-hover:bg-black/20"
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DID - Cinematic Text Reveals */}
        <section className="py-20 lg:py-32">
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
            <TextReveal>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-16">What we did</h2>
            </TextReveal>
            
            <TextReveal delay={0.15}>
              <div className="mb-16">
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">Client expectations</h3>
                <p className="text-white/50 leading-relaxed text-lg md:text-xl">
                  {caseStudy.overview?.challenge}
                </p>
              </div>
            </TextReveal>
            
            {caseStudy.expectations && caseStudy.expectations.length > 0 && (
              <TextReveal delay={0.3}>
                <div className="mb-16">
                  <h3 className="text-xl md:text-2xl font-semibold text-white mb-8">Expected outcomes</h3>
                  <ul className="space-y-6">
                    {caseStudy.expectations.map((exp, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-start gap-4"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                      >
                        <span className="text-white/30 mt-1 text-xl">•</span>
                        <span className="text-white/60 text-lg md:text-xl font-medium">{exp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </TextReveal>
            )}
            
            <TextReveal delay={0.45}>
              <div>
                <h3 className="text-xl md:text-2xl font-semibold text-white mb-6">How we did it</h3>
                <p className="text-white/50 leading-relaxed text-lg md:text-xl">
                  {caseStudy.overview?.solution}
                </p>
              </div>
            </TextReveal>
          </div>
        </section>

        {/* SERVICES - Full Width with Cinematic Animations */}
        {caseStudy.services && caseStudy.services.map((service, index) => (
          <section key={index} className="py-20 lg:py-32">
            <div className="max-w-[1000px] mx-auto px-6 lg:px-12 mb-10">
              <TextReveal>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 uppercase tracking-wide">
                  {service.title}
                </h2>
              </TextReveal>
              <TextReveal delay={0.15}>
                <p className="text-white/50 leading-relaxed text-lg md:text-xl mb-6">
                  {service.description}
                </p>
              </TextReveal>
              {service.features && service.features.length > 0 && (
                <TextReveal delay={0.3}>
                  <div className="space-y-3">
                    {service.features.map((feature, j) => (
                      <p key={j} className="text-white/40 text-lg">
                        <span className="font-semibold text-white/60">{feature.split(':')[0]}:</span>
                        {feature.includes(':') ? feature.split(':').slice(1).join(':') : ''}
                      </p>
                    ))}
                  </div>
                </TextReveal>
              )}
            </div>
            
            {service.image && (
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.25, 0.1, 0, 1] }}
                className="max-w-[1400px] mx-auto px-6 lg:px-12"
              >
                <div 
                  className="overflow-hidden rounded-3xl cursor-pointer group"
                  onClick={() => {
                    const idx = galleryImages.findIndex(img => img === service.image);
                    if (idx >= 0) openLightbox(idx);
                  }}
                >
                  <motion.img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-auto object-cover"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.1, 0, 1] }}
                  />
                </div>
              </motion.div>
            )}
          </section>
        ))}

        {/* BOTTOM GALLERY - Cinematic Grid */}
        {bottomGallery.length > 0 && (
          <section className="py-20 lg:py-32">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="grid md:grid-cols-3 gap-4">
                {bottomGallery.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 80, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.8,
                      delay: index * 0.1,
                      ease: [0.25, 0.1, 0, 1]
                    }}
                    className="aspect-square overflow-hidden rounded-2xl cursor-pointer group"
                    onClick={() => openLightbox(galleryImages.length - 3 + index)}
                  >
                    <motion.img 
                      src={img} 
                      alt={`${caseStudy.client} gallery ${index + 1}`}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0, 1] }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* STATS - Animated Numbers */}
        {caseStudy.stats && caseStudy.stats.length > 0 && (
          <section className="py-20 lg:py-32 border-t border-white/10">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
                {caseStudy.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.8,
                      delay: index * 0.15,
                      ease: [0.25, 0.1, 0, 1]
                    }}
                    className="text-center"
                  >
                    <motion.div 
                      className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-3"
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        duration: 0.6,
                        delay: 0.2 + index * 0.15,
                        ease: [0.25, 0.1, 0, 1]
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-white/60 font-medium text-lg">{stat.label}</div>
                    {stat.desc && (
                      <div className="text-white/40 text-sm mt-1">{stat.desc}</div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIAL - Cinematic Quote */}
        {caseStudy.testimonial && caseStudy.testimonial.quote && (
          <section className="py-20 lg:py-40 bg-zinc-950">
            <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
              <TextReveal>
                <p className="text-2xl md:text-4xl lg:text-5xl text-white font-light leading-relaxed mb-12">
                  "{caseStudy.testimonial.quote}"
                </p>
              </TextReveal>
              
              <TextReveal delay={0.3}>
                <div className="flex items-center justify-center gap-4">
                  {caseStudy.testimonial.image && (
                    <motion.img 
                      src={caseStudy.testimonial.image} 
                      alt={caseStudy.testimonial.author}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white/10"
                      whileHover={{ scale: 1.1, borderColor: 'rgba(255,255,255,0.3)' }}
                      transition={{ duration: 0.3 }}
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

        {/* CTA - Magnetic Effect */}
        <section className="py-20 lg:py-40 border-t border-white/10">
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <TextReveal>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
                Ready to start your project?
              </h2>
            </TextReveal>
            
            <TextReveal delay={0.15}>
              <p className="text-white/50 text-xl mb-12 max-w-xl mx-auto">
                Let's collaborate and bring your vision to life.
              </p>
            </TextReveal>
            
            <TextReveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link 
                    to="/contact" 
                    className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors"
                  >
                    <span>Get in Touch</span>
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link 
                    to="/work" 
                    className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white/5 text-white rounded-full font-semibold text-lg border border-white/10 hover:bg-white/10 transition-colors"
                  >
                    <span>View More Work</span>
                  </Link>
                </motion.div>
              </div>
            </TextReveal>
          </div>
        </section>

      </main>
    </PageTransition>
  );
};

export default CaseStudyDetailPage;
