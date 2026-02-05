import React, { useRef, useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Quote, Star, Users, TrendingUp, Clock, CheckCircle, Award } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { getCaseStudyBySlug } from '../../data/caseStudiesData';
import { BeforeAfterSlider, BeforeAfterShowcase } from '../../components/common/BeforeAfterSlider';
import { AnimatedCounter } from '../../components/common/CinematicEffects';

// ================== ANIMATED BACKGROUND ==================
const CaseStudyBackground = () => {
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
      time += 0.002;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const gradient = ctx.createRadialGradient(
        canvas.width * (0.5 + Math.sin(time) * 0.2),
        canvas.height * 0.3,
        0,
        canvas.width * 0.5,
        canvas.height * 0.3,
        canvas.width * 0.6
      );
      gradient.addColorStop(0, 'rgba(255,255,255,0.03)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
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

// ================== STAT CARD ==================
const StatCard = ({ stat, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const numericValue = parseInt(stat.value.replace(/[^0-9]/g, ''));
  const suffix = stat.value.replace(/[0-9]/g, '');
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10"
    >
      <div className="text-4xl font-black text-white mb-2">
        {numericValue ? (
          <AnimatedCounter end={numericValue} suffix={suffix} duration={2} />
        ) : stat.value}
      </div>
      <div className="text-white/70 font-medium">{stat.label}</div>
      <div className="text-white/40 text-sm mt-1">{stat.desc}</div>
    </motion.div>
  );
};

// ================== SERVICE CARD ==================
const ServiceCard = ({ service, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.15 }}
    className="group"
  >
    <div className="aspect-video rounded-2xl overflow-hidden mb-6">
      <img
        src={service.image}
        alt={service.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
    <p className="text-white/50 text-sm mb-4">{service.description}</p>
    <ul className="space-y-2">
      {service.features.map((feature, i) => (
        <li key={i} className="flex items-start gap-2 text-sm">
          <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
          <span className="text-white/60">{feature}</span>
        </li>
      ))}
    </ul>
  </motion.div>
);

// ================== TESTIMONIAL SECTION ==================
const TestimonialSection = ({ testimonial }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="relative"
  >
    <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-white/5 blur-3xl" />
    <div className="relative p-10 rounded-3xl bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10">
      <Quote className="w-10 h-10 text-white/20 mb-6" />
      <blockquote className="text-2xl md:text-3xl font-medium text-white/90 leading-relaxed mb-8">
        "{testimonial.quote}"
      </blockquote>
      <div className="flex items-center gap-4">
        <img
          src={testimonial.image}
          alt={testimonial.author}
          className="w-14 h-14 rounded-full object-cover border-2 border-white/10"
        />
        <div>
          <div className="font-bold text-white">{testimonial.author}</div>
          <div className="text-white/50 text-sm">{testimonial.role}, {testimonial.company}</div>
        </div>
        <div className="ml-auto flex gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

// ================== MAIN COMPONENT ==================
const CaseStudyDetailPage = () => {
  const { caseStudyId } = useParams();
  const caseStudy = getCaseStudyBySlug(caseStudyId);
  
  // Before/After data for transformations
  const transformations = [
    {
      before: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      beforeLabel: 'Before',
      afterLabel: 'After',
      title: 'Website Redesign',
      description: 'Complete visual transformation with modern aesthetics'
    },
    {
      before: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      beforeLabel: 'Old Analytics',
      afterLabel: 'New Dashboard',
      title: 'Analytics Upgrade',
      description: 'From basic metrics to comprehensive insights'
    }
  ];
  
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

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid={`case-study-${caseStudyId}`}>
        <CaseStudyBackground />
        
        {/* HERO */}
        <section className="relative h-screen">
          <div className="absolute inset-0">
            <img src={caseStudy.heroImage} alt={caseStudy.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col justify-end max-w-[1400px] mx-auto px-6 lg:px-12 pb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/work" className="inline-flex items-center gap-2 text-white/50 hover:text-white/70 mb-8 text-sm transition-colors">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Work</span>
              </Link>
            </motion.div>
            
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm text-white/70 inline-block w-fit mb-4"
            >
              {caseStudy.category}
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4"
            >
              {caseStudy.client}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-white/60 max-w-3xl"
            >
              {caseStudy.title}
            </motion.p>
          </div>
          
          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2"
            >
              <div className="w-1 h-2 bg-white/50 rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        {/* OVERVIEW */}
        <section className="relative py-24 lg:py-32 z-10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Challenge)</span>
                <p className="text-lg text-white/70 leading-relaxed">{caseStudy.overview.challenge}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Solution)</span>
                <p className="text-lg text-white/70 leading-relaxed">{caseStudy.overview.solution}</p>
              </motion.div>
            </div>
            
            {/* Stats Grid */}
            {caseStudy.stats && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {caseStudy.stats.map((stat, index) => (
                  <StatCard key={stat.label} stat={stat} index={index} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* BEFORE/AFTER TRANSFORMATIONS */}
        <section className="relative py-24 lg:py-32 border-t border-white/5 z-10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Transformation)</span>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                Before & After
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">
                Drag the slider to see the transformation we delivered for {caseStudy.client}.
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {transformations.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <BeforeAfterSlider
                    beforeImage={item.before}
                    afterImage={item.after}
                    beforeLabel={item.beforeLabel}
                    afterLabel={item.afterLabel}
                  />
                  <div className="mt-4">
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-white/50 text-sm mt-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES DELIVERED */}
        {caseStudy.services && (
          <section className="relative py-24 lg:py-32 border-t border-white/5 z-10">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16"
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Services Delivered)</span>
                <h2 className="text-4xl md:text-5xl font-black text-white">What We Built</h2>
              </motion.div>
              
              <div className="grid md:grid-cols-3 gap-10">
                {caseStudy.services.map((service, index) => (
                  <ServiceCard key={service.title} service={service} index={index} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* GALLERY */}
        <section className="relative py-24 lg:py-32 border-t border-white/5 z-10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Project Gallery)</span>
              <h2 className="text-4xl md:text-5xl font-black text-white">Visual Showcase</h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {caseStudy.galleryImages.slice(0, 4).map((image, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="aspect-[4/3] rounded-2xl overflow-hidden bg-white/5 group"
                >
                  <img
                    src={image}
                    alt={`${caseStudy.client} project ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        {caseStudy.testimonial && (
          <section className="relative py-24 lg:py-32 border-t border-white/5 z-10">
            <div className="max-w-[900px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-12"
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Client Feedback)</span>
              </motion.div>
              <TestimonialSection testimonial={caseStudy.testimonial} />
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="relative py-24 lg:py-32 border-t border-white/5 z-10">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Award className="w-12 h-12 text-white/40 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-white/50 text-lg mb-8">
                Let's create something extraordinary together.
              </p>
              
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors group"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default CaseStudyDetailPage;
