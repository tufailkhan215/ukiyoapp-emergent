import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../../data/mock';

const ContactInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="lg:pl-12"
    >
      <h3 className="text-2xl font-bold text-white mb-8">Contact Information</h3>
      
      <div className="space-y-6 mb-12">
        <a
          href="mailto:hello@ukiyoprod.com"
          className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-violet-500/30 transition-colors group"
        >
          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
            <Mail className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <p className="text-white/50 text-sm">Email</p>
            <p className="text-white font-medium group-hover:text-violet-400 transition-colors">hello@ukiyoprod.com</p>
          </div>
        </a>
        
        <a
          href="tel:+15551234567"
          className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-violet-500/30 transition-colors group"
        >
          <div className="w-12 h-12 rounded-full bg-violet-500/10 flex items-center justify-center">
            <Phone className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <p className="text-white/50 text-sm">Phone</p>
            <p className="text-white font-medium group-hover:text-violet-400 transition-colors">+1 (555) 123-4567</p>
          </div>
        </a>
      </div>

      <h4 className="text-lg font-semibold text-white mb-6">Our Offices</h4>
      <div className="space-y-4">
        <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white/60" />
          </div>
          <div>
            <p className="text-white font-medium">Los Angeles</p>
            <p className="text-white/50 text-sm">USA</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white/60" />
          </div>
          <div>
            <p className="text-white font-medium">New York</p>
            <p className="text-white/50 text-sm">USA</p>
          </div>
        </div>
        <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl">
          <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
            <MapPin className="w-4 h-4 text-white/60" />
          </div>
          <div>
            <p className="text-white font-medium">Tokyo</p>
            <p className="text-white/50 text-sm">Japan</p>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-12 border-t border-white/10">
        <h4 className="text-lg font-semibold text-white mb-6">Quick Actions</h4>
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
    </motion.div>
  );
};

export default ContactInfo;