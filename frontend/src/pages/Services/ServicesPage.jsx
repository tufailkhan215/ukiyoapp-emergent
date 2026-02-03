import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Palette, Globe, Film, TrendingUp, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

// Trippy morphing blobs canvas
const ServicesCanvas = () => {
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
      time += 0.002;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Create multiple morphing blobs at different positions
      const blobs = [
        { x: 0.2, y: 0.15, size: 0.4, speed: 1 },
        { x: 0.8, y: 0.25, size: 0.35, speed: 1.3 },
        { x: 0.5, y: 0.45, size: 0.5, speed: 0.8 },
        { x: 0.3, y: 0.65, size: 0.3, speed: 1.1 },
        { x: 0.7, y: 0.85, size: 0.4, speed: 0.9 }
      ];
      
      blobs.forEach((blob, i) => {
        const x = canvas.width * (blob.x + Math.sin(time * blob.speed + i) * 0.1);
        const y = canvas.height * (blob.y + Math.cos(time * blob.speed * 0.7 + i * 2) * 0.05);
        const radius = canvas.width * blob.size;
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, 'rgba(255,255,255,0.04)');
        gradient.addColorStop(0.5, 'rgba(255,255,255,0.02)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />;
};

// Animated use case card with rotating border
const UseCaseCard = ({ useCase, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.1),transparent)]"
        />
      </div>
      
      <div className="relative bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8 h-full group-hover:bg-white/[0.04] transition-all duration-500">
        {/* Icon */}
        <motion.div
          animate={{ scale: isHovered ? 1.1 : 1, rotate: isHovered ? 5 : 0 }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-6"
        >
          <span className="text-3xl">{useCase.icon}</span>
        </motion.div>
        
        <h3 className="text-xl font-bold text-white mb-3">{useCase.title}</h3>
        <p className="text-white/40 text-sm leading-relaxed mb-6">{useCase.description}</p>
        
        {/* Services tags */}
        <div className="flex flex-wrap gap-2">
          {useCase.services.map((service, i) => (
            <span key={i} className="px-3 py-1 bg-white/[0.05] rounded-full text-xs text-white/50">
              {service}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// Service category with animated reveal
const CategorySection = ({ category, index, isReversed }) => {
  const [activeService, setActiveService] = useState(0);
  
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-20%' }}
      className="relative py-32"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className={`grid lg:grid-cols-2 gap-16 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={isReversed ? 'lg:order-2' : ''}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center">
                <category.icon className="w-6 h-6 text-white/50" />
              </div>
              <span className="text-6xl font-black text-white/[0.05]">{category.num}</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">{category.name}</h2>
            <p className="text-white/40 leading-relaxed mb-8">{category.description}</p>
            
            {/* Service tabs */}
            <div className="space-y-3">
              {category.services.map((service, i) => (
                <motion.div
                  key={service.name}
                  onClick={() => setActiveService(i)}
                  className={`cursor-pointer p-4 border transition-all duration-300 ${
                    activeService === i 
                      ? 'bg-white/[0.03] border-white/20' 
                      : 'bg-transparent border-white/[0.05] hover:border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-white">{service.name}</h4>
                      <p className="text-sm text-white/40">From {service.price}/mo</p>
                    </div>
                    <Link 
                      to={service.path}
                      className="w-10 h-10 rounded-full bg-white/[0.05] flex items-center justify-center hover:bg-white/10 transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </Link>
                  </div>
                  
                  <AnimatePresence>
                    {activeService === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-white/30 mt-3 pt-3 border-t border-white/[0.05]">
                          {service.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3">
                          {service.features.map((feature, fi) => (
                            <span key={fi} className="flex items-center gap-1 text-xs text-white/40">
                              <Check className="w-3 h-3" /> {feature}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={isReversed ? 'lg:order-1' : ''}
          >
            <div className="relative aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/[0.05] rounded-3xl overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale mix-blend-luminosity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                
                {/* Floating stats */}
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="grid grid-cols-2 gap-4">
                    {category.stats.map((stat, i) => (
                      <div key={i} className="bg-black/50 backdrop-blur-sm border border-white/10 p-4 rounded-xl">
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-xs text-white/40">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

// Marquee text
const MarqueeText = ({ items }) => (
  <div className="overflow-hidden whitespace-nowrap border-y border-white/[0.05] py-6">
    <motion.div
      animate={{ x: ['0%', '-50%'] }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      className="inline-flex"
    >
      {[...Array(2)].map((_, setIndex) => (
        <div key={setIndex} className="flex">
          {items.map((item, i) => (
            <span key={`${setIndex}-${i}`} className="text-lg text-white/20 uppercase tracking-[0.2em] mx-12 flex items-center gap-4">
              {item} <span className="w-2 h-2 rounded-full bg-white/20" />
            </span>
          ))}
        </div>
      ))}
    </motion.div>
  </div>
);

const ServicesPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  
  const useCases = [
    {
      icon: '🚀',
      title: 'Launch Your Startup',
      description: 'Complete branding, web presence, and growth infrastructure for new ventures.',
      services: ['Brand Identity', 'Web Development', 'AI Automation']
    },
    {
      icon: '📈',
      title: 'Scale Your E-Commerce',
      description: 'Automate customer acquisition, boost conversions, and maximize lifetime value.',
      services: ['AI Chatbot', 'Email Flows', 'Paid Ads']
    },
    {
      icon: '🎨',
      title: 'Rebrand & Refresh',
      description: 'Transform your visual identity and positioning for market evolution.',
      services: ['Brand Strategy', 'Graphic Design', 'Content']
    },
    {
      icon: '🤖',
      title: 'Automate Operations',
      description: 'Free up 1000+ hours monthly with intelligent workflow automation.',
      services: ['AI Agents', 'Process Automation', 'Analytics']
    },
    {
      icon: '📱',
      title: 'Go Digital-First',
      description: 'Build engaging web and mobile experiences that captivate users.',
      services: ['Web Development', 'Mobile Apps', 'UX Design']
    },
    {
      icon: '🌐',
      title: 'Dominate Search',
      description: 'Own your market with SEO-driven content and Pinterest traffic.',
      services: ['SEO Blog', 'Pinterest SEO', 'Content Calendar']
    }
  ];
  
  const categories = [
    {
      num: '01',
      name: 'Brand Strategy',
      icon: Sparkles,
      description: 'Define your edge and steer your company into the future. Position your brand for category leadership with strategic narrative and brand architecture.',
      image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&q=80',
      stats: [
        { value: '150+', label: 'Brands Strategized' },
        { value: '3.5x', label: 'Average ROI' }
      ],
      services: [
        {
          name: 'Company Agent Builder',
          path: '/services/company-agent-builder',
          price: '$2,500',
          description: 'Build AI agents that embody your brand values and work 24/7.',
          features: ['Brand Voice Training', 'Multi-Channel Deploy', '90-Day Optimization']
        },
        {
          name: 'Partnership Engine',
          path: '/services/partnership-collaboration',
          price: '$1,500',
          description: 'Identify, nurture, and manage strategic partnerships.',
          features: ['Partner Discovery', 'Negotiation Support', 'Performance Tracking']
        }
      ]
    },
    {
      num: '02',
      name: 'AI Automations',
      icon: Zap,
      description: 'Streamline operations with intelligent solutions. Say goodbye to tedious tasks and hello to real-time insights that fuel your growth.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
      stats: [
        { value: '$2k→$100k', label: 'Sales Scaled' },
        { value: '1000hrs', label: 'Monthly Saved' }
      ],
      services: [
        {
          name: 'AI Revenue Concierge',
          path: '/services/ai-revenue-concierge',
          price: '$1,500',
          description: 'Website + Instagram DM automation that converts 24/7.',
          features: ['Lead Qualification', 'Cart Recovery', 'Appointment Booking']
        }
      ]
    },
    {
      num: '03',
      name: 'Brand Identity',
      icon: Palette,
      description: 'Stand out visually with distinctive design systems. Create cohesive, memorable visuals across all touchpoints.',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
      stats: [
        { value: '500+', label: 'Brands Created' },
        { value: '30%', label: 'Engagement Lift' }
      ],
      services: [
        {
          name: 'Graphic Design & Identity',
          path: '/services/graphic-design',
          price: '$3,500',
          description: 'Complete visual systems from logo to brand guidelines.',
          features: ['Logo System', 'Color Architecture', 'Typography']
        }
      ]
    },
    {
      num: '04',
      name: 'Digital Experience',
      icon: Globe,
      description: 'Captivate audiences with immersive digital experiences. Build websites and apps that embody your brand.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      stats: [
        { value: '200+', label: 'Sites Launched' },
        { value: '<2s', label: 'Load Time' }
      ],
      services: [
        {
          name: 'Web Development',
          path: '/services/web-development',
          price: '$5,000',
          description: 'Custom websites that convert visitors into customers.',
          features: ['Custom Design', 'SEO Foundation', 'CMS Integration']
        },
        {
          name: 'Mobile Apps',
          path: '/services/mobile-app-development',
          price: '$15,000',
          description: 'Native and cross-platform apps users love.',
          features: ['iOS + Android', 'Push Notifications', 'Analytics']
        }
      ]
    },
    {
      num: '05',
      name: 'Content Production',
      icon: Film,
      description: 'Visual storytelling that resonates. High-quality content that tells your brand story and stands out.',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
      stats: [
        { value: '30+', label: 'Posts/Month' },
        { value: '156%', label: 'Engagement Lift' }
      ],
      services: [
        {
          name: 'Content Calendar',
          path: '/services/monthly-content-calendar',
          price: '$1,200',
          description: 'Done-for-you content planning and creation.',
          features: ['Strategy Session', 'Multi-Platform', 'Video Editing']
        },
        {
          name: 'Pinterest SEO',
          path: '/services/pinterest-seo',
          price: '$800',
          description: 'Turn Pinterest into your traffic machine.',
          features: ['Profile Optimization', 'Pin Design', 'Analytics']
        },
        {
          name: 'SEO Blog',
          path: '/services/seo-blog',
          price: '$1,500',
          description: 'Search-optimized content that ranks and converts.',
          features: ['Keyword Research', 'Long-form Content', 'Internal Linking']
        }
      ]
    },
    {
      num: '06',
      name: 'Growth Marketing',
      icon: TrendingUp,
      description: 'Data-driven strategies for sustainable growth. Convert prospects into loyal customers.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      stats: [
        { value: '340%', label: 'Avg Revenue Growth' },
        { value: '98%', label: 'Client Retention' }
      ],
      services: [
        {
          name: 'Klaviyo Flows',
          path: '/services/klaviyo-flows',
          price: '$1,500',
          description: 'Email automation that prints money.',
          features: ['Welcome Series', 'Abandoned Cart', 'Win-back']
        },
        {
          name: 'Paid Ads Creative',
          path: '/services/paid-ads-creative',
          price: '$2,000',
          description: 'High-converting ad creative system.',
          features: ['Ad Strategy', 'Creative Production', 'A/B Testing']
        },
        {
          name: 'Virtual Assistance',
          path: '/services/virtual-assistance',
          price: '$800',
          description: 'Dedicated support for your operations.',
          features: ['Admin Tasks', 'Email Management', 'Scheduling']
        }
      ]
    }
  ];
  
  const marqueeItems = ['Brand Strategy', 'AI Automation', 'Web Development', 'Content Production', 'Growth Marketing', 'Mobile Apps', 'Email Flows', 'SEO'];

  return (
    <PageTransition>
      <main className="bg-black relative" data-testid="services-page">
        <ServicesCanvas />
        
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 pt-32 pb-20"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(What We Do)</span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">
                  LET'S BUILD
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-200 via-gray-500 to-gray-800">
                  YOUR EMPIRE
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto">
                We work with founders, CEOs, and leadership teams to shape defining ideas and build strategy and design systems for growth at scale.
              </p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12 text-white/30 text-sm tracking-[0.3em] uppercase"
              >
                (Scroll to Explore)
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* MARQUEE */}
        <MarqueeText items={marqueeItems} />

        {/* USE CASES - Dynamic Grid */}
        <section className="relative py-32 lg:py-40">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Use Cases)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                How We Can <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Help You</span>
              </h2>
              <p className="text-lg text-white/40 max-w-2xl mx-auto">
                Every business is unique. Here's how our services come together to solve real challenges.
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {useCases.map((useCase, index) => (
                <UseCaseCard key={useCase.title} useCase={useCase} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* SERVICE CATEGORIES - Alternating Layout */}
        {categories.map((category, index) => (
          <CategorySection 
            key={category.name} 
            category={category} 
            index={index}
            isReversed={index % 2 === 1}
          />
        ))}

        {/* CTA SECTION */}
        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          
          <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
                Book a free consultation to discuss how we can transform your brand and operations.
              </p>
              <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg"
                >
                  <span className="flex items-center gap-3">
                    Book Free Consultation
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

export default ServicesPage;
