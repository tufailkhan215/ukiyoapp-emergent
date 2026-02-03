import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Target, Palette, Camera, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 1, icon: Sparkles, title: 'Brand Strategy', subtitle: 'Define your edge and steer your company into the future',
    desc: 'Position your brand for category leadership with positioning, strategic narrative, and brand architecture that clearly defines who you are, what you do, and why you matter.',
    features: ['Research & Insights', 'Brand Positioning', 'Strategic Workshops', 'Vision & Purpose', 'Strategic Narrative', 'Brand Architecture']
  },
  {
    id: 2, icon: Zap, title: 'AI Automations', subtitle: 'Streamline your operations with intelligent solutions',
    desc: 'Operationalize your brand and rally your people with AI-powered tools and automation strategies that embed efficiency into every facet of your organization.',
    features: ['Workflow Automation', 'AI Chatbots', 'Data Processing', 'Smart Integrations', 'Process Optimization', 'Custom AI Solutions']
  },
  {
    id: 3, icon: Palette, title: 'Brand Identity', subtitle: 'Bring your brand to life with adaptable design systems',
    desc: 'Distinctive, scalable design systems that connect strategy to visuals with clarity and impact across every touchpoint.',
    features: ['Verbal Identity & Naming', 'Visual Identity', 'Design Systems', 'Art Direction', 'Visual Assets', 'Brand Guidelines']
  },
  {
    id: 4, icon: Target, title: 'Digital Experience', subtitle: 'Cutting-edge brand and digital experiences',
    desc: 'Captivate modern audiences in a fast-paced world with immersive digital experiences that embody your brand.',
    features: ['Web Design', 'UI/UX Design', 'Motion Design', 'Product Design', 'Interaction Design', 'Design Innovation']
  },
  {
    id: 5, icon: Camera, title: 'Content Production', subtitle: 'Visual storytelling that resonates',
    desc: 'High-quality content that tells your brand story and stands out in a crowded digital landscape.',
    features: ['Brand Photography', 'Video Production', 'Motion Graphics', 'Post-Production', 'Social Content', 'Campaign Assets']
  },
  {
    id: 6, icon: TrendingUp, title: 'Growth Marketing', subtitle: 'Data-driven strategies for sustainable growth',
    desc: 'Lead generation and marketing strategies that identify, attract, and nurture prospects into loyal customers.',
    features: ['Funnel Optimization', 'Email Sequences', 'CRM Integration', 'A/B Testing', 'Analytics & Reporting', 'Performance Marketing']
  }
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10%' });
  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100, rotateX: -10 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="relative h-full bg-white/[0.015] border border-white/[0.05] p-10 lg:p-14 overflow-hidden hover:bg-white/[0.03] hover:border-white/10 transition-all duration-700">
        {/* Background number */}
        <span className="absolute -right-6 -top-10 text-[160px] font-bold text-white/[0.02] group-hover:text-white/[0.04] transition-colors duration-700 leading-none">
          0{service.id}
        </span>

        {/* Hover gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between mb-8">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-14 h-14 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.08] group-hover:border-white/20 transition-all duration-500"
            >
              <Icon className="w-6 h-6 text-white/40 group-hover:text-white/70 transition-colors" />
            </motion.div>
            <span className="text-sm font-medium text-white/20">0{service.id}</span>
          </div>

          {/* Content */}
          <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3 group-hover:text-gray-100 transition-colors">
            {service.title}
          </h3>
          <p className="text-white/40 font-medium mb-5">{service.subtitle}</p>
          <p className="text-white/30 leading-relaxed mb-8">{service.desc}</p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 mb-10">
            {service.features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                className="flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-sm text-white/40">{f}</span>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <Link to="/contact">
            <span className="inline-flex items-center gap-2 text-white/40 group-hover:text-white transition-colors">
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
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-20%' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[800px] h-[800px] rounded-full bg-white/[0.01] blur-[200px]" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.01] blur-[150px]" />
      </motion.div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="mb-20">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
          >
            (Areas of Expertise)
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-bold text-white"
          >
            Our Services
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-[2px] bg-white/[0.02]">
          {services.map((s, i) => (
            <ServiceCard key={s.id} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;