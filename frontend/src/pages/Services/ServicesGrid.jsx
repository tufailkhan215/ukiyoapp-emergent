import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Target, Palette, Camera, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceItem = ({ icon: Icon, title, subtitle, desc, num, features }) => (
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    className="group relative"
  >
    <div className="relative h-full bg-white/[0.02] border border-white/[0.05] p-8 lg:p-12 overflow-hidden hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500" data-testid={`service-card-${num}`}>
      <span className="absolute -right-4 -top-8 text-[120px] font-bold text-white/[0.02] group-hover:text-white/[0.04] transition-colors duration-700 leading-none select-none">
        {num}
      </span>
      
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 mb-6 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.1] group-hover:border-white/20 transition-all duration-500">
          <Icon className="w-5 h-5 text-white/50 group-hover:text-white/80 transition-colors" />
        </div>
        
        <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-white/40 text-sm font-medium mb-4">{subtitle}</p>
        <p className="text-white/30 text-sm leading-relaxed mb-6">{desc}</p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {features.slice(0, 4).map((f) => (
            <span key={f} className="text-xs text-white/30 px-2 py-1 border border-white/10 rounded-full">{f}</span>
          ))}
        </div>
        
        <Link to="/contact" className="inline-flex items-center gap-2 text-white/50 hover:text-white text-sm font-medium transition-colors group/link">
          <span>Inquire</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
        </Link>
      </div>
    </div>
  </motion.div>
);

const ServicesGrid = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden" data-testid="services-grid">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-white/[0.01] blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px]" />
      </div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Areas of Expertise)</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Our Services</h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ServiceItem
            icon={Sparkles}
            title="Brand Strategy"
            subtitle="Define your edge"
            desc="Position your brand for category leadership with positioning, strategic narrative, and brand architecture."
            num="01"
            features={['Research & Insights', 'Brand Positioning', 'Strategic Narrative', 'Brand Architecture']}
          />
          <ServiceItem
            icon={Zap}
            title="AI Automations"
            subtitle="Streamline operations"
            desc="Intelligent AI solutions that automate tasks, enhance efficiency, and free up your time to focus on growth."
            num="02"
            features={['Workflow Automation', 'AI Chatbots', 'Data Processing', 'Smart Integrations']}
          />
          <ServiceItem
            icon={Palette}
            title="Brand Identity"
            subtitle="Stand out visually"
            desc="Distinctive, scalable design systems that connect strategy to visuals with clarity and impact."
            num="03"
            features={['Visual Identity', 'Design Systems', 'Art Direction', 'Brand Guidelines']}
          />
          <ServiceItem
            icon={Target}
            title="Digital Experience"
            subtitle="Captivate audiences"
            desc="Immersive digital experiences that embody your brand and captivate modern audiences."
            num="04"
            features={['Web Design', 'UI/UX Design', 'Motion Design', 'Interaction Design']}
          />
          <ServiceItem
            icon={Camera}
            title="Content Production"
            subtitle="Visual storytelling"
            desc="High-quality content that tells your brand story and stands out in a crowded digital landscape."
            num="05"
            features={['Brand Photography', 'Video Production', 'Motion Graphics', 'Social Content']}
          />
          <ServiceItem
            icon={TrendingUp}
            title="Growth Marketing"
            subtitle="Data-driven growth"
            desc="Lead generation and marketing strategies that convert prospects into loyal customers."
            num="06"
            features={['Funnel Optimization', 'Email Sequences', 'Analytics', 'Performance Marketing']}
          />
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
