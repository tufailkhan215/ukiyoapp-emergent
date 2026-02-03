import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const programs = [
  {
    name: 'QuickStart',
    category: 'Visual Identity',
    description: 'An accelerated design sprint designed to establish core visual identity for startups and early-stage companies.',
    features: ['Visual Identity', 'Brand Guidelines', 'Core Assets'],
    duration: '2-3 weeks',
    ideal: 'Early-stage startups',
  },
  {
    name: 'Foundation',
    category: 'Strategy + Identity',
    description: 'For brands that need clear strategy and positioning to move forward with focus and clarity.',
    features: ['Landscape Audit', 'Leadership Workshops', 'Brand Strategy', 'Verbal Identity'],
    duration: '4-6 weeks',
    ideal: 'Growing companies',
  },
  {
    name: 'Flagship',
    category: 'Full Transformation',
    description: 'For growing companies that need deeper work to refine their positioning, messaging, and identity for what\'s next.',
    features: ['Full Strategy', 'Verbal Identity', 'Visual Identity', 'Brand Guidelines', 'Visual Assets', 'Launch Support'],
    duration: '8-12 weeks',
    ideal: 'Scale-ups & enterprises',
  },
];

const ProgramsSection = () => {
  return (
    <section className="relative py-32 lg:py-48 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Background Marquee */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-full overflow-hidden pointer-events-none">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(6)].map((_, i) => (
            <span
              key={i}
              className="text-[200px] font-bold text-white/[0.02] mx-8"
            >
              PROGRAMS
            </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
            (Signature Programs)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
            Pick your path to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
              {' '}progress
            </span>
          </h2>
          <p className="text-lg text-white/50 leading-relaxed">
            Modern brands need more than a list of services. They need structure, expertise,
            and a clear path to ROI. Our signature engagements are guided programs shaped by
            years of leading high-stakes brands and rebrands.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-3 gap-2">
          {programs.map((program, index) => (
            <motion.div
              key={program.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-500">
                <div className="p-8 lg:p-10 h-full flex flex-col">
                  {/* Category Badge */}
                  <span className="inline-block self-start px-4 py-1.5 text-[10px] font-medium uppercase tracking-wider bg-white/5 text-white/50 rounded-full mb-8">
                    {program.category}
                  </span>

                  {/* Name */}
                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
                    {program.name}
                  </h3>

                  {/* Description */}
                  <p className="text-white/40 leading-relaxed mb-8 flex-grow">
                    {program.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {program.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <Check className="w-4 h-4 text-white/30" />
                        <span className="text-sm text-white/50">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between pt-6 border-t border-white/10">
                    <div>
                      <p className="text-xs text-white/30 uppercase tracking-wider mb-1">Duration</p>
                      <p className="text-sm text-white/60">{program.duration}</p>
                    </div>
                    <Link to="/contact">
                      <span className="inline-flex items-center gap-2 text-white/50 group-hover:text-white transition-colors">
                        <span className="text-sm font-medium">Explore</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;