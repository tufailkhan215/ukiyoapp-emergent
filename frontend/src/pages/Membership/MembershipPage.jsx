import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Check, Sparkles, Download, Zap, Users, ArrowRight, Workflow, GraduationCap, Bot, Layout } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';
import { membershipPlans, shopCategories, getTotalLibraryItems } from '../../data/membershipData';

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
      
      // Flowing marble blobs
      for (let i = 0; i < 3; i++) {
        const x = canvas.width * (0.3 + Math.sin(time * 0.0002 + i * 2) * 0.2);
        const y = canvas.height * (0.2 + i * 0.25 + Math.cos(time * 0.0003 + i) * 0.05);
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, canvas.width * 0.4);
        gradient.addColorStop(0, 'rgba(255,255,255,0.03)');
        gradient.addColorStop(0.5, 'rgba(150,150,150,0.015)');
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

// Pricing Card Component
const PricingCard = ({ plan, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={`relative group ${plan.popular ? 'md:-mt-8' : ''}`}
      data-testid={`pricing-card-${plan.id}`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-full">
          Most Popular
        </div>
      )}
      
      <div className={`h-full p-8 rounded-2xl border transition-all duration-500 ${
        plan.popular 
          ? 'bg-white/5 border-white/20 hover:border-white/40' 
          : 'bg-white/[0.02] border-white/10 hover:border-white/20'
      }`}>
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
          <p className="text-white/50 text-sm">{plan.description}</p>
        </div>
        
        <div className="mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black text-white">${plan.price}</span>
            <span className="text-white/40">/{plan.period}</span>
          </div>
          <p className="text-white/40 text-sm mt-1">{plan.billing}</p>
          {plan.savings && (
            <span className="inline-block mt-2 px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-full">
              {plan.savings}
            </span>
          )}
        </div>
        
        <ul className="space-y-3 mb-8">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-white/70">
              <Check className="w-5 h-5 text-white/40 flex-shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        
        <Link
          to="/contact"
          className={`block w-full py-4 text-center font-semibold rounded-full transition-all duration-300 ${
            plan.popular
              ? 'bg-white text-black hover:bg-gray-200'
              : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
          }`}
        >
          Get Started
        </Link>
      </div>
    </motion.div>
  );
};

// Category Card Component
const CategoryCard = ({ category, index }) => {
  const iconMap = {
    'Workflow': Workflow,
    'GraduationCap': GraduationCap,
    'Bot': Bot,
    'Layout': Layout
  };
  const Icon = iconMap[category.icon] || Sparkles;
  
  return (
    <FadeInStagger index={index} className="group">
      <Link 
        to={`/shop/${category.slug}`}
        className="block h-full p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500"
        data-testid={`category-card-${category.id}`}
      >
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
        <p className="text-white/50 text-sm mb-4 line-clamp-2">{category.description}</p>
        
        <div className="flex items-center justify-between">
          <span className="text-white/40 text-sm">{category.itemCount}+ items</span>
          <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </Link>
    </FadeInStagger>
  );
};

// Value Proposition Item
const ValueItem = ({ icon: Icon, title, description, index }) => (
  <FadeInStagger index={index} className="text-center">
    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
      <Icon className="w-8 h-8 text-white/60" />
    </div>
    <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
    <p className="text-white/50 text-sm">{description}</p>
  </FadeInStagger>
);

const MembershipPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  
  const totalItems = getTotalLibraryItems();
  
  const valueProps = [
    { icon: Download, title: 'Unlimited Downloads', description: 'Download any asset, anytime. No limits, no extra fees.' },
    { icon: Zap, title: 'Instant Access', description: 'Start using templates and agents immediately after joining.' },
    { icon: Sparkles, title: 'New Releases', description: 'Get access to all new content as soon as it drops.' },
    { icon: Users, title: 'Community Access', description: 'Join our private community of builders and creators.' }
  ];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="membership-page">
        <MarbleCanvas />
        
        {/* HERO SECTION */}
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
          <motion.div 
            style={{ opacity: heroOpacity, y: heroY }} 
            className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20"
          >
            <div className="text-center">
              <RevealText className="inline-block mb-6">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">
                  (Membership)
                </span>
              </RevealText>
              
              <RevealText delay={0.1}>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-4">
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/40">
                    UNLIMITED
                  </span>
                </h1>
              </RevealText>
              
              <RevealText delay={0.2}>
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                  <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/60 via-white/40 to-white/20">
                    DIGITAL ASSETS
                  </span>
                </h1>
              </RevealText>
              
              <FadeInStagger className="max-w-2xl mx-auto mb-12">
                <p className="text-lg md:text-xl text-white/50">
                  One subscription. Complete access to our entire library of automation templates, 
                  courses, AI agents, and Shopify sections. Buy individually or become a member 
                  to download everything.
                </p>
              </FadeInStagger>
              
              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                {[
                  { value: `${totalItems.templates}+`, label: 'Automation Templates' },
                  { value: `${totalItems.courses}+`, label: 'Courses' },
                  { value: `${totalItems.agents}+`, label: 'AI Agents' },
                  { value: `${totalItems.sections}+`, label: 'Shopify Sections' }
                ].map((stat, index) => (
                  <FadeInStagger key={stat.label} index={index + 0.3} className="text-center">
                    <div className="text-3xl md:text-4xl font-black text-white mb-1">{stat.value}</div>
                    <p className="text-white/40 text-xs uppercase tracking-wider">{stat.label}</p>
                  </FadeInStagger>
                ))}
              </div>
            </div>
          </motion.div>
          
          {/* Scroll indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-2"
            >
              <motion.div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
            </motion.div>
          </motion.div>
        </section>

        {/* VALUE PROPOSITION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <RevealText>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                  (Why Membership)
                </span>
              </RevealText>
              <RevealText delay={0.1}>
                <h2 className="text-4xl md:text-5xl font-bold text-white">
                  Everything You Need,{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                    One Price
                  </span>
                </h2>
              </RevealText>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {valueProps.map((item, index) => (
                <ValueItem key={item.title} {...item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <RevealText>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                  (Pricing)
                </span>
              </RevealText>
              <RevealText delay={0.1}>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  Choose Your{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                    Plan
                  </span>
                </h2>
              </RevealText>
              <FadeInStagger className="max-w-xl mx-auto">
                <p className="text-white/50">
                  All plans include full access to our entire library. Choose the billing cycle that works best for you.
                </p>
              </FadeInStagger>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {membershipPlans.map((plan, index) => (
                <PricingCard key={plan.id} plan={plan} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <RevealText>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                  (Library)
                </span>
              </RevealText>
              <RevealText delay={0.1}>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  What&apos;s{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                    Included
                  </span>
                </h2>
              </RevealText>
              <FadeInStagger className="max-w-xl mx-auto">
                <p className="text-white/50">
                  Browse individual products or get unlimited access with membership. Every asset is designed for real-world use.
                </p>
              </FadeInStagger>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {shopCategories.map((category, index) => (
                <CategoryCard key={category.id} category={category} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <RevealText>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Ready to Start{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                  Building?
                </span>
              </h2>
            </RevealText>
            
            <FadeInStagger className="mb-8">
              <p className="text-white/50 text-lg">
                Join hundreds of creators, agencies, and businesses using our library to ship faster.
              </p>
            </FadeInStagger>
            
            <FadeInStagger index={1}>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
                data-testid="membership-cta-btn"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </FadeInStagger>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default MembershipPage;
