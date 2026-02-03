import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles, Zap, Target, Palette, Camera, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/mock';

const iconMap = {
  1: Sparkles,
  2: Zap,
  3: Target,
  4: Palette,
  5: Camera,
  6: TrendingUp
};

const ServicesPreview = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={{ y: bgY }}
          className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full bg-white/[0.02] blur-[150px]"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], ['0%', '-20%']) }}
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-[120px]"
        />
      </div>

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.015] bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIvPjwvc3ZnPg==')]" />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 mb-6"
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">(What We Do)</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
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
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-white/50 leading-relaxed mb-8"
              >
                We work with founders, CEOs, and leadership teams to shape defining ideas
                and build the strategy and systems that carry them through growth, complexity, and scale.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <Link to="/services">
                  <span className="group inline-flex items-center gap-2 text-white font-medium hover:text-white/70 transition-colors">
                    Explore all services
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1">
          {services.map((service, index) => {
            const Icon = iconMap[service.id] || Sparkles;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
              >
                <Link to="/services" className="group block h-full">
                  <div className="relative h-full p-8 lg:p-10 bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500">
                    {/* Number */}
                    <span className="absolute top-8 right-8 text-6xl font-bold text-white/[0.03] group-hover:text-white/[0.06] transition-colors">
                      {service.number}
                    </span>

                    {/* Icon */}
                    <div className="w-12 h-12 mb-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <Icon className="w-5 h-5 text-white/50" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-gray-200 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/40 font-medium mb-4">
                      {service.subtitle}
                    </p>
                    <p className="text-white/40 text-sm leading-relaxed mb-6">
                      {service.description.slice(0, 120)}...
                    </p>

                    {/* Features Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.features.slice(0, 2).map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-[10px] uppercase tracking-wider rounded-full bg-white/5 text-white/40 border border-white/5"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <div className="flex items-center gap-2 text-white/40 group-hover:text-white transition-colors">
                      <span className="text-sm font-medium">Learn more</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;