import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/mock';

const CaseStudyCard = ({ study, index }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity, y }}
      className={`relative ${index % 2 === 0 ? 'lg:mt-0' : 'lg:mt-24'}`}
    >
      <Link to={`/work/${study.id}`} className="group block">
        <div className="relative overflow-hidden rounded-2xl lg:rounded-3xl aspect-[4/5]">
          {/* Image */}
          <motion.img
            src={study.image}
            alt={study.title}
            className="absolute inset-0 w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80" />
          
          {/* Content */}
          <div className="absolute inset-0 p-6 lg:p-8 flex flex-col justify-end">
            {/* Category */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-4"
            >
              <span 
                className="inline-block px-3 py-1 text-xs font-medium rounded-full border"
                style={{ 
                  borderColor: `${study.color}40`,
                  color: study.color,
                  backgroundColor: `${study.color}10`
                }}
              >
                {study.category}
              </span>
            </motion.div>

            {/* Client & Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <p className="text-sm text-white/60 mb-2">{study.client}</p>
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
                {study.title}
              </h3>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2 mb-4"
            >
              {study.results.slice(0, 2).map((result, i) => (
                <span key={i} className="text-xs text-white/50">
                  {result}
                </span>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileHover={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <span className="text-sm font-medium">View Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.div>
          </div>

          {/* Hover Border */}
          <div 
            className="absolute inset-0 rounded-2xl lg:rounded-3xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ borderColor: study.color }}
          />
        </div>
      </Link>
    </motion.div>
  );
};

const WorkShowcase = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const marqueeX = useTransform(scrollYProgress, [0, 1], [0, -500]);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Marquee Background */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden pointer-events-none">
        <motion.div
          style={{ x: marqueeX }}
          className="flex whitespace-nowrap"
        >
          {[...Array(3)].map((_, i) => (
            <span
              key={i}
              className="text-[200px] lg:text-[300px] font-bold text-white/[0.02] mx-8 select-none"
            >
              SELECTED WORK
            </span>
          ))}
        </motion.div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8"
          >
            <div>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4"
              >
                Our Work
              </motion.span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1]">
                Selected
                <br />
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  case studies
                </span>
              </h2>
            </div>
            <div className="lg:max-w-md">
              <p className="text-white/60 text-lg leading-relaxed mb-6">
                Explore our portfolio of transformative brand experiences and business results.
              </p>
              <Link to="/work">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 text-white font-medium"
                >
                  View all projects
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-12">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={study.id} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkShowcase;