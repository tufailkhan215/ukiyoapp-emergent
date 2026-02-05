import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';
import { caseStudiesAPI } from '../../services/caseStudiesAPI';

// Service Card Component - Luxury Style
const ServiceCard = ({ service, index }) => {
  const features = service.features || [];
  const isEven = index % 2 === 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${isEven ? '' : 'lg:grid-flow-col-dense'}`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden rounded-2xl ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
        <div className="aspect-[4/3] relative group">
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
        </div>
      </div>
      
      {/* Content */}
      <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{service.title}</h3>
        <p className="text-white/60 leading-relaxed mb-6">{service.description}</p>
        <ul className="space-y-3">
          {features.map((f, j) => (
            <li key={j} className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-white/40 mt-0.5 flex-shrink-0" />
              <span className="text-white/50">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

// Gallery Image Component
const GalleryImage = ({ src, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="overflow-hidden rounded-xl group"
  >
    <img 
      src={src} 
      alt={`Gallery ${index + 1}`} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
  </motion.div>
);

const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const [caseStudy, setCaseStudy] = useState(null);
  const [loading, setLoading] = useState(true);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  useEffect(() => {
    const fetchCaseStudy = async () => {
      try {
        const backendData = await caseStudiesAPI.getCaseStudy(caseStudyId);
        if (backendData) {
          setCaseStudy(caseStudiesAPI.transformCaseStudy(backendData));
        } else {
          const mockData = getCaseStudyBySlug(caseStudyId);
          setCaseStudy(mockData);
        }
      } catch (err) {
        console.log('Backend unavailable, using mock data');
        const mockData = getCaseStudyBySlug(caseStudyId);
        setCaseStudy(mockData);
      }
      setLoading(false);
    };
    
    fetchCaseStudy();
  }, [caseStudyId]);
  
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
            <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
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
        
        {/* BACK BUTTON - Fixed */}
        <Link 
          to="/work" 
          className="fixed top-6 left-6 z-50 inline-flex items-center gap-2 px-4 py-2 bg-black/50 backdrop-blur-md text-white/70 hover:text-white rounded-full border border-white/10 hover:border-white/20 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back</span>
        </Link>

        {/* TOP GALLERY - 4 Images in a row */}
        <section className="pt-20 px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {topGallery.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="aspect-[3/4] overflow-hidden rounded-xl"
              >
                <img 
                  src={img} 
                  alt={`${caseStudy.client} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* WHAT WE DID SECTION */}
        <section className="py-20 lg:py-32">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">What we did</h2>
            </motion.div>
            
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              {/* Client Expectations */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <h3 className="text-xl font-semibold text-white mb-6">Client expectations</h3>
                <p className="text-white/60 leading-relaxed">
                  {caseStudy.overview?.challenge || 'The client sought our help to transform their digital presence and elevate their brand to the next level.'}
                </p>
              </motion.div>
              
              {/* Expected Outcomes */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold text-white mb-6">Expected outcomes</h3>
                <ul className="space-y-4">
                  {(caseStudy.expectations || []).map((exp, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-white/40 font-bold">•</span>
                      <span className="text-white/60">{exp}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
            
            {/* How We Did It */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-16 pt-16 border-t border-white/10"
            >
              <h3 className="text-xl font-semibold text-white mb-6">How we did it</h3>
              <p className="text-white/60 leading-relaxed max-w-4xl">
                {caseStudy.overview?.solution || 'We collaborated closely with the client to understand their vision and delivered a comprehensive solution that exceeded expectations.'}
              </p>
            </motion.div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        {caseStudy.services && caseStudy.services.length > 0 && (
          <section className="py-20 lg:py-32 bg-zinc-950">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 space-y-24 lg:space-y-40">
              {caseStudy.services.map((service, index) => (
                <ServiceCard key={index} service={service} index={index} />
              ))}
            </div>
          </section>
        )}

        {/* BOTTOM GALLERY - 3 Images */}
        {bottomGallery.length > 0 && (
          <section className="py-20 lg:py-32">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="grid md:grid-cols-3 gap-4">
                {bottomGallery.map((img, index) => (
                  <GalleryImage key={index} src={img} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* STATS SECTION */}
        {caseStudy.stats && caseStudy.stats.length > 0 && (
          <section className="py-20 lg:py-32 border-t border-white/10">
            <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {caseStudy.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2">
                      {stat.value}
                    </div>
                    <div className="text-white/70 font-medium">{stat.label}</div>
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
          <section className="py-20 lg:py-32 bg-zinc-950">
            <div className="max-w-[900px] mx-auto px-6 lg:px-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed mb-8">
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

        {/* CTA SECTION */}
        <section className="py-20 lg:py-32 border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to start your project?
              </h2>
              <p className="text-white/50 text-lg mb-8 max-w-2xl mx-auto">
                Let's collaborate and bring your vision to life with our expertise in branding, content, and digital solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link 
                  to="/contact" 
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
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
