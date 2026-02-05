import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Clock, MessageSquare, Zap, Users, Globe, CheckCircle, ArrowRight, Sparkles, Calendar, FileText } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import TrustedBySection from '../Home/TrustedBySection';
import { AnimatedCounter } from '../../components/common/CinematicEffects';
import { useSectionContent } from '../../context/PageContentContext';

// Load TidyCal script
const useTidyCal = () => {
  useEffect(() => {
    const existingScript = document.querySelector('script[src="https://asset-tidycal.b-cdn.net/js/embed.js"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://asset-tidycal.b-cdn.net/js/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);
};

// ================== PARTICLE FIELD BACKGROUND ==================
const ParticleBackground = () => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];
    let mouseX = 0;
    let mouseY = 0;
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };
    
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          radius: Math.random() * 2 + 1,
          opacity: Math.random() * 0.4 + 0.1
        });
      }
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const animate = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.03)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        // Mouse repulsion
        const dx = mouseX - p.x;
        const dy = mouseY - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          p.vx -= dx * 0.00005;
          p.vy -= dy * 0.00005;
        }
        
        p.x += p.vx;
        p.y += p.vy;
        
        // Wrap around
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        // Draw particle - grayscale
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.opacity * 0.6})`;
        ctx.fill();
        
        // Draw connections - grayscale
        particles.slice(i + 1).forEach(p2 => {
          const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - d / 120)})`;
            ctx.stroke();
          }
        });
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

// ================== STAT CARD ==================
const StatCard = ({ value, suffix = '', label, icon: Icon, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay }}
      className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10"
    >
      <Icon className="w-8 h-8 text-white/60 mx-auto mb-4" />
      <div className="text-3xl font-black text-white mb-1">
        <AnimatedCounter end={value} suffix={suffix} duration={2} />
      </div>
      <div className="text-white/40 text-sm">{label}</div>
    </motion.div>
  );
};

// ================== SERVICE CARD ==================
const ServiceCard = ({ icon: Icon, title, description, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group"
  >
    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-300 h-full">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
      <p className="text-white/50 text-sm">{description}</p>
    </div>
  </motion.div>
);

// ================== CONTACT FORM ==================
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`New Inquiry from ${formData.name} - ${formData.company || 'Website'}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Company: ${formData.company || 'N/A'}\n` +
      `Budget: ${formData.budget || 'Not specified'}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Open mailto link
    window.location.href = `mailto:hello.ukiyoprod@gmail.com?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };
  
  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center p-12 rounded-2xl bg-white/[0.02] border border-white/10"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-6">
          <Send className="w-8 h-8 text-emerald-400" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Email Client Opened!</h3>
        <p className="text-white/50 mb-6">Please send the email from your email client to complete your inquiry.</p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-white/50 hover:text-white underline text-sm"
        >
          Submit another inquiry
        </button>
      </motion.div>
    );
  }
  
  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white/60 text-sm mb-2">Your Name *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full px-4 py-4 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none transition-colors"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label className="block text-white/60 text-sm mb-2">Email Address *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-4 py-4 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none transition-colors"
            placeholder="john@company.com"
          />
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white/60 text-sm mb-2">Company</label>
          <input
            type="text"
            value={formData.company}
            onChange={(e) => setFormData({...formData, company: e.target.value})}
            className="w-full px-4 py-4 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none transition-colors"
            placeholder="Your Company"
          />
        </div>
        <div>
          <label className="block text-white/60 text-sm mb-2">Budget Range</label>
          <select
            value={formData.budget}
            onChange={(e) => setFormData({...formData, budget: e.target.value})}
            className="w-full px-4 py-4 rounded-xl bg-white/[0.02] border border-white/10 text-white focus:border-white/30 focus:outline-none transition-colors appearance-none"
          >
            <option value="" className="bg-black">Select budget</option>
            <option value="5k-10k" className="bg-black">$5,000 - $10,000</option>
            <option value="10k-25k" className="bg-black">$10,000 - $25,000</option>
            <option value="25k-50k" className="bg-black">$25,000 - $50,000</option>
            <option value="50k+" className="bg-black">$50,000+</option>
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-white/60 text-sm mb-2">Tell us about your project *</label>
        <textarea
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full px-4 py-4 rounded-xl bg-white/[0.02] border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none transition-colors resize-none"
          placeholder="Describe your project goals, timeline, and any specific requirements..."
        />
      </div>
      
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-4 rounded-xl bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors disabled:opacity-50"
      >
        {isSubmitting ? (
          <>Processing...</>
        ) : (
          <>
            <Send className="w-5 h-5" />
            Send Message
          </>
        )}
      </motion.button>
    </motion.form>
  );
};

