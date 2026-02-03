import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Instagram, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

// Trippy morphing blob canvas
const MorphCanvas = () => {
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
      time += 0.003;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Multiple morphing blobs
      for (let i = 0; i < 5; i++) {
        const x = canvas.width * (0.2 + i * 0.15 + Math.sin(time + i) * 0.1);
        const y = canvas.height * (0.3 + Math.cos(time * 0.7 + i * 2) * 0.2);
        const radius = canvas.width * (0.15 + Math.sin(time * 0.5 + i) * 0.05);
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(255,255,255,${0.06 - i * 0.01})`);
        gradient.addColorStop(0.5, `rgba(200,200,200,${0.03 - i * 0.005})`);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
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
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />;
};

// Infinite marquee text
const MarqueeText = ({ text, direction = 'left', speed = 30 }) => (
  <div className="overflow-hidden whitespace-nowrap py-4">
    <motion.div
      animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      className="inline-flex"
    >
      {[...Array(10)].map((_, i) => (
        <span key={i} className="text-[12vw] font-black text-white/[0.03] uppercase tracking-tighter mx-8">
          {text}
        </span>
      ))}
    </motion.div>
  </div>
);

// Stats counter with animation
const AnimatedCounter = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const startTime = Date.now();
          
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          animate();
        }
      },
      { threshold: 0.5 }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, hasAnimated]);
  
  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight">
        {typeof end === 'string' && end.includes('$') ? '$' : ''}{count}{suffix}
      </div>
      <p className="text-white/40 text-sm mt-2 uppercase tracking-wider">{label}</p>
    </div>
  );
};

// Team member with hover effect
const TeamMember = ({ member, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-white/[0.02] border border-white/[0.05]">
        <img
          src={member.image}
          alt={member.name}
          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60" />
        
        {/* Social links overlay */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute bottom-4 left-4 right-4 flex gap-2"
            >
              <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-5">
        <h3 className="text-xl font-bold text-white">{member.name}</h3>
        <p className="text-white/50 text-sm mb-3">{member.role}</p>
        <p className="text-white/30 text-sm leading-relaxed">{member.bio}</p>
      </div>
    </motion.div>
  );
};

// Culture code item
const CultureItem = ({ number, title, description }) => (
  <motion.div
    initial={{ opacity: 0, x: -40 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: number * 0.1 }}
    className="group border-b border-white/[0.05] py-8 hover:border-white/10 transition-colors"
  >
    <div className="flex items-start gap-6">
      <span className="text-6xl font-black text-white/[0.05] group-hover:text-white/10 transition-colors">
        {String(number).padStart(2, '0')}
      </span>
      <div className="pt-2">
        <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-white/90 transition-colors">{title}</h3>
        <p className="text-white/40 leading-relaxed max-w-xl">{description}</p>
      </div>
    </div>
  </motion.div>
);

// Accomplishment card
const AccomplishmentCard = ({ icon, title, description, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="group p-8 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-500"
  >
    <div className="w-12 h-12 rounded-full bg-white/[0.05] flex items-center justify-center mb-6 group-hover:bg-white/10 transition-colors">
      <img src={icon} alt="" className="w-6 h-6 invert opacity-60" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-white/40 text-sm leading-relaxed">{description}</p>
  </motion.div>
);

const AboutPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  
  const teamMembers = [
    {
      name: 'PATRICK. C',
      role: 'Co-Founder | Creative Strategist & Technology Innovator',
      bio: 'I blend visionary creativity with cutting-edge technology to drive our brand forward. I craft compelling narratives while leveraging AI and automation to enhance user experiences.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      instagram: 'https://www.instagram.com/chasingrooftops/',
      email: 'sales.automateiq@gmail.com'
    },
    {
      name: 'KAHALA. C',
      role: 'Client Operations Manager',
      bio: 'I\'m the go-to person for ensuring our clients receive exceptional service and support. By streamlining operations and fostering strong relationships.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
      instagram: 'https://www.instagram.com/ukiyoproductions_/',
      email: 'sales.automateiq@gmail.com'
    },
    {
      name: 'TAHSEEN. K',
      role: 'Senior Developer & Tech Architect',
      bio: 'I\'m a seasoned coder and strategic thinker, transforming complex challenges into scalable solutions that drive innovation and performance.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
      instagram: 'https://www.instagram.com/ukiyoproductions_/',
      email: 'sales.automateiq@gmail.com'
    },
    {
      name: 'TUFAIL. K',
      role: 'Senior Developer | UX & UI',
      bio: 'I\'m a seasoned developer with a passion for creating seamless user experiences and stunning user interfaces.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
      instagram: 'https://www.instagram.com/ukiyoproductions_/',
      email: 'sales.automateiq@gmail.com'
    },
    {
      name: 'MICHAEL. C',
      role: 'Senior Visual Designer & East Coast Account Specialist',
      bio: 'I\'m a creative visionary crafting captivating designs while building strong client relationships to ensure their vision is realized.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
      instagram: 'https://www.instagram.com/ukiyoproductions_/',
      email: 'sales.automateiq@gmail.com'
    },
    {
      name: 'NUR. K',
      role: 'Digital Marketing Specialist & Data Analyst',
      bio: 'I drive traffic and maximize online visibility through cutting-edge campaigns while leveraging data analytics to derive actionable insights.',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
      instagram: 'https://www.instagram.com/ukiyoproductions_/',
      email: 'sales.automateiq@gmail.com'
    }
  ];
  
  const cultureCode = [
    { title: 'Results, Not Vanity', description: 'We focus on content that converts—not likes for likes\' sake. If it doesn\'t fuel your brand\'s momentum, we\'re not hitting the mark.' },
    { title: 'Do Big Things®', description: 'We dare to do big things, create big ideas, make big leaps, and take big risks that transform businesses.' },
    { title: 'Community First', description: 'Rooted in Nevada County, we blend local heart with global expertise. We foster authentic digital relationships.' },
    { title: 'Work Smarter', description: 'We leverage AI-driven automation and data optimizations to help brands work smarter and faster. Say goodbye to tedious tasks.' },
    { title: 'Excellence Always', description: 'We are obsessed with excellence and refuse to accept mediocrity or good enough. Every pixel matters.' },
    { title: 'Radical Innovation', description: 'Our technology adapts to the market, keeping you ahead of the competition with tools to make informed decisions.' }
  ];
  
  const accomplishments = [
    { icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', title: 'AI-ENABLED PROCESS AUTOMATION', description: 'Leveraged AI-driven funnels that rapidly scaled monthly sales from $2k to $100k+ for multiple clients.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2910/2910791.png', title: 'INTELLIGENT WORKFLOW OPTIMIZATION', description: 'Designed automated workflows that freed an average of 1000 monthly staff hours for key clients.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png', title: 'TRANSFORMATIVE BRAND ELEVATION', description: 'Rebranded multiple organizations, resulting in a collective 30% rise in brand engagement.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/1006/1006363.png', title: 'DYNAMIC WEB ECOSYSTEMS', description: 'Delivered over 50 custom websites with AI-driven analytics—35% increase in lead capture.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2620/2620528.png', title: 'HIGH-IMPACT CONTENT ENGINE', description: 'Deployed AI-enhanced content strategy, pumping out blogs, videos, and social assets at scale.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135706.png', title: 'TRIPLED LIFETIME VALUE (LTV)', description: 'Implemented strategic upsells using automation, dramatically increasing customer worth.' }
  ];

  return (
    <PageTransition>
      <main ref={containerRef} className="bg-black" data-testid="about-page">
        {/* HERO - Full screen with morphing background */}
        <section className="relative min-h-[150vh] overflow-hidden">
          <MorphCanvas />
          
          <motion.div style={{ opacity: heroOpacity }} className="sticky top-0 min-h-screen flex flex-col justify-center items-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2 }}
              className="text-center max-w-6xl"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/[0.02] mb-8"
              >
                <Sparkles className="w-4 h-4 text-white/60" />
                <span className="text-sm text-white/60 uppercase tracking-wider">About Ukiyo</span>
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">
                  WE'RE A MARKETING
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-400 to-gray-700">
                  & BRANDING TECH
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-gray-200 via-gray-500 to-gray-800">
                  POWERHOUSE
                </span>
              </h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-lg md:text-xl text-white/40 max-w-2xl mx-auto mb-12"
              >
                That equips brands to reach their ultimate potential through creative strategy and cutting-edge AI automation.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-white/30 text-sm tracking-[0.3em] uppercase"
              >
                (Scroll to Explore)
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* MARQUEE */}
        <div className="relative overflow-hidden border-y border-white/[0.05]">
          <MarqueeText text="UKIYO PRODUCTIONS" speed={40} />
        </div>

        {/* TWO DIVISIONS */}
        <section className="relative py-32 lg:py-48">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              {/* Ukiyo Productions */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Brand Development)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">UKIYO PRODUCTIONS</h2>
                <p className="text-sm text-white/50 uppercase tracking-wider mb-6">Brand Development & Production Studio</p>
                <p className="text-white/40 leading-relaxed mb-6">
                  At Ukiyo Productions, we create impactful content that drives real results. We've partnered with leaders like <span className="text-white">Polaroid, SXSW, Coachella, Wandrd, and Adidas</span>, proving our ability to deliver visually striking campaigns.
                </p>
                <p className="text-white/40 leading-relaxed">
                  We blend storytelling with strategy to capture attention and drive growth. We focus on content that converts, not vanity metrics. If you're ready for tangible growth, Ukiyo Productions is the partner you need.
                </p>
              </motion.div>
              
              {/* AutomateIQ */}
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(AI Solutions)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">AUTOMATEIQ</h2>
                <p className="text-sm text-white/50 uppercase tracking-wider mb-6">AI-Powered Automation Solutions</p>
                <p className="text-white/40 leading-relaxed mb-6">
                  We leverage AI-driven automation and data optimizations to help brands work smarter and faster. Say goodbye to tedious tasks and hello to real-time insights that fuel your growth.
                </p>
                <p className="text-white/40 leading-relaxed">
                  Our technology adapts to the market, keeping you ahead of the competition. No more guesswork—AutomateIQ gives you the tools to make informed decisions that drive results. We simplify complexity, making it easy to scale your business.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FOUNDERS STORY */}
        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
          
          <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Our Story)</span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-8">
                  Forged in the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Fire</span>
                </h2>
                <p className="text-white/40 leading-relaxed mb-6">
                  AutomateIQ was founded on the belief that businesses should work smarter, not harder. Adam and Patrick aimed to streamline workflows through AI.
                </p>
                <p className="text-white/40 leading-relaxed mb-6">
                  From this foundation, Patrick and Kahala established Ukiyo Productions to merge branding, marketing, and community. More than a production company, Ukiyo fosters authentic digital relationships from its base in Nevada County.
                </p>
                <p className="text-white/40 leading-relaxed">
                  Recognizing market gaps, Ukiyo focuses on creativity and community engagement to craft impactful stories. They help businesses grow with effective branding and innovative AI solutions. Ukiyo is a storytelling partner ready to enhance your brand.
                </p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                    alt="Founders"
                    className="absolute inset-0 w-full h-full object-cover grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ACCOMPLISHMENTS */}
        <section className="relative py-32 lg:py-48">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(What We Accomplish)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                For Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Clients</span>
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accomplishments.map((item, index) => (
                <AccomplishmentCard key={item.title} {...item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.03),transparent_70%)]" />
          
          <div className="relative max-w-[1600px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Growing Our Clients)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Real <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Numbers</span>
              </h2>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
              <AnimatedCounter end={500} suffix="K+" label="Average yearly savings" />
              <AnimatedCounter end={340} suffix="%" label="Monthly revenue growth" />
              <AnimatedCounter end={98} suffix="%" label="Client retention rate" />
              <AnimatedCounter end={50} suffix="M+" label="Revenue generated" />
              <AnimatedCounter end={85} suffix="%" label="Increased productivity" />
            </div>
          </div>
        </section>

        {/* CULTURE CODE */}
        <section className="relative py-32 lg:py-48">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Culture Code)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Stand For</span>
              </h2>
            </motion.div>
            
            {cultureCode.map((item, index) => (
              <CultureItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section className="relative py-32 lg:py-48">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Team)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Visionaries</span>
              </h2>
              <p className="text-white/40 max-w-xl mx-auto">We're a diverse, tight-knit team of vision-builders dedicated to amplifying your brand's potential.</p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {teamMembers.map((member, index) => (
                <TeamMember key={member.name} member={member} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* MISSION */}
        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
          
          <div className="relative max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-8">(Our Mission)</span>
              <p className="text-2xl md:text-3xl lg:text-4xl text-white/70 leading-relaxed font-light">
                At Ukiyo Productions, our mission is to <span className="text-white font-medium">empower brands with authentic storytelling, innovative design, and results-driven marketing strategies</span>. By combining creative expertise with cutting-edge AI automation, we streamline and simplify our clients' operations, freeing them to focus on what matters most—growing their business.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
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
                Get Results, Not Just Vanity
              </h2>
              <p className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
                Branding and automation combined. Let's unlock your brand's full potential.
              </p>
              <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg"
                >
                  <span className="flex items-center gap-3">
                    Get a Free Consultation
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

export default AboutPage;
