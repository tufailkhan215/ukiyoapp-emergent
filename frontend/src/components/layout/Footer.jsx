import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube, Mail, MapPin, Settings } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  
  // Pages that have their own CTA section - don't show footer CTA
  const pagesWithOwnCTA = [
    '/services/',
    '/work',
    '/membership',
    '/shop/',
    '/contact'
  ];
  
  // Check if current page has its own CTA
  const hasOwnCTA = pagesWithOwnCTA.some(path => 
    location.pathname.startsWith(path) || location.pathname === path
  );

  return (
    <footer className="bg-black relative z-50" data-testid="site-footer">
      {/* CTA Section - Only show if page doesn't have its own */}
      {!hasOwnCTA && (
        <section className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          </div>

          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-10">
                (Ready to Rally Around Your Big Idea?)
              </span>
              
              <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[1.05] mb-10">
                Let's create
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                  something great
                </span>
              </h2>

              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3 px-10 py-5 bg-white text-black rounded-full font-semibold text-lg hover:bg-gray-200 transition-colors"
                >
                  Book a Discovery Call
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Main Footer - Always shown */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-8">
                <span className="text-3xl font-bold text-white tracking-tighter">UKIYO</span>
                <span className="block text-[10px] text-white/30 tracking-[0.4em] mt-1">PRODUCTIONS</span>
              </Link>
              <p className="text-white/40 text-sm leading-relaxed mb-8 max-w-xs">
                Creative branding & content activation for better engagement. We create exceptional brand experiences.
              </p>
              <div className="flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-[10px] text-white/40 font-medium tracking-[0.3em] uppercase mb-6">Services</h4>
              <ul className="space-y-4">
                <li><Link to="/services/company-agent-builder" className="text-white/50 hover:text-white text-sm transition-colors">Brand Strategy</Link></li>
                <li><Link to="/services/ai-revenue-concierge" className="text-white/50 hover:text-white text-sm transition-colors">AI Automations</Link></li>
                <li><Link to="/services/graphic-design" className="text-white/50 hover:text-white text-sm transition-colors">Brand Identity</Link></li>
                <li><Link to="/services/web-development" className="text-white/50 hover:text-white text-sm transition-colors">Digital Experience</Link></li>
                <li><Link to="/services/monthly-content-calendar" className="text-white/50 hover:text-white text-sm transition-colors">Content Production</Link></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-[10px] text-white/40 font-medium tracking-[0.3em] uppercase mb-6">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-white/50 hover:text-white text-sm transition-colors">About Us</Link></li>
                <li><Link to="/work" className="text-white/50 hover:text-white text-sm transition-colors">Our Work</Link></li>
                <li><Link to="/gallery" className="text-white/50 hover:text-white text-sm transition-colors">Gallery</Link></li>
                <li><Link to="/membership" className="text-white/50 hover:text-white text-sm transition-colors">Membership</Link></li>
                <li><Link to="/contact" className="text-white/50 hover:text-white text-sm transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Shop Column */}
            <div>
              <h4 className="text-[10px] text-white/40 font-medium tracking-[0.3em] uppercase mb-6">Shop</h4>
              <ul className="space-y-4">
                <li><Link to="/shop/automation-templates" className="text-white/50 hover:text-white text-sm transition-colors">Automation Templates</Link></li>
                <li><Link to="/shop/courses" className="text-white/50 hover:text-white text-sm transition-colors">Courses</Link></li>
                <li><Link to="/shop/ai-agents" className="text-white/50 hover:text-white text-sm transition-colors">AI Agents</Link></li>
                <li><Link to="/shop/shopify-sections" className="text-white/50 hover:text-white text-sm transition-colors">Shopify Sections</Link></li>
              </ul>
              
              <h4 className="text-[10px] text-white/40 font-medium tracking-[0.3em] uppercase mb-4 mt-8">Contact</h4>
              <ul className="space-y-3">
                <li>
                  <a href="mailto:hello.ukiyoprod@gmail.com" className="text-white/50 hover:text-white text-sm transition-colors inline-flex items-center gap-2">
                    <Mail className="w-4 h-4" /> hello.ukiyoprod@gmail.com
                  </a>
                </li>
                <li className="text-white/40 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Los Angeles, CA
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/[0.05]">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              © {currentYear} Ukiyo Productions. All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <Link to="/privacy" className="text-white/30 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-white/30 hover:text-white text-sm transition-colors">Terms of Service</Link>
              <Link to="/admin" className="text-white/30 hover:text-white text-sm transition-colors flex items-center gap-1.5" data-testid="admin-link">
                <Settings className="w-3.5 h-3.5" />
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
