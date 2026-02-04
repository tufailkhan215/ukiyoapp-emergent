import React, { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Sparkles, Instagram, Mail } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import TrustedBySection from '../Home/TrustedBySection';
import DynamicCTA from '../../components/common/DynamicCTA';

// Marble Canvas Background
const MarbleCanvas = () => {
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
      time++;
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Mouse glow
      const mx = mouseX * canvas.width;
      const my = mouseY * canvas.height;
      const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 400);
      mg.addColorStop(0, 'rgba(255,255,255,0.05)');
      mg.addColorStop(0.5, 'rgba(200,200,200,0.02)');
      mg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Marble blobs
      const x1 = canvas.width * (0.25 + Math.sin(time * 0.0002) * 0.15);
      const y1 = canvas.height * (0.35 + Math.cos(time * 0.00025) * 0.1);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, canvas.width * 0.45);
      g1.addColorStop(0, 'rgba(255,255,255,0.06)');
      g1.addColorStop(0.3, 'rgba(180,180,180,0.03)');
      g1.addColorStop(0.6, 'rgba(100,100,100,0.015)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(x1, y1, canvas.width * 0.45, 0, Math.PI * 2);
      ctx.fill();
      
      const x2 = canvas.width * (0.75 + Math.sin(time * 0.00028 + 2) * 0.12);
      const y2 = canvas.height * (0.55 + Math.cos(time * 0.00022 + 2) * 0.12);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, canvas.width * 0.38);
      g2.addColorStop(0, 'rgba(255,255,255,0.05)');
      g2.addColorStop(0.4, 'rgba(150,150,150,0.025)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x2, y2, canvas.width * 0.38, 0, Math.PI * 2);
      ctx.fill();
      
      animationId = requestAnimationFrame(animate);
    };
    animate();
    
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);
  
  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" />;
};

// Animated Counter
const AnimatedCounter = ({ end, suffix, label }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center">
      <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2">
        {isInView && <span>{end}{suffix}</span>}
      </div>
      <p className="text-white/40 text-sm uppercase tracking-wider">{label}</p>
    </motion.div>
  );
};

