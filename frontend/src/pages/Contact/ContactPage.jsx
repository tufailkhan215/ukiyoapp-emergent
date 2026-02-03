import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Mail, Phone, MapPin, Send, Check, Loader2 } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { companyInfo } from '../../data/mock';

const ContactHero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,50,255,0.15),transparent_60%)]" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/3 left-1/3 w-96 h-96 rounded-full bg-violet-500/10 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-fuchsia-500/10 blur-[100px]"
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 pt-32 pb-20 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-6"
        >
          Get in Touch
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-8"
        >
          Let's create
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            something great
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
        >
          Ready to transform your brand? Book a free consultation and let's discuss how we can help you achieve your goals.
        </motion.p>
      </motion.div>
    </section>
  );
};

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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', budget: '', message: '' });
    }, 3000);
  };

  const budgetOptions = [
    '$5K - $15K',
    '$15K - $50K',
    '$50K - $100K',
    '$100K+'
  ];

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      onSubmit={handleSubmit}
      className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8 lg:p-12"
    >
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Name */}
        <div>
          <label className="block text-white/60 text-sm mb-2">Your Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
            placeholder="John Doe"
          />
        </div>
        
        {/* Email */}
        <div>
          <label className="block text-white/60 text-sm mb-2">Email Address *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
            placeholder="john@company.com"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {/* Company */}
        <div>
          <label className="block text-white/60 text-sm mb-2">Company</label>
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all"
            placeholder="Your Company"
          />
        </div>
        
        {/* Budget */}
        <div>
          <label className="block text-white/60 text-sm mb-2">Project Budget</label>
          <select
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all appearance-none cursor-pointer"
          >
            <option value="" className="bg-black">Select budget range</option>
            {budgetOptions.map(option => (
              <option key={option} value={option} className="bg-black">{option}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="mb-8">
        <label className="block text-white/60 text-sm mb-2">Project Details *</label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20 transition-all resize-none"
          placeholder="Tell us about your project, goals, and timeline..."
        />
      </div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        disabled={isSubmitting || isSubmitted}
        whileHover={{ scale: isSubmitting || isSubmitted ? 1 : 1.02 }}
        whileTap={{ scale: isSubmitting || isSubmitted ? 1 : 0.98 }}
        className={`w-full py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
          isSubmitted
            ? 'bg-green-500 text-white'
            : 'bg-white text-black hover:bg-violet-500 hover:text-white'
        }`}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Sending...
          </>
        ) : isSubmitted ? (
          <>
            <Check className="w-5 h-5" />
            Message Sent!
          </>
        ) : (
          <>
            Send Message
            <Send className="w-5 h-5" />
          </>
        )}
      </motion.button>
    </motion.form>
  );
};

const ContactInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="lg:pl-12"
    >
      <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
      
      <div className="space-y-6 mb-12">
        <a
          href={`mailto:${companyInfo.email}`}
          className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-violet-500/30 transition-colors group"
        >
          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
            <Mail className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <p className="text-white/50 text-sm">Email</p>
            <p className="text-white font-medium group-hover:text-violet-400 transition-colors">{companyInfo.email}</p>
          </div>
        </a>
        
        <a
          href={`tel:${companyInfo.phone}`}
          className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-violet-500/30 transition-colors group"
        >
          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
            <Phone className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <p className="text-white/50 text-sm">Phone</p>
            <p className="text-white font-medium group-hover:text-violet-400 transition-colors">{companyInfo.phone}</p>
          </div>
        </a>
      </div>

      <h4 className="text-lg font-semibold text-white mb-6">Our Offices</h4>
      <div className="space-y-4">
        {companyInfo.locations.map((location, index) => (
          <motion.div
            key={location.city}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl"
          >
            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-white/60" />
            </div>
            <div>
              <p className="text-white font-medium">{location.city}</p>
              <p className="text-white/50 text-sm">{location.country}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Links */}
      <div className="mt-12 pt-12 border-t border-white/10">
        <h4 className="text-lg font-semibold text-white mb-6">Quick Actions</h4>
        <div className="space-y-3">
          <a
            href="https://tidycal.com/salesautomateiq"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-violet-500/10 border border-violet-500/20 rounded-2xl hover:bg-violet-500/20 transition-colors group"
          >
            <span className="text-white font-medium">Book Free Consultation</span>
            <ArrowUpRight className="w-5 h-5 text-violet-400 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const ContactPage = () => {
  return (
    <PageTransition>
      <main className="bg-black min-h-screen">
        <ContactHero />
        
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
              <div className="lg:col-span-2">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ContactPage;