// ================== CONTACT INFO ==================
const ContactInfo = () => (
  <motion.div
    initial={{ opacity: 0, x: 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="space-y-8"
  >
    {/* Quick Response */}
    <div className="p-6 rounded-2xl bg-gradient-to-br from-white/5 to-gray-500/5 border border-white/10">
      <div className="flex items-center gap-3 mb-4">
        <Zap className="w-6 h-6 text-white/60" />
        <span className="text-white font-semibold">Quick Response Guaranteed</span>
      </div>
      <p className="text-white/50 text-sm">We respond to all inquiries within 24 hours. Most requests are answered same-day.</p>
    </div>
    
    {/* Contact Details */}
    <div className="space-y-4">
      <a href="mailto:hello.ukiyoprod@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors group">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          <Mail className="w-5 h-5 text-white/60" />
        </div>
        <div>
          <div className="text-white/40 text-xs uppercase tracking-wider">Email</div>
          <div className="text-white group-hover:text-gray-300 transition-colors">hello.ukiyoprod@gmail.com</div>
        </div>
      </a>
      
      <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          <MapPin className="w-5 h-5 text-white/60" />
        </div>
        <div>
          <div className="text-white/40 text-xs uppercase tracking-wider">Location</div>
          <div className="text-white">Nevada County, California</div>
        </div>
      </div>
      
      <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          <Clock className="w-5 h-5 text-white/60" />
        </div>
        <div>
          <div className="text-white/40 text-xs uppercase tracking-wider">Hours</div>
          <div className="text-white">Mon - Fri: 9AM - 6PM PST</div>
        </div>
      </div>
    </div>
    
    {/* Social proof */}
    <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
      <div className="flex items-center gap-2 mb-4">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="w-5 h-5 text-white fill-current" viewBox="0 0 20 20">
            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
          </svg>
        ))}
      </div>
      <p className="text-white/70 text-sm italic mb-2">"Working with Ukiyo transformed our brand. The results exceeded every expectation."</p>
      <p className="text-white/40 text-xs">— Sarah K., CEO at TechStart</p>
    </div>
  </motion.div>
);

// ================== MAIN COMPONENT ==================
const ContactPage = () => {
  // Load TidyCal embed script
  useTidyCal();
  
  // Get CMS content
  const { fields: heroFields } = useSectionContent('contact', 'hero');
  const { fields: contactFields } = useSectionContent('contact', 'contact_info');
  const { fields: bookingFields } = useSectionContent('contact', 'booking');
  
  // Content from CMS or defaults
  const heroContent = {
    headline: heroFields.headline || 'START YOUR TRANSFORMATION',
    subheadline: heroFields.subheadline || 'Ready to elevate your brand? Tell us about your project and let\'s create something extraordinary together.',
  };
  
  const contactInfo = {
    email: contactFields.email || 'hello.ukiyoprod@gmail.com',
    location: contactFields.location || 'Nevada County, California',
    hours: contactFields.hours || 'Mon - Fri: 9AM - 6PM PST',
    responseTime: contactFields.response_time || 'We respond to all inquiries within 24 hours.',
  };
  
  const bookingConfig = {
    title: bookingFields.title || 'Prefer to Talk?',
    description: bookingFields.description || 'Schedule a free 30-minute consultation to discuss your project goals.',
    tidycalPath: bookingFields.tidycal_path || 'salesautomateiq/consultation',
  };
  
  const services = [
    { icon: Globe, title: 'Brand Strategy', description: 'Comprehensive brand development from positioning to visual identity.', color: 'from-white to-gray-400' },
    { icon: Zap, title: 'AI Automation', description: 'Custom workflows and AI solutions to scale your operations.', color: 'from-gray-300 to-gray-500' },
    { icon: FileText, title: 'Content Production', description: 'High-impact content from photography to full video production.', color: 'from-gray-200 to-gray-400' },
    { icon: Users, title: 'Growth Marketing', description: 'Data-driven campaigns that drive real business results.', color: 'from-white to-gray-300' }
  ];
  
  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="contact-page">
        <ParticleBackground />
        
        {/* HERO */}
        <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/5 mb-6"
              >
                <MessageSquare className="w-4 h-4 text-white/60" />
                <span className="text-sm text-white/60">Let's Talk</span>
              </motion.div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[0.9] tracking-tight mb-6">
                <span className="block">START YOUR</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-white">TRANSFORMATION</span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/50">
                Ready to elevate your brand? Tell us about your project and let's create something extraordinary together.
              </p>
            </motion.div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
              <StatCard value={24} suffix="hr" label="Response Time" icon={Clock} delay={0} />
              <StatCard value={98} suffix="%" label="Client Satisfaction" icon={CheckCircle} delay={0.1} />
              <StatCard value={150} suffix="+" label="Projects Delivered" icon={FileText} delay={0.2} />
              <StatCard value={50} suffix="M+" label="Revenue Generated" icon={Zap} delay={0.3} />
            </div>
          </div>
        </section>

        {/* SERVICES WE OFFER */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(How We Can Help)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Our Services</h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, i) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT FORM SECTION */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
              <div className="lg:col-span-3">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-8"
                >
                  <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Get In Touch)</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Send Us a Message</h2>
                  <p className="text-white/50">Fill out the form below and we'll get back to you within 24 hours.</p>
                </motion.div>
                <ContactForm />
              </div>
              <div className="lg:col-span-2">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>

        {/* TIDYCAL BOOKING SECTION */}
        <section className="relative py-16 lg:py-24" data-testid="booking-section">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1000px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <Calendar className="w-12 h-12 text-white/60 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">Prefer to Talk?</h3>
              <p className="text-white/50 mb-8 max-w-lg mx-auto">
                Schedule a free 30-minute consultation to discuss your project goals and how we can help bring your vision to life.
              </p>
            </motion.div>
            
            {/* TidyCal Embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden bg-white/[0.02] border border-white/10 p-4"
              data-testid="tidycal-container"
            >
              <div 
                className="tidycal-embed" 
                data-path="salesautomateiq/consultation"
                style={{ minHeight: '600px' }}
              />
            </motion.div>
          </div>
        </section>

        {/* TRUSTED BY */}
        <TrustedBySection />
      </main>
    </PageTransition>
  );
};

export default ContactPage;