// Team Member
const TeamMember = ({ member, index }) => (
  <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group">
    <div className="relative aspect-[3/4] overflow-hidden mb-6 border border-white/10">
      <img src={member.image} alt={member.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
      <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <a href={member.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"><Instagram className="w-4 h-4" /></a>
        <a href={`mailto:${member.email}`} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"><Mail className="w-4 h-4" /></a>
      </div>
    </div>
    <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
    <p className="text-white/40 text-sm mb-2">{member.role}</p>
    <p className="text-white/50 text-sm leading-relaxed">{member.bio}</p>
  </motion.div>
);

// Culture Item
const CultureItem = ({ number, title, description }) => (
  <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex gap-8 py-8 border-b border-white/5 last:border-0">
    <span className="text-5xl font-black text-white/5">{String(number).padStart(2, '0')}</span>
    <div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/50 leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// Accomplishment Card
const AccomplishmentCard = ({ icon, title, description, index }) => (
  <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} className="group">
    <div className="glass-card p-8 hover:bg-white/[0.05] transition-all duration-500 h-full">
      <img src={icon} alt={title} className="w-12 h-12 mb-6 filter invert opacity-40 group-hover:opacity-60 transition-opacity" />
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-white/40 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

// Marquee
const MarqueeText = ({ text, speed = 40 }) => (
  <motion.div animate={{ x: [0, -1000] }} transition={{ duration: speed, repeat: Infinity, ease: 'linear' }} className="flex whitespace-nowrap py-6">
    {[...Array(8)].map((_, i) => <span key={i} className="mx-8 text-6xl font-black text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.05)' }}>{text}</span>)}
  </motion.div>
);

const AboutPage = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  
  const teamMembers = [
    { name: 'PATRICK. C', role: 'Co-Founder | Creative Strategist', bio: 'Blends visionary creativity with cutting-edge technology.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', instagram: 'https://www.instagram.com/chasingrooftops/', email: 'sales.automateiq@gmail.com' },
    { name: 'KAHALA. C', role: 'Client Operations Manager', bio: 'Ensures exceptional client service and support.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'TAHSEEN. K', role: 'Senior Developer & Tech Architect', bio: 'Transforms complex challenges into scalable solutions.', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'TUFAIL. K', role: 'Senior Developer | UX & UI', bio: 'Creates seamless user experiences and stunning interfaces.', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'MICHAEL. C', role: 'Senior Visual Designer', bio: 'Crafts captivating designs while building client relationships.', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' },
    { name: 'NUR. K', role: 'Digital Marketing Specialist', bio: 'Drives traffic through cutting-edge campaigns and analytics.', image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80', instagram: 'https://www.instagram.com/ukiyoproductions_/', email: 'sales.automateiq@gmail.com' }
  ];
  
  const cultureCode = [
    { title: 'Results, Not Vanity', description: 'We focus on content that converts—not likes for likes\' sake.' },
    { title: 'Do Big Things', description: 'We dare to create big ideas and take big risks that transform businesses.' },
    { title: 'Community First', description: 'Rooted in Nevada County, we blend local heart with global expertise.' },
    { title: 'Work Smarter', description: 'We leverage AI-driven automation to help brands work smarter and faster.' },
    { title: 'Excellence Always', description: 'We are obsessed with excellence and refuse mediocrity.' },
    { title: 'Radical Innovation', description: 'Our technology adapts to the market, keeping you ahead.' }
  ];
  
  const accomplishments = [
    { icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', title: 'AI-ENABLED AUTOMATION', description: 'Scaled monthly sales from $2k to $100k+ for multiple clients.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2910/2910791.png', title: 'WORKFLOW OPTIMIZATION', description: 'Freed an average of 1000 monthly staff hours.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/1055/1055687.png', title: 'BRAND ELEVATION', description: 'Rebranded organizations with 30% rise in engagement.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/1006/1006363.png', title: 'WEB ECOSYSTEMS', description: '50+ custom websites with 35% increase in lead capture.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/2620/2620528.png', title: 'CONTENT ENGINE', description: 'AI-enhanced content strategy at scale.' },
    { icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135706.png', title: 'TRIPLED LTV', description: 'Strategic upsells dramatically increasing customer worth.' }
  ];

  return (
    <PageTransition>
      <main ref={containerRef} className="bg-black relative" data-testid="about-page">
        <MarbleCanvas />
        
        {/* HERO */}
        <section className="relative min-h-[150vh] overflow-hidden">
          <motion.div style={{ opacity: heroOpacity }} className="sticky top-0 min-h-screen flex flex-col justify-center items-center px-6">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2 }} className="text-center max-w-6xl relative z-10">
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                <Sparkles className="w-4 h-4 text-white/40" />
                <span className="text-sm text-white/60 uppercase tracking-wider">About Ukiyo</span>
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white leading-[0.85] tracking-tighter mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/40">WE'RE A MARKETING</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white/80 via-white/50 to-white/20">& BRANDING TECH</span>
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

        {/* TWO DIVISIONS */}
        <section className="relative py-32 lg:py-48 liquid-marble">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Brand Development)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">UKIYO PRODUCTIONS</h2>
                <p className="text-white/50 leading-relaxed mb-6">At Ukiyo Productions, we create impactful content that drives real results. We've partnered with leaders like <span className="text-white font-medium">Polaroid, SXSW, Coachella, Wandrd, and Adidas</span>.</p>
                <p className="text-white/50 leading-relaxed">We blend storytelling with strategy to capture attention and drive growth.</p>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(AI Solutions)</span>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">AUTOMATEIQ</h2>
                <p className="text-white/50 leading-relaxed mb-6">We leverage AI-driven automation and data optimizations to help brands work smarter and faster.</p>
                <p className="text-white/50 leading-relaxed">Our technology adapts to the market, keeping you ahead of the competition.</p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ACCOMPLISHMENTS */}
        <section className="relative py-32 lg:py-48">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(What We Accomplish)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">For Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Clients</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {accomplishments.map((item, index) => <AccomplishmentCard key={item.title} {...item} index={index} />)}
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="relative py-32 lg:py-40 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="relative max-w-[1600px] mx-auto px-6 lg:px-12 z-10">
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
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Culture Code)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">What We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Stand For</span></h2>
            </motion.div>
            {cultureCode.map((item, index) => <CultureItem key={item.title} number={index + 1} {...item} />)}
          </div>
        </section>

        {/* TEAM */}
        <section className="relative py-32 lg:py-48">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Team)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Meet the <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Visionaries</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {teamMembers.map((member, index) => <TeamMember key={member.name} member={member} index={index} />)}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          <div className="relative max-w-[1000px] mx-auto px-6 lg:px-12 text-center z-10">
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Get Results, Not Just Vanity</h2>
              <p className="text-lg text-white/50 mb-10">Branding and automation combined. Let's unlock your brand's full potential.</p>
              <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg">
                  <span className="flex items-center gap-3">Get a Free Consultation <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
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
