import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProcessStep = ({ num, title, desc }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-10%' }}
    transition={{ duration: 0.8 }}
    className="group relative pl-20 pb-16 border-l border-white/10 last:pb-0"
  >
    <div className="absolute left-0 top-0 -translate-x-1/2 w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center group-hover:border-white/40 transition-colors duration-500">
      <span className="text-sm font-bold text-white/60 group-hover:text-white transition-colors">{num}</span>
    </div>
    <h3 className="text-xl lg:text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-white/40 leading-relaxed max-w-lg">{desc}</p>
  </motion.div>
);

const ProcessSection = () => {
  return (
    <section className="relative py-24 lg:py-32 bg-black" data-testid="process-section">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Process)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">How We Work</h2>
              <p className="text-lg text-white/40 leading-relaxed mb-8">
                Our approach is collaborative, strategic, and results-driven. We work alongside your team to build brands that endure.
              </p>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
                  data-testid="process-cta"
                >
                  Start a Project
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
          
          <div className="lg:pt-8">
            <ProcessStep
              num="01"
              title="Discovery"
              desc="We immerse ourselves in your world—understanding your business, audience, competition, and aspirations through research and workshops."
            />
            <ProcessStep
              num="02"
              title="Strategy"
              desc="Define your positioning, messaging, and brand architecture. Create a strategic foundation that guides all creative decisions."
            />
            <ProcessStep
              num="03"
              title="Design"
              desc="Bring strategy to life through visual identity, digital experiences, and brand systems designed for consistency and impact."
            />
            <ProcessStep
              num="04"
              title="Launch"
              desc="Deploy your brand across all touchpoints with guidelines, assets, and support to ensure a successful rollout."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
