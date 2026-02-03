import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Target, Palette, Camera, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceCard = ({ icon: Icon, title, subtitle, desc, num }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.8 }}
    className="group"
  >
    <Link to="/services" className="block h-full">
      <div className="relative h-full bg-white border border-black/[0.05] p-7 lg:p-9 overflow-hidden hover:bg-black/[0.01] hover:border-black/10 transition-all duration-500 shadow-sm hover:shadow-md">
        <span className="absolute -right-3 -top-6 text-[100px] font-bold text-black/[0.02] group-hover:text-black/[0.04] transition-colors duration-500 leading-none select-none">
          {num}
        </span>
        
        <div className="absolute inset-0 bg-gradient-to-br from-black/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div className="relative z-10">
          <div className="w-11 h-11 mb-6 rounded-full bg-black/[0.03] border border-black/10 flex items-center justify-center group-hover:bg-black/[0.06] group-hover:border-black/20 transition-all duration-500">
            <Icon className="w-5 h-5 text-black/40 group-hover:text-black/70 transition-colors" />
          </div>
          
          <h3 className="text-xl lg:text-2xl font-bold text-black mb-2">{title}</h3>
          <p className="text-black/50 text-sm mb-3">{subtitle}</p>
          <p className="text-black/40 text-sm leading-relaxed mb-6">{desc}</p>
          
          <span className="inline-flex items-center gap-2 text-black/40 group-hover:text-black/70 text-sm transition-colors">
            <span>Explore</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </span>
        </div>
      </div>
    </Link>
  </motion.div>
);

const ServicesSection = () => {
  return (
    <section className="relative py-28 lg:py-40 bg-[#fafafa] overflow-hidden" data-testid="services-section">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[700px] h-[700px] rounded-full bg-black/[0.01] blur-[180px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-black/[0.01] blur-[140px]" />
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-5"
            >
              (What We Do)
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-[1.05]"
            >
              Services that
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">
                drive growth
              </span>
            </motion.h2>
          </div>

          <div className="lg:pt-12">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base text-black/50 leading-relaxed mb-6"
            >
              We work with founders, CEOs, and leadership teams to shape defining ideas
              and build the strategy and systems that carry them through growth.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link to="/services" className="group inline-flex items-center gap-2 text-black font-medium hover:text-black/70 transition-colors">
                Explore all services
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ServiceCard icon={Sparkles} title="Brand Strategy" subtitle="Define your edge" desc="Position your brand for category leadership with strategic foundations." num="01" />
          <ServiceCard icon={Zap} title="AI Automations" subtitle="Scale intelligently" desc="Streamline operations with cutting-edge AI-powered solutions." num="02" />
          <ServiceCard icon={Target} title="Lead Generation" subtitle="Grow consistently" desc="Data-driven strategies that convert prospects into customers." num="03" />
          <ServiceCard icon={Palette} title="Brand Identity" subtitle="Stand out visually" desc="Distinctive visual systems that capture your brand essence." num="04" />
          <ServiceCard icon={Camera} title="Content Production" subtitle="Tell your story" desc="High-quality content that resonates with modern audiences." num="05" />
          <ServiceCard icon={TrendingUp} title="Growth Marketing" subtitle="Accelerate results" desc="Performance marketing that drives measurable business growth." num="06" />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
