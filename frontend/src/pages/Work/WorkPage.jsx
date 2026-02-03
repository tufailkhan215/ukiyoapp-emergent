import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, X } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import WorkHero from './WorkHero';
import CaseStudyCard from './CaseStudyCard';
import { caseStudies } from '../../data/mock';

const categories = ['All', 'AI & Technology', 'Lifestyle & Fashion', 'Sustainability', 'Food & Beverage'];

const WorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredStudies = activeFilter === 'All'
    ? caseStudies
    : caseStudies.filter(study => study.category === activeFilter);

  return (
    <PageTransition>
      <main className="bg-black min-h-screen">
        <WorkHero />
        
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