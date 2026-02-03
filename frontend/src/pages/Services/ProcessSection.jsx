import React from 'react';
import { motion } from 'framer-motion';

const ProcessSection = () => {
  const steps = [
    { number: '01', title: 'Discovery', description: 'We dive deep into your brand, audience, and goals.' },
    { number: '02', title: 'Strategy', description: 'We develop a comprehensive roadmap for success.' },
    { number: '03', title: 'Creation', description: 'Our team brings the strategy to life.' },
    { number: '04', title: 'Launch', description: 'We deploy, monitor, and optimize for results.' }
  ];

  return (
    <section className="relative py-32 lg:py-48 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,50,255,0.08),transparent_70%)]" />
      
      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            How we <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl p-8 h-full hover:border-violet-500/30 transition-colors duration-500">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <span className="text-5xl font-bold text-white/10 group-hover:text-violet-500/30 transition-colors">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-4 mb-3">{step.title}</h3>
                  <p className="text-white/50">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;