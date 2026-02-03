import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Filter, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';
import { caseStudies } from '../../data/mock';

const categories = ['All', 'AI & Technology', 'Lifestyle & Fashion', 'Sustainability', 'Food & Beverage'];

const WorkHero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,50,255,0.15),transparent_60%)]" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-fuchsia-500/10 blur-[100px]"
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 pt-32 pb-20 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-6"
        >
          Our Work
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-8"
        >
          Selected
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            case studies
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
        >
          Explore our portfolio of transformative brand experiences and measurable business results.
        </motion.p>
      </motion.div>
    </section>
  );
};

const CaseStudyCard = ({ study, index }) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, y }}
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/work/${study.id}`} className="group block">
        <div className="relative aspect-[16/10] rounded-2xl lg:rounded-3xl overflow-hidden mb-6">
          <motion.img
            src={study.image}
            alt={study.title}
            className="absolute inset-0 w-full h-full object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-violet-500/0 group-hover:bg-violet-500/20 transition-colors duration-500" />
          
          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
            <span 
              className="inline-block px-3 py-1 text-xs font-medium rounded-full border mb-4"
              style={{ 
                borderColor: `${study.color}40`,
                color: study.color,
                backgroundColor: `${study.color}10`
              }}
            >
              {study.category}
            </span>
            
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
              {study.title}
            </h3>
            <p className="text-white/60 mb-4 line-clamp-2">{study.description}</p>
            
            {/* Results */}
            <div className="flex flex-wrap gap-4">
              {study.results.map((result, i) => (
                <span key={i} className="text-sm text-white/50 bg-white/5 px-3 py-1 rounded-full">
                  {result}
                </span>
              ))}
            </div>
          </div>

          {/* Arrow */}
          <motion.div
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            whileHover={{ scale: 1.1 }}
          >
            <ArrowUpRight className="w-5 h-5 text-white" />
          </motion.div>

          {/* Border */}
          <div 
            className="absolute inset-0 rounded-2xl lg:rounded-3xl border-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ borderColor: study.color }}
          />
        </div>

        {/* Client */}
        <div className="flex items-center justify-between">
          <span className="text-white/70 font-medium">{study.client}</span>
          <span className="text-white/40 text-sm">View Project →</span>
        </div>
      </Link>
    </motion.div>
  );
};

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredStudies = activeFilter === 'All'
    ? caseStudies
    : caseStudies.filter(study => study.category === activeFilter);

  return (
    <PageTransition>
      <main className="bg-black min-h-screen">
        <WorkHero />
        
        {/* Filter */}
        <section className="py-12 border-t border-white/10">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide">
              <Filter className="w-5 h-5 text-white/40 flex-shrink-0" />
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`px-5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    activeFilter === category
                      ? 'bg-white text-black'
                      : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {category}
                </motion.button>
              ))}
              {activeFilter !== 'All' && (
                <button
                  onClick={() => setActiveFilter('All')}
                  className="p-2 rounded-full bg-white/5 text-white/60 hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <motion.div
              layout
              className="grid md:grid-cols-2 gap-8 lg:gap-12"
            >
              <AnimatePresence mode="popLayout">
                {filteredStudies.map((study, index) => (
                  <CaseStudyCard key={study.id} study={study} index={index} />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredStudies.length === 0 && (
              <div className="text-center py-20">
                <p className="text-white/40 text-lg">No projects found in this category.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default WorkPage;