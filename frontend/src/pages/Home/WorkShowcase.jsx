import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { caseStudies } from '../../data/mock';

const WorkShowcase = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
          className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-[150px]"
        />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 mb-6"
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">(Selected Work)</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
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
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="lg:text-right"
            >
              <Link to="/work">
                <span className="group inline-flex items-center gap-3 text-white font-medium hover:text-white/70 transition-colors">
                  View all projects
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Featured Work Grid */}
        <div className="space-y-2">
          {caseStudies.slice(0, 2).map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
            >
              <Link to="/work" className="group block">
                <div className="relative overflow-hidden bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-500">
                  <div className="grid lg:grid-cols-2">
                    {/* Image */}
                    <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[500px] overflow-hidden">
                      <img
                        src={study.image}
                        alt={study.title}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500" />
                    </div>

                    {/* Content */}
                    <div className="p-10 lg:p-16 flex flex-col justify-center">
                      {/* Category & Number */}
                      <div className="flex items-center justify-between mb-8">
                        <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase">
                          {study.category}
                        </span>
                        <span className="text-6xl font-bold text-white/[0.05]">
                          0{index + 1}
                        </span>
                      </div>

                      {/* Client */}
                      <p className="text-sm text-white/40 mb-3">{study.client}</p>

                      {/* Title */}
                      <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
                        {study.title}
                      </h3>

                      {/* Description */}
                      <p className="text-white/40 leading-relaxed mb-8">
                        {study.description}
                      </p>

                      {/* Results */}
                      <div className="flex flex-wrap gap-3 mb-8">
                        {study.results.map((result, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 text-xs font-medium uppercase tracking-wider bg-white/5 text-white/50 border border-white/5 rounded-full"
                          >
                            {result}
                          </span>
                        ))}
                      </div>

                      {/* Link */}
                      <div className="flex items-center gap-3 text-white/50 group-hover:text-white transition-colors">
                        <span className="text-sm font-medium">View case study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Bottom Grid */}
        <div className="grid md:grid-cols-2 gap-2 mt-2">
          {caseStudies.slice(2, 4).map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to="/work" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-500">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="text-[10px] font-medium text-white/40 tracking-[0.2em] uppercase block mb-3">
                      {study.category}
                    </span>
                    <h3 className="text-xl lg:text-2xl font-bold text-white group-hover:text-gray-200 transition-colors">
                      {study.title}
                    </h3>
                  </div>

                  {/* Hover Arrow */}
                  <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkShowcase;