import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    number: '01',
    title: 'Brand Strategy',
    subtitle: 'Define your edge and steer your company into the future',
    description: 'Define your edge and steer your company into the future with positioning that clearly defines who you are, what you do, why you matter, and how you\'ll win.',
    features: ['Research & Insights', 'Brand Positioning', 'Strategic Workshops', 'Vision & Purpose', 'Strategic Narrative', 'Brand Architecture'],
  },
  {
    number: '02',
    title: 'AI Automations',
    subtitle: 'Streamline your operations with intelligent solutions',
    description: 'Operationalize your brand and rally your people with AI-powered tools and automation strategies that embed efficiency into your organization.',
    features: ['Workflow Automation', 'AI Chatbots', 'Data Processing', 'Smart Integrations', 'Process Optimization', 'Custom AI Solutions'],
  },
  {
    number: '03',
    title: 'Brand Identity',
    subtitle: 'Bring your brand to life with adaptable design systems',
    description: 'Bring your brand to life with adaptable, scalable design systems that connect strategy to visuals with clarity and impact.',
    features: ['Verbal Identity & Naming', 'Visual Identity', 'Design Systems', 'Art Direction', 'Visual Assets', 'Brand Guidelines'],
  },
  {
    number: '04',
    title: 'Digital Experience',
    subtitle: 'Cutting-edge brand and digital experiences',
    description: 'Cutting-edge brand and digital experiences to captivate modern audiences in a fast-paced world.',
    features: ['Web Design', 'UI/UX Design', 'Motion Design', 'Product Design', 'Interaction Design', 'Design Innovation'],
  },
  {
    number: '05',
    title: 'Content Production',
    subtitle: 'Visual storytelling that resonates',
    description: 'Creating visuals that tell your brand\'s story and resonate with your audience—high-quality content that stands out in a crowded digital landscape.',
    features: ['Brand Photography', 'Video Production', 'Motion Graphics', 'Post-Production', 'Social Content', 'Campaign Assets'],
  },
  {
    number: '06',
    title: 'Growth Marketing',
    subtitle: 'Data-driven strategies for sustainable growth',
    description: 'Data-driven lead generation and marketing strategies that identify, attract, and nurture high-quality prospects—turning cold leads into loyal customers.',
    features: ['Funnel Optimization', 'Email Sequences', 'CRM Integration', 'A/B Testing', 'Analytics & Reporting', 'Performance Marketing'],
  },
];

const ServiceCard = ({ service, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-500">
        {/* Background Number */}
        <span className="absolute top-10 right-10 text-[120px] font-bold text-white/[0.02] group-hover:text-white/[0.04] transition-colors leading-none">
          {service.number}
        </span>

        <div className="relative z-10 p-10 lg:p-14">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <span className="text-sm font-medium text-white/30 tracking-wider">
              {service.number}
            </span>
            <Link to="/contact">
              <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-5 h-5 text-white/50" />
              </div>
            </Link>
          </div>

          {/* Content */}
          <h3 className="text-3xl lg:text-4xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
            {service.title}
          </h3>
          <p className="text-white/40 font-medium mb-6">
            {service.subtitle}
          </p>
          <p className="text-white/40 leading-relaxed mb-10">
            {service.description}
          </p>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {service.features.map((feature, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-sm text-white/50">{feature}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <Link to="/contact">
            <span className="inline-flex items-center gap-2 text-white/50 group-hover:text-white transition-colors">
              <span className="text-sm font-medium">Inquire now</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

const ServicesGrid = () => {
  return (
    <section className="relative py-32 lg:py-48 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-white/[0.015] blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-white/[0.015] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
            (Areas of Expertise)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Our Services
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-2">
          {services.map((service, index) => (
            <ServiceCard key={service.number} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;