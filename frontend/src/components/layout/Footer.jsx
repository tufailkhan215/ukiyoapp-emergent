import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Instagram, Linkedin, Twitter, Youtube, Mail, MapPin } from 'lucide-react';
import { footerLinks, companyInfo } from '../../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialIcons = {
    Instagram: Instagram,
    LinkedIn: Linkedin,
    Twitter: Twitter,
    YouTube: Youtube
  };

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
              transition={{ duration: 0.8 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1]"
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
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/60 mb-8 max-w-md lg:ml-auto"
            >
              Let's create something extraordinary together. Book a free consultation and discover how we can elevate your brand.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full text-lg font-semibold hover:bg-violet-500 hover:text-white transition-colors duration-300"
                >
                  Book Free Consultation
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>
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
                <span className="block text-xs text-white/40 tracking-[0.3em] mt-1">PRODUCTIONS</span>
              </Link>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                Creative branding & content activation for better engagement. We create exceptional brand experiences through strategy and creativity.
              </p>
              <div className="flex items-center gap-4">
                {footerLinks.social.map((item) => {
                  const Icon = socialIcons[item.name];
                  return (
                    <motion.a
                      key={item.name}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 hover:border-white/20 transition-colors"
                    >
                      {Icon && <Icon className="w-4 h-4" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Services Column */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Services</h4>
              <ul className="space-y-4">
                {footerLinks.services.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-white/50 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                    >
                      {item.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company Column */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Company</h4>
              <ul className="space-y-4">
                {footerLinks.company.map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.path}
                      className="text-white/50 hover:text-white text-sm transition-colors inline-flex items-center gap-1 group"
                    >
                      {item.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="text-white font-semibold mb-6 text-sm tracking-wider uppercase">Contact</h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${companyInfo.email}`}
                    className="text-white/50 hover:text-white text-sm transition-colors inline-flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {companyInfo.email}
                  </a>
                </li>
                {companyInfo.locations.map((loc) => (
                  <li key={loc.city} className="text-white/50 text-sm flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {loc.city}, {loc.country}
                  </li>
                ))}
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
              <Link to="/privacy" className="text-white/40 hover:text-white text-sm transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-white/40 hover:text-white text-sm transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;