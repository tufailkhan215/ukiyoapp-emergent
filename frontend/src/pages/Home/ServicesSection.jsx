import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Target, Palette, Camera, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { id: 1, icon: Sparkles, title: 'Brand Strategy', subtitle: 'Define your edge', desc: 'Position your brand for category leadership with strategic foundations.' },
  { id: 2, icon: Zap, title: 'AI Automations', subtitle: 'Scale intelligently', desc: 'Streamline operations with cutting-edge AI-powered solutions.' },
  { id: 3, icon: Target, title: 'Lead Generation', subtitle: 'Grow consistently', desc: 'Data-driven strategies that convert prospects into customers.' },
  { id: 4, icon: Palette, title: 'Brand Identity', subtitle: 'Stand out visually', desc: 'Distinctive visual systems that capture your brand essence.' },
  { id: 5, icon: Camera, title: 'Content Production', subtitle: 'Tell your story', desc: 'High-quality content that resonates with modern audiences.' },
  { id: 6, icon: TrendingUp, title: 'Growth Marketing', subtitle: 'Accelerate results', desc: 'Performance marketing that drives measurable business growth.' },
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10%' });
  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to="/services" className="block h-full">
        <div className="relative h-full bg-white/[0.02] border border-white/[0.05] p-8 lg:p-10 overflow-hidden hover:bg-white/[0.04] hover:border-white/10 transition-all duration-700">
          {/* Background number */}
          <span className="absolute -right-4 -top-8 text-[140px] font-bold text-white/[0.02] group-hover:text-white/[0.05] transition-colors duration-700 leading-none">
            0{service.id}
          </span>

          {/* Hover gradient */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          />

          <div className="relative z-10">
            {/* Icon */}
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-14 h-14 mb-8 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center group-hover:bg-white/[0.08] group-hover:border-white/20 transition-all duration-500"
            >
              <Icon className="w-6 h-6 text-white/40 group-hover:text-white/70 transition-colors duration-500" />
            </motion.div>

            {/* Content */}
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-gray-100 transition-colors">
              {service.title}
            </h3>
            <p className="text-white/40 text-sm font-medium mb-4">{service.subtitle}</p>
            <p className="text-white/30 leading-relaxed mb-8">{service.desc}</p>

            {/* CTA */}
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              whileHover={{ x: 0, opacity: 1 }}
              className="flex items-center gap-2 text-white/40 group-hover:text-white/70 transition-colors"
            >
              <span className="text-sm font-medium">Explore</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const ServicesSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-20%' });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Animated background */}
      <motion.div style={{ y: backgroundY }} className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-[800px] h-[800px] rounded-full bg-white/[0.015] blur-[200px]" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.015] blur-[150px]" />
      </motion.div>

      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-24">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
            >
              (What We Do)
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05]"
            >
              Services that
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                drive growth
              </span>
            </motion.h2>
          </div>

          <div className="lg:pt-16">
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/40 leading-relaxed mb-8"
            >
              We work with founders, CEOs, and leadership teams to shape defining ideas
              and build the strategy and systems that carry them through growth.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link to="/services" className="group inline-flex items-center gap-2 text-white font-medium hover:text-white/70 transition-colors">
                Explore all services
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[2px] bg-white/[0.02]">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;