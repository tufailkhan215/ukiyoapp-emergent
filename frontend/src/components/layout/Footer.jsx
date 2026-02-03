import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube, Mail, MapPin } from 'lucide-react';
import { footerLinks, companyInfo } from '../../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-white/10">
      {/* CTA Section */}
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
            >
              Ready to
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                transform
              </span>
              <br />
              your brand?
            </motion.h2>
          </div>
          <div className="lg:text-right">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg text-white/60 mb-8 max-w-md lg:ml-auto"
            >
              Let's create something extraordinary together. Book a free consultation.
            </motion.p>
            <Link to="/contact">
              <button className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-lg font-semibold hover:bg-violet-500 hover:text-white transition-colors duration-300">
                Book Free Consultation
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block mb-6">
                <span className="text-3xl font-bold text-white tracking-tighter">UKIYO</span>
                <span className="block text-xs text-white/40 tracking-widest mt-1">PRODUCTIONS</span>
              </Link>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Creative branding & content activation for better engagement.
              </p>
              <div className="flex items-center gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors">
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Services</h4>
              <ul className="space-y-4">
                <li><Link to="/services#social" className="text-white/50 hover:text-white text-sm transition-colors">Social Media Management</Link></li>
                <li><Link to="/services#ai" className="text-white/50 hover:text-white text-sm transition-colors">AI Automations</Link></li>
                <li><Link to="/services#leads" className="text-white/50 hover:text-white text-sm transition-colors">Lead Generation</Link></li>
                <li><Link to="/services#web" className="text-white/50 hover:text-white text-sm transition-colors">Website Design</Link></li>
                <li><Link to="/services#media" className="text-white/50 hover:text-white text-sm transition-colors">Photo & Video</Link></li>
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Company</h4>
              <ul className="space-y-4">
                <li><Link to="/about" className="text-white/50 hover:text-white text-sm transition-colors">About Us</Link></li>
                <li><Link to="/work" className="text-white/50 hover:text-white text-sm transition-colors">Our Work</Link></li>
                <li><Link to="/blog" className="text-white/50 hover:text-white text-sm transition-colors">Blog</Link></li>
                <li><Link to="/contact" className="text-white/50 hover:text-white text-sm transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:hello@ukiyoprod.com" className="text-white/50 hover:text-white text-sm transition-colors inline-flex items-center gap-2">
                    <Mail className="w-4 h-4" /> hello@ukiyoprod.com
                  </a>
                </li>
                <li className="text-white/50 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Los Angeles, USA
                </li>
                <li className="text-white/50 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> New York, USA
                </li>
                <li className="text-white/50 text-sm flex items-center gap-2">
                  <MapPin className="w-4 h-4" /> Tokyo, Japan
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/40 text-sm">
              © {currentYear} Ukiyo Productions. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-white/40 hover:text-white text-sm transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="text-white/40 hover:text-white text-sm transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;