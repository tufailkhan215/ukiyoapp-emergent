import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug, getAllCaseStudies } from '../../data/caseStudiesData';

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
      canvas.height = window.innerHeight * 3;
    };
    resize();
    window.addEventListener('resize', resize);
    
    const animate = () => {
      time++;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.25 + Math.sin(time * 0.00015 + i * 2.5) * 0.2);
        const y = canvas.height * (0.15 + i * 0.25 + Math.cos(time * 0.0002 + i) * 0.05);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, canvas.width * 0.4);
        gradient.addColorStop(0, 'rgba(255,255,255,0.025)');
        gradient.addColorStop(0.5, 'rgba(150,150,150,0.01)');
        gradient.addColorStop(1, 'transparent');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, canvas.width * 0.4, 0, Math.PI * 2);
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
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Stat Card
const StatCard = ({ stat, index }) => (
  <FadeInStagger index={index} className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10">
    <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
    <div className="text-white/70 font-medium mb-1">{stat.label}</div>
    <div className="text-white/40 text-sm">{stat.desc}</div>
  </FadeInStagger>
);

// Service Card
const ServiceCard = ({ service, index }) => (
  <FadeInStagger index={index} className="group">
    <div className="h-full rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500">
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={service.image} 
          alt={service.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
      </div>
      <div className="p-6">
        <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
        <p className="text-white/50 text-sm mb-4">{service.description}</p>
        <ul className="space-y-2">
          {service.features.map((feature, i) => (
            <li key={i} className="text-white/40 text-sm flex items-start gap-2">
              <span className="text-white/30">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </FadeInStagger>
);

// Gallery Image
const GalleryImage = ({ src, alt, index }) => (
  <FadeInStagger index={index}>
    <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5">
      <img 
        src={src} 
        alt={alt}
        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
      />
    </div>
  </FadeInStagger>
);

// Related Case Study Card
const RelatedCard = ({ caseStudy, index }) => (
  <FadeInStagger index={index}>
    <Link 
      to={`/work/${caseStudy.slug}`}
      className="group block rounded-2xl overflow-hidden bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500"
    >
      <div className="aspect-video relative overflow-hidden">
        <img 
          src={caseStudy.thumbnailImage} 
          alt={caseStudy.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/70">
            {caseStudy.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-white/80 transition-colors">
          {caseStudy.client}
        </h4>
        <p className="text-white/50 text-sm line-clamp-2">{caseStudy.title}</p>
      </div>
    </Link>
  </FadeInStagger>
);

const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.1]);
  
  // Get case study data
  const caseStudy = getCaseStudyBySlug(caseStudyId);
  
  // Handle case study not found
  if (!caseStudy) {
    return (
      <PageTransition>
        <main className="bg-black min-h-screen relative flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-4xl font-bold text-white mb-4">Case Study Not Found</h1>
            <p className="text-white/50 mb-8">The case study you&apos;re looking for doesn&apos;t exist.</p>
            <Link 
              to="/work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Work</span>
            </Link>
          </div>
        </main>
      </PageTransition>
    );
  }
  
  // Get related case studies
  const relatedCaseStudies = caseStudy.relatedCaseStudies
    ?.map(slug => getCaseStudyBySlug(slug))
    .filter(Boolean) || [];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid={`case-study-${caseStudyId}`}>
        <MarbleCanvas />
        
        {/* HERO */}
        <section ref={heroRef} className="relative h-screen overflow-hidden">
          <motion.div 
            style={{ scale: heroScale }}
            className="absolute inset-0"
          >
            <img 
              src={caseStudy.heroImage} 
              alt={caseStudy.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
          </motion.div>
          
          <motion.div 
            style={{ opacity: heroOpacity }}
            className="relative z-10 h-full flex flex-col justify-end max-w-[1400px] mx-auto px-6 lg:px-12 pb-16"
          >
            {/* Breadcrumb */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <Link 
                to="/work" 
                className="inline-flex items-center gap-2 text-white/50 hover:text-white/70 transition-colors text-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Work</span>
              </Link>
            </motion.div>
            
            <RevealText className="mb-3">
              <div className="flex items-center gap-4">
                <span className="px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/70 border border-white/10">
                  {caseStudy.category}
                </span>
                <span className="text-white/40 text-sm">{caseStudy.industry}</span>
              </div>
            </RevealText>
            
            <RevealText delay={0.1}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-4">
                {caseStudy.client}
              </h1>
            </RevealText>
            
            <RevealText delay={0.2}>
              <p className="text-xl md:text-2xl text-white/60 max-w-3xl">
                {caseStudy.title}
              </p>
            </RevealText>
          </motion.div>
        </section>

        {/* OVERVIEW */}
        <section className="relative py-24 lg:py-32">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 mb-20">
              {/* Challenge & Solution */}
              <div>
                <RevealText>
                  <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                    (The Challenge)
                  </span>
                </RevealText>
                <FadeInStagger>
                  <p className="text-lg text-white/70 leading-relaxed">
                    {caseStudy.overview.challenge}
                  </p>
                </FadeInStagger>
              </div>
              
              <div>
                <RevealText>
                  <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                    (Our Solution)
                  </span>
                </RevealText>
                <FadeInStagger>
                  <p className="text-lg text-white/70 leading-relaxed">
                    {caseStudy.overview.solution}
                  </p>
                </FadeInStagger>
              </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {caseStudy.stats.map((stat, index) => (
                <StatCard key={stat.label} stat={stat} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* EXPECTATIONS & OUTCOMES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16">
              <div>
                <RevealText>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                    Client{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                      Expectations
                    </span>
                  </h2>
                </RevealText>
                <ul className="space-y-4">
                  {caseStudy.expectations.map((item, index) => (
                    <FadeInStagger key={index} index={index}>
                      <li className="flex items-start gap-4 text-white/70">
                        <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-sm font-bold text-white/50">
                          {index + 1}
                        </span>
                        <span className="pt-1">{item}</span>
                      </li>
                    </FadeInStagger>
                  ))}
                </ul>
              </div>
              
              <div>
                <RevealText>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
                    Delivered{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                      Outcomes
                    </span>
                  </h2>
                </RevealText>
                <ul className="space-y-4">
                  {caseStudy.outcomes.map((item, index) => (
                    <FadeInStagger key={index} index={index}>
                      <li className="flex items-start gap-4 text-white/70">
                        <span className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                          <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="pt-1">{item}</span>
                      </li>
                    </FadeInStagger>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES PROVIDED */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <RevealText>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                  (Services Provided)
                </span>
              </RevealText>
              <RevealText delay={0.1}>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  How We{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                    Delivered
                  </span>
                </h2>
              </RevealText>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudy.services.map((service, index) => (
                <ServiceCard key={service.title} service={service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <RevealText className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">
                (Project Gallery)
              </span>
            </RevealText>
            
            <div className="grid md:grid-cols-2 gap-6">
              {caseStudy.galleryImages.map((img, index) => (
                <GalleryImage key={index} src={img} alt={`${caseStudy.client} project ${index + 1}`} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        {caseStudy.testimonial && (
          <section className="relative py-24 lg:py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="max-w-[900px] mx-auto px-6 lg:px-12 relative z-10 text-center">
              <FadeInStagger>
                <Quote className="w-16 h-16 text-white/10 mx-auto mb-8" />
              </FadeInStagger>
              
              <FadeInStagger index={1}>
                <blockquote className="text-2xl md:text-3xl lg:text-4xl text-white font-light leading-relaxed mb-8">
                  &ldquo;{caseStudy.testimonial.quote}&rdquo;
                </blockquote>
              </FadeInStagger>
              
              <FadeInStagger index={2}>
                <div className="flex items-center justify-center gap-4">
                  <img 
                    src={caseStudy.testimonial.image} 
                    alt={caseStudy.testimonial.author}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="text-white font-semibold">{caseStudy.testimonial.author}</div>
                    <div className="text-white/50 text-sm">
                      {caseStudy.testimonial.role}, {caseStudy.testimonial.company}
                    </div>
                  </div>
                </div>
              </FadeInStagger>
            </div>
          </section>
        )}

        {/* RELATED CASE STUDIES */}
        {relatedCaseStudies.length > 0 && (
          <section className="relative py-24 lg:py-32">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <RevealText>
                    <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                      (Related Work)
                    </span>
                  </RevealText>
                  <RevealText delay={0.1}>
                    <h2 className="text-3xl md:text-4xl font-bold text-white">
                      More{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                        Case Studies
                      </span>
                    </h2>
                  </RevealText>
                </div>
                
                <FadeInStagger>
                  <Link 
                    to="/work"
                    className="hidden md:inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
                  >
                    <span>View All</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </FadeInStagger>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {relatedCaseStudies.map((cs, index) => (
                  <RelatedCard key={cs.id} caseStudy={cs} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <RevealText>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Ready to Start{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                  Your Project?
                </span>
              </h2>
            </RevealText>
            
            <FadeInStagger className="mb-8">
              <p className="text-white/50 text-lg">
                Let&apos;s discuss how we can help transform your brand and drive results like these.
              </p>
            </FadeInStagger>
            
            <FadeInStagger index={1}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </FadeInStagger>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default CaseStudyDetailPage;
