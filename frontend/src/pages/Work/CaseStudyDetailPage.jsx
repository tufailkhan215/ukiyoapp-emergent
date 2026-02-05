import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';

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
      className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X className="w-6 h-6 text-white" />
      </button>
      
      <button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-6 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <ChevronLeft className="w-8 h-8 text-white" />
      </button>
      
      <button
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-6 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <ChevronRight className="w-8 h-8 text-white" />
      </button>
      
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Gallery ${currentIndex + 1}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
        />
      </AnimatePresence>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-white w-8' : 'bg-white/30'}`}
          />
        ))}
      </div>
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
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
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
      <main className="bg-black min-h-screen" data-testid={`case-study-${caseStudyId}`}>
        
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

        {/* BACK BUTTON */}
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pt-8">
          <Link 
            to="/work" 
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>
        </div>

        {/* TOP GALLERY - 4 Images in a Clean Row */}
        <section className="pt-8 pb-16">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {topGallery.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer group"
                  onClick={() => openLightbox(index)}
                >
                  <img 
                    src={img} 
                    alt={`${caseStudy.client} ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE DID SECTION */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-12">What we did</h2>
            </motion.div>
            
            {/* Client Expectations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mb-12"
            >
              <h3 className="text-xl font-semibold text-white mb-4">Client expectations</h3>
              <p className="text-white/60 leading-relaxed text-lg">
                {caseStudy.overview?.challenge}
              </p>
            </motion.div>
            
            {/* Expected Outcomes */}
            {caseStudy.expectations && caseStudy.expectations.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mb-12"
              >
                <h3 className="text-xl font-semibold text-white mb-6">Expected outcomes</h3>
                <ul className="space-y-4">
                  {caseStudy.expectations.map((exp, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-white/40 mt-1">•</span>
                      <span className="text-white/60 text-lg font-medium">{exp}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
            
            {/* How We Did It */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-xl font-semibold text-white mb-4">How we did it</h3>
              <p className="text-white/60 leading-relaxed text-lg">
                {caseStudy.overview?.solution}
              </p>
            </motion.div>
          </div>
        </section>

        {/* SERVICES - Full Width Images */}
        {caseStudy.services && caseStudy.services.map((service, index) => (
          <section key={index} className="py-16 lg:py-24">
            <div className="max-w-[1000px] mx-auto px-6 lg:px-12 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 uppercase tracking-wide">
                  {service.title}
                </h2>
                <p className="text-white/60 leading-relaxed text-lg mb-4">
                  {service.description}
                </p>
                {service.features && service.features.length > 0 && (
                  <div className="space-y-2">
                    {service.features.map((feature, j) => (
                      <p key={j} className="text-white/50">
                        <span className="font-semibold text-white/70">{feature.split(':')[0]}:</span>
                        {feature.includes(':') ? feature.split(':').slice(1).join(':') : ''}
                      </p>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
            
            {/* Full Width Image */}
            {service.image && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="max-w-[1400px] mx-auto px-6 lg:px-12"
              >
                <div 
                  className="overflow-hidden rounded-2xl cursor-pointer group"
                  onClick={() => {
                    const idx = galleryImages.findIndex(img => img === service.image);
                    if (idx >= 0) openLightbox(idx);
                  }}
                >
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </motion.div>
            )}
          </section>
        ))}

        {/* BOTTOM GALLERY - 3 Large Images */}
        {bottomGallery.length > 0 && (
          <section className="py-16 lg:py-24">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="grid md:grid-cols-3 gap-4">
                {bottomGallery.map((img, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="aspect-square overflow-hidden rounded-2xl cursor-pointer group"
                    onClick={() => openLightbox(galleryImages.length - 3 + index)}
                  >
                    <img 
                      src={img} 
                      alt={`${caseStudy.client} gallery ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* STATS */}
        {caseStudy.stats && caseStudy.stats.length > 0 && (
          <section className="py-16 lg:py-24 border-t border-white/10">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {caseStudy.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-4xl md:text-5xl font-black text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/60 font-medium">{stat.label}</div>
                    {stat.desc && (
                      <div className="text-white/40 text-sm mt-1">{stat.desc}</div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIAL */}
        {caseStudy.testimonial && caseStudy.testimonial.quote && (
          <section className="py-16 lg:py-24 bg-zinc-950">
            <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-2xl md:text-3xl text-white font-light leading-relaxed mb-8">
                  "{caseStudy.testimonial.quote}"
                </p>
                <div className="flex items-center justify-center gap-4">
                  {caseStudy.testimonial.image && (
                    <img 
                      src={caseStudy.testimonial.image} 
                      alt={caseStudy.testimonial.author}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  )}
                  <div className="text-left">
                    <div className="text-white font-semibold">{caseStudy.testimonial.author}</div>
                    <div className="text-white/50 text-sm">
                      {caseStudy.testimonial.role}{caseStudy.testimonial.company && `, ${caseStudy.testimonial.company}`}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to start your project?
              </h2>
              <p className="text-white/50 text-lg mb-8 max-w-xl mx-auto">
                Let's collaborate and bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  <span>Get in Touch</span>
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
                <Link 
                  to="/work" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 text-white rounded-full font-semibold border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <span>View More Work</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

      </main>
    </PageTransition>
  );
};

export default CaseStudyDetailPage;
