import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Sparkles, Instagram, Mail, Users, Target, Zap, Award, TrendingUp, Globe, Layers, Bot, Workflow, Brain } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import TrustedBySection from '../Home/TrustedBySection';
import DynamicCTA from '../../components/common/DynamicCTA';
import { AnimatedCounter } from '../../components/common/CinematicEffects';
import { useSectionContent } from '../../context/PageContentContext';

// ================== AURORA CANVAS BACKGROUND ==================
const AuroraCanvas = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
    
    const handleMouseMove = (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const animate = () => {
      time += 0.003;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Mouse glow - grayscale
      const mx = mouseX * canvas.width;
      const my = mouseY * canvas.height;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 500);
      mg.addColorStop(0, 'rgba(255,255,255,0.04)');
      mg.addColorStop(0.3, 'rgba(200,200,200,0.02)');
      mg.addColorStop(0.6, 'rgba(150,150,150,0.01)');
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Aurora blobs - grayscale
      const blobs = [
        { x: 0.2, y: 0.3, r: 0.5, color: ['rgba(255,255,255,0.06)', 'rgba(200,200,200,0.03)', 'rgba(0,0,0,0)'] },
        { x: 0.8, y: 0.6, r: 0.4, color: ['rgba(180,180,180,0.05)', 'rgba(150,150,150,0.02)', 'rgba(0,0,0,0)'] },
        { x: 0.5, y: 0.8, r: 0.35, color: ['rgba(220,220,220,0.04)', 'rgba(180,180,180,0.02)', 'rgba(0,0,0,0)'] }
      ];
      
      blobs.forEach((blob, i) => {
        const x = canvas.width * (blob.x + Math.sin(time + i * 2) * 0.1);
        const y = canvas.height * (blob.y + Math.cos(time * 0.8 + i * 2) * 0.1);
        const r = canvas.width * blob.r;
        
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, blob.color[0]);
        g.addColorStop(0.5, blob.color[1]);
        g.addColorStop(1, blob.color[2]);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      });
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};

