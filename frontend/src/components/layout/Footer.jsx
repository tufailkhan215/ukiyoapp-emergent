import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#fafafa]">
      {/* CTA Section */}
      <section className="relative py-32 lg:py-48 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.02),transparent_70%)]" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-10">
              (Ready to Rally Around Your Big Idea?)
            </span>
            
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-black leading-[1.05] mb-10">
              Let's create
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">
                something great
              </span>
            </h2>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 px-10 py-5 bg-black text-white rounded-full font-semibold text-lg hover:bg-black/80 transition-colors"
              >
                Book a Discovery Call
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="border-t border-black/[0.05] bg-white">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-8">
                <span className="text-3xl font-bold text-black tracking-tighter">UKIYO</span>
                <span className="block text-[10px] text-black/30 tracking-[0.4em] mt-1">PRODUCTIONS</span>
              </Link>
              <p className="text-black/50 text-sm leading-relaxed mb-8 max-w-xs">
                Creative branding & content activation for better engagement. We create exceptional brand experiences.
              </p>
              <div className="flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black/[0.03] border border-black/[0.05] flex items-center justify-center text-black/40 hover:text-black hover:bg-black/[0.08] transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black/[0.03] border border-black/[0.05] flex items-center justify-center text-black/40 hover:text-black hover:bg-black/[0.08] transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black/[0.03] border border-black/[0.05] flex items-center justify-center text-black/40 hover:text-black hover:bg-black/[0.08] transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black/[0.03] border border-black/[0.05] flex items-center justify-center text-black/40 hover:text-black hover:bg-black/[0.08] transition-all">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-[10px] text-black/40 font-medium tracking-[0.3em] uppercase mb-6">Services</h4>
              <ul className="space-y-4">
                <li><Link to="/services" className="text-black/50 hover:text-black text-sm transition-colors">Brand Strategy</Link></li>
                <li><Link to="/services" className="text-black/50 hover:text-black text-sm transition-colors">AI Automations</Link></li>
                <li><Link to="/services" className="text-black/50 hover:text-black text-sm transition-colors">Brand Identity</Link></li>
                <li><Link to="/services" className="text-black/50 hover:text-black text-sm transition-colors">Digital Experience</Link></li>
                <li><Link to="/services" className="text-black/50 hover:text-black text-sm transition-colors">Content Production</Link></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-[10px] text-black/40 font-medium tracking-[0.3em] uppercase mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-black/50 hover:text-black text-sm transition-colors">About Us</Link></li>
                <li><Link to="/work" className="text-black/50 hover:text-black text-sm transition-colors">Our Work</Link></li>
                <li><Link to="/blog" className="text-black/50 hover:text-black text-sm transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="text-black/50 hover:text-black text-sm transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="text-[10px] text-black/40 font-medium tracking-[0.3em] uppercase mb-6">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:hello@ukiyoprod.com" className="text-black/50 hover:text-black text-sm transition-colors inline-flex items-center gap-2">
                    <Mail className="w-4 h-4" /> hello@ukiyoprod.com
                  </a>
                </li>
                <li className="text-black/40 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Los Angeles, USA
                </li>
                <li className="text-black/40 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> New York, USA
                </li>
                <li className="text-black/40 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Tokyo, Japan
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-black/[0.05] bg-white">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-black/30 text-sm">
              © {currentYear} Ukiyo Productions. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <Link to="/privacy" className="text-black/30 hover:text-black text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-black/30 hover:text-black text-sm transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
