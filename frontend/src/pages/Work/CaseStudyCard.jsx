import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseStudyCard = ({ study, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link to="/work" className="group block">
        <div className="relative aspect-[16/10] rounded-2xl lg:rounded-3xl overflow-hidden mb-6">
          <img
            src={study.image}
            alt={study.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          <div className="absolute inset-0 bg-violet-500/0 group-hover:bg-violet-500/20 transition-colors duration-500" />
          
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
            <span className="inline-block px-3 py-1 text-xs font-medium rounded-full border border-violet-400/40 text-violet-400 bg-violet-400/10 mb-4">
              {study.category}
            </span>
            
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2 group-hover:text-violet-300 transition-colors">
              {study.title}
            </h3>
            <p className="text-white/60 mb-4 line-clamp-2">{study.description}</p>
            
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-white/50 bg-white/5 px-3 py-1 rounded-full">
                {study.results[0]}
              </span>
              {study.results[1] && (
                <span className="text-sm text-white/50 bg-white/5 px-3 py-1 rounded-full">
                  {study.results[1]}
                </span>
              )}
            </div>
          </div>

          <div className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="w-5 h-5 text-white" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-white/70 font-medium">{study.client}</span>
          <span className="text-white/40 text-sm">View Project →</span>
        </div>
      </Link>
    </motion.div>
  );
};

export default CaseStudyCard;