// ================== ANIMATED STAT CARD ==================
const StatCard = ({ value, suffix = '', label, icon: Icon, color, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      className="group relative"
    >
      <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r ${color} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`} />
      <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 group-hover:border-white/20 transition-all duration-300">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="text-4xl md:text-5xl font-black text-white mb-2">
          <AnimatedCounter end={value} suffix={suffix} duration={2.5} />
        </div>
        <p className="text-white/50 text-sm">{label}</p>
      </div>
    </motion.div>
  );
};

// ================== PROCESS STEP ==================
const ProcessStep = ({ number, title, description, icon: Icon, isLast }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: number * 0.1 }}
    className="relative flex gap-6"
  >
    <div className="flex flex-col items-center">
      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-white to-gray-400 flex items-center justify-center text-black font-bold text-xl">
        {number}
      </div>
      {!isLast && (
        <div className="w-px h-full bg-gradient-to-b from-white/50 to-transparent my-4" />
      )}
    </div>
    <div className="pb-12">
      <div className="flex items-center gap-3 mb-2">
        <Icon className="w-5 h-5 text-white/60" />
        <h4 className="text-xl font-bold text-white">{title}</h4>
      </div>
      <p className="text-white/50 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// ================== TEAM MEMBER ==================
const TeamMember = ({ member, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  // Get initials from name
  const initials = member.name.split(' ').map(n => n[0]).join('');
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <motion.div
        className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-white/10 to-gray-500/10 blur-xl"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <div className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/10 group-hover:border-white/20 transition-all duration-300">
        {/* Initials Avatar */}
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/20 to-gray-500/20 flex items-center justify-center mb-6 mx-auto">
          <span className="text-2xl font-bold text-white">{initials}</span>
        </div>
        
        <div className="text-center">
          <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
          <p className="text-white/60 text-sm mb-4">{member.role}</p>
          <p className="text-white/50 text-sm leading-relaxed mb-6">{member.bio}</p>
          
          {/* Social links */}
          <div className="flex justify-center gap-3">
            <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ================== CULTURE ITEM ==================
const CultureItem = ({ number, title, description, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="group flex gap-8 py-8 border-b border-white/5 last:border-0"
  >
    <div className="flex-shrink-0 relative">
      <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-white/5">
        {String(number).padStart(2, '0')}
      </span>
    </div>
    <div className="flex-1">
      <div className="flex items-center gap-3 mb-2">
        <Icon className="w-5 h-5 text-white/60" />
        <h3 className="text-xl font-bold text-white group-hover:text-white/80 transition-colors">{title}</h3>
      </div>
      <p className="text-white/50 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// ================== ACCOMPLISHMENT CARD ==================
const AccomplishmentCard = ({ icon: Icon, title, description, stat, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    className="group"
  >
    <div className="h-full p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 hover:bg-white/[0.04] transition-all duration-500">
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-gray-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-white/70" />
      </div>
      <div className="text-3xl font-black text-white mb-2">{stat}</div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-white/40 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// ================== MARQUEE ==================
const MarqueeText = ({ text, speed = 40 }) => (
  <motion.div
    animate={{ x: [0, -1000] }}
    transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
    className="flex whitespace-nowrap py-6"
  >
    {[...Array(8)].map((_, i) => (
      <span key={i} className="mx-8 text-6xl font-black text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.05)' }}>
        {text}
      </span>
    ))}
  </motion.div>
);

// ================== MAIN COMPONENT ==================
const AboutPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  
  // Get CMS content
  const { fields: heroFields } = useSectionContent('about', 'hero');
  const { fields: statsFields } = useSectionContent('about', 'impact_stats');
  const { fields: missionFields } = useSectionContent('about', 'mission');
  
  // Hero content from CMS or defaults
  const heroContent = {
    headline: heroFields.headline || "WE'RE A MARKETING & BRANDING TECH POWERHOUSE",
    subheadline: heroFields.subheadline || "That equips brands to reach their ultimate potential through creative strategy and cutting-edge AI automation.",
  };
  
  const teamMembers = [
    { name: 'PATRICK. C', role: 'Co-Founder | Creative Strategist', bio: 'Blends visionary creativity with cutting-edge technology.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', instagram: 'https://www.instagram.com/chasingrooftops/', email: 'sales.automateiq@gmail.com' },
    { name: 'KAHALA. C', role: 'Client Operations Manager', bio: 'Ensures exceptional client service and support.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'TAHSEEN. K', role: 'Senior Developer & Tech Architect', bio: 'Transforms complex challenges into scalable solutions.', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'TUFAIL. K', role: 'Senior Developer | UX & UI', bio: 'Creates seamless user experiences and stunning interfaces.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'MICHAEL. C', role: 'Senior Visual Designer', bio: 'Crafts captivating designs while building client relationships.', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'NUR. K', role: 'Digital Marketing Specialist', bio: 'Drives traffic through cutting-edge campaigns and analytics.', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' }
  ];
  
  const cultureCode = [
    { title: 'Results, Not Vanity', description: 'We focus on content that converts—not likes for likes\' sake.', icon: Target },
    { title: 'Do Big Things', description: 'We dare to create big ideas and take big risks that transform businesses.', icon: Zap },
    { title: 'Community First', description: 'Rooted in Nevada County, we blend local heart with global expertise.', icon: Users },
    { title: 'Work Smarter', description: 'We leverage AI-driven automation to help brands work smarter and faster.', icon: Brain },
    { title: 'Excellence Always', description: 'We are obsessed with excellence and refuse mediocrity.', icon: Award },
    { title: 'Radical Innovation', description: 'Our technology adapts to the market, keeping you ahead.', icon: Sparkles }
  ];
  
  const accomplishments = [
    { icon: TrendingUp, title: 'Revenue Growth', description: 'Scaled monthly sales from $2k to $100k+ for multiple clients.', stat: '$100K+' },
    { icon: Workflow, title: 'Workflow Optimization', description: 'Freed an average of 1000 monthly staff hours.', stat: '1000hrs' },
    { icon: Target, title: 'Brand Elevation', description: 'Rebranded organizations with 30% rise in engagement.', stat: '+30%' },
    { icon: Globe, title: 'Web Ecosystems', description: '50+ custom websites with 35% increase in lead capture.', stat: '50+' },
    { icon: Bot, title: 'AI Content Engine', description: 'AI-enhanced content strategy at scale.', stat: '10x' },
    { icon: Users, title: 'Tripled LTV', description: 'Strategic upsells dramatically increasing customer worth.', stat: '3x' }
  ];
  
  const processSteps = [
    { title: 'Discovery', description: 'We dive deep into your brand, audience, and goals to understand exactly what success looks like for you.', icon: Target },
    { title: 'Strategy', description: 'Our team crafts a custom roadmap combining creative vision with data-driven tactics.', icon: Layers },
    { title: 'Creation', description: 'We bring your vision to life with stunning visuals, compelling content, and seamless experiences.', icon: Sparkles },
    { title: 'Launch & Iterate', description: 'We deploy, measure, and continuously optimize to maximize your ROI.', icon: TrendingUp }
  ];

  return (
    <PageTransition>
      <main ref={containerRef} className="bg-black relative" data-testid="about-page">
        <AuroraCanvas />
        
        {/* HERO */}
        <section className="relative min-h-[150vh] overflow-hidden">
          <motion.div style={{ opacity: heroOpacity }} className="sticky top-0 min-h-screen flex flex-col justify-center items-center px-6">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} className="text-center max-w-6xl relative z-10">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                <Sparkles className="w-4 h-4 text-white/60" />
                <span className="text-sm text-white/60 uppercase tracking-wider">About Ukiyo</span>
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-white">WE'RE A MARKETING</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-300 via-white to-gray-300">& BRANDING TECH</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white/60 via-white/30 to-white/10">POWERHOUSE</span>
              </h1>
              
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto">
                That equips brands to reach their ultimate potential through creative strategy and cutting-edge AI automation.
              </motion.p>
            </motion.div>
          </motion.div>
        </section>

        {/* MARQUEE */}
        <div className="relative overflow-hidden border-y border-white/5">
          <MarqueeText text="UKIYO PRODUCTIONS" speed={40} />
        </div>

        {/* IMPACT STATS */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Impact)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Numbers That <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Matter</span></h2>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              <StatCard value={500} suffix="K+" label="Average yearly savings" icon={TrendingUp} color="from-white to-gray-400" delay={0} />
              <StatCard value={340} suffix="%" label="Revenue growth" icon={Zap} color="from-gray-300 to-gray-500" delay={0.1} />
              <StatCard value={98} suffix="%" label="Client retention" icon={Users} color="from-gray-200 to-gray-400" delay={0.2} />
              <StatCard value={50} suffix="M+" label="Revenue generated" icon={Target} color="from-white to-gray-300" delay={0.3} />
              <StatCard value={85} suffix="%" label="Productivity boost" icon={Award} color="from-gray-100 to-gray-400" delay={0.4} />
            </div>
          </div>
        </section>

        {/* TWO DIVISIONS */}
        <section className="relative py-24 lg:py-32">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-white/5 to-gray-500/5 border border-white/10"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                <span className="text-[10px] font-medium text-white/60 tracking-[0.3em] uppercase block mb-4">(Brand Development)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">UKIYO PRODUCTIONS</h2>
                <p className="text-white/50 leading-relaxed mb-6">
                  At Ukiyo Productions, we create impactful content that drives real results. We've partnered with leaders like <span className="text-white font-medium">Polaroid, SXSW, Coachella, Wandrd, and Adidas</span>.
                </p>
                <p className="text-white/50 leading-relaxed">We blend storytelling with strategy to capture attention and drive growth.</p>
                <div className="flex gap-2 mt-6">
                  {['Branding', 'Content', 'Strategy'].map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-white/60 text-xs">{tag}</span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="relative p-8 rounded-3xl bg-gradient-to-br from-gray-500/5 to-gray-700/5 border border-white/10"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-gray-500/5 rounded-full blur-3xl" />
                <span className="text-[10px] font-medium text-white/60 tracking-[0.3em] uppercase block mb-4">(AI Solutions)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">AUTOMATEIQ</h2>
                <p className="text-white/50 leading-relaxed mb-6">
                  We leverage AI-driven automation and data optimizations to help brands work smarter and faster.
                </p>
                <p className="text-white/50 leading-relaxed">Our technology adapts to the market, keeping you ahead of the competition.</p>
                <div className="flex gap-2 mt-6">
                  {['AI', 'Automation', 'Data'].map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/10 text-white/60 text-xs">{tag}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* OUR PROCESS */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Process)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Deliver</span></h2>
              <p className="text-white/50 max-w-xl mx-auto">A proven methodology that transforms ideas into impactful results.</p>
            </motion.div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div>
                {processSteps.map((step, i) => (
                  <ProcessStep key={step.title} number={i + 1} {...step} isLast={i === processSteps.length - 1} />
                ))}
              </div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden h-[500px] lg:h-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-gray-500/10" />
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Team collaboration"
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="text-5xl font-black text-white mb-2">4</div>
                  <div className="text-white/50">Step process to success</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ACCOMPLISHMENTS */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(What We Accomplish)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">For Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Clients</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accomplishments.map((item, index) => (
                <AccomplishmentCard key={item.title} {...item} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* CULTURE CODE */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Culture Code)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Stand For</span></h2>
            </motion.div>
            {cultureCode.map((item, index) => (
              <CultureItem key={item.title} number={index + 1} {...item} />
            ))}
          </div>
        </section>

        {/* TEAM */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Team)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">Visionaries</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {teamMembers.map((member, index) => (
                <TeamMember key={member.name} member={member} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* TRUSTED BY */}
        <TrustedBySection />

        {/* CTA */}
        <DynamicCTA 
          variant="about" 
          title="Let's write your success story"
          subtitle="Get results, not just vanity. Branding and automation combined."
        />
      </main>
    </PageTransition>
  );
};

export default AboutPage;
