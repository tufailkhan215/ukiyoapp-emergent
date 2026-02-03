import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  { number: '01', title: 'Discovery', description: 'We dive deep into your brand, audience, goals, and competitive landscape to uncover opportunities.' },
  { number: '02', title: 'Strategy', description: 'We develop a comprehensive roadmap tailored to your unique needs and business objectives.' },
  { number: '03', title: 'Creation', description: 'Our team brings the strategy to life with exceptional creative execution and attention to detail.' },
  { number: '04', title: 'Launch', description: 'We deploy, monitor, and optimize for maximum impact and measurable results.' }
];

const ProcessSection = () => {
  return (
    <section className="relative py-32 lg:py-48 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
            (Our Process)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            How we <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">work</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-1">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative h-full bg-white/[0.02] border border-white/[0.05] hover:border-white/10 transition-all duration-500 p-8 lg:p-10">
                {/* Background Number */}
                <span className="absolute top-6 right-6 text-6xl font-bold text-white/[0.03] group-hover:text-white/[0.06] transition-colors">
                  {step.number}
                </span>

                <div className="relative z-10">
                  <span className="text-sm font-medium text-white/30 mb-6 block">{step.number}</span>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-gray-200 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-white/40 leading-relaxed">{step.description}</p>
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