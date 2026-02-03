import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/mock';

const WorkSection = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: '-20%' });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const backgroundX = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Moving background text */}
      <motion.div 
        style={{ x: backgroundX }}
        className="absolute top-1/2 -translate-y-1/2 left-0 whitespace-nowrap pointer-events-none"
      >
        <span className="text-[25vw] font-bold text-white/[0.015] leading-none">
          SELECTED WORK
        </span>
      </motion.div>

      {/* Top border */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-20">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isHeaderInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
            >
              (Selected Work)
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05]"
            >
              Recent
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                case studies
              </span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link to="/work" className="group inline-flex items-center gap-2 text-white font-medium hover:text-white/70 transition-colors">
              View all projects
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        {/* Featured Projects */}
        <div className="space-y-2">
          {caseStudies.slice(0, 2).map((study, index) => (
            <ProjectCard key={study.id} study={study} index={index} />
          ))}
        </div>

        {/* Grid Projects */}
        <div className="grid md:grid-cols-2 gap-2 mt-2">
          {caseStudies.slice(2, 4).map((study, index) => (
            <SmallProjectCard key={study.id} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ study, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10%' });
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start']
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 0.5], [50, 0]);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 100 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/work" className="group block">
        <div className="relative bg-white/[0.02] border border-white/[0.05] overflow-hidden hover:border-white/10 transition-all duration-700">
          <div className="grid lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[550px] overflow-hidden">
              <motion.img
                src={study.image}
                alt={study.title}
                style={{ scale: imageScale }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700" />
              
              {/* Number overlay */}
              <div className="absolute top-8 left-8">
                <span className="text-8xl font-bold text-white/10">0{index + 1}</span>
              </div>
            </div>

            {/* Content */}
            <motion.div style={{ y: contentY }} className="p-10 lg:p-16 flex flex-col justify-center">
              <span className="text-[10px] font-medium text-white/30 tracking-[0.3em] uppercase block mb-6">
                {study.category}
              </span>
              <p className="text-sm text-white/40 mb-3">{study.client}</p>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
                {study.title}
              </h3>
              <p className="text-white/40 leading-relaxed mb-8">{study.description}</p>

              {/* Results */}
              <div className="flex flex-wrap gap-3 mb-10">
                {study.results.map((result, i) => (
                  <span key={i} className="px-4 py-2 text-xs font-medium uppercase tracking-wider bg-white/[0.03] text-white/50 border border-white/[0.05] rounded-full">
                    {result}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 text-white/40 group-hover:text-white transition-colors">
                <span className="text-sm font-medium">View case study</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
              </div>
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const SmallProjectCard = ({ study, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-10%' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link to="/work" className="group block">
        <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-700">
          <img
            src={study.image}
            alt={study.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span className="text-[10px] font-medium text-white/40 tracking-[0.2em] uppercase block mb-3">
              {study.category}
            </span>
            <h3 className="text-2xl font-bold text-white group-hover:text-gray-200 transition-colors">
              {study.title}
            </h3>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileHover={{ opacity: 1, scale: 1 }}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center"
          >
            <ArrowUpRight className="w-5 h-5 text-white" />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};

export default WorkSection;