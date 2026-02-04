import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Target, CheckCircle, DollarSign, Rocket } from 'lucide-react';

// Before/After Comparison Section
export const BeforeAfterSection = ({ beforeAfter }) => {
  if (!beforeAfter) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Transformation)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Before vs <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">After</span></h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Before Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-red-500/5 border border-red-500/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <TrendingDown className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-xl font-bold text-red-400">Before</h3>
            </div>
            <ul className="space-y-4">
              {beforeAfter.before.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70">
                  <span className="text-red-400 mt-0.5 font-bold">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* After Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-emerald-500/5 border border-emerald-500/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-xl font-bold text-emerald-400">After Ukiyo</h3>
            </div>
            <ul className="space-y-4">
              {beforeAfter.after.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/70">
                  <span className="text-emerald-400 mt-0.5 font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Pain Points & Solutions Section
export const PainSolutionSection = ({ painPoints, solutions }) => {
  if (!painPoints || !solutions) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Why You Need This)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Problems We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Solve</span></h2>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Pain Points */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{painPoints.title}</h3>
            </div>
            <ul className="space-y-3">
              {painPoints.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                  <span className="text-red-400 font-bold mt-0.5">{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Solutions */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-lg font-bold text-white">{solutions.title}</h3>
            </div>
            <ul className="space-y-3">
              {solutions.items.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
                  <span className="text-emerald-400 font-bold mt-0.5">→</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ROI Metrics Section
export const ROIMetricsSection = ({ roiMetrics, industryStats }) => {
  if (!roiMetrics) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Expected Results)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Your Potential <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-teal-400">ROI</span></h2>
        </motion.div>
        
        {/* ROI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {roiMetrics.map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-emerald-400 mb-2">
                {metric.prefix}{metric.value}{metric.suffix}
              </div>
              <p className="text-white/70 text-sm">{metric.label}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Industry Stats */}
        {industryStats && (
          <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-3 mb-6">
              <DollarSign className="w-6 h-6 text-white/40" />
              <h4 className="text-lg font-bold text-white">Industry Benchmarks</h4>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {industryStats.map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-2xl font-black text-white mb-1">
                    {stat.prefix}{stat.value}{stat.suffix}
                  </div>
                  <p className="text-white/50 text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

// Timeline/Milestones Section
export const MilestonesSection = ({ milestones }) => {
  if (!milestones) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Timeline)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Milestones</span></h2>
        </motion.div>
        
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
          
          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="hidden md:block md:w-1/2" />
                <div className="relative z-10 w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">{milestone.week}</span>
                </div>
                <div className="flex-1 md:w-1/2">
                  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                    <h4 className="text-lg font-bold text-white mb-2">{milestone.title}</h4>
                    <p className="text-white/50 text-sm mb-4">{milestone.description}</p>
                    {milestone.deliverables && (
                      <div className="flex flex-wrap gap-2">
                        {milestone.deliverables.map((d, j) => (
                          <span key={j} className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/60">{d}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Tools Section
export const ToolsSection = ({ tools }) => {
  if (!tools) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          className="text-center mb-12"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Technology)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Tools We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Use</span></h2>
        </motion.div>
        
        <div className="grid md:grid-cols-4 gap-4">
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center group hover:bg-white/[0.04] transition-colors"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{tool.icon}</div>
              <h4 className="text-white font-medium mb-1">{tool.name}</h4>
              <p className="text-white/50 text-xs">{tool.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonial with Result Section
export const TestimonialWithResultSection = ({ testimonial }) => {
  if (!testimonial) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="p-10 rounded-2xl bg-white/[0.02] border border-white/10"
        >
          <div className="text-5xl text-white/10 mb-6">"</div>
          <p className="text-xl md:text-2xl text-white/80 italic leading-relaxed mb-8">
            {testimonial.quote}
          </p>
          <div className="flex items-center justify-between flex-wrap gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-2xl">
                {testimonial.author.charAt(0)}
              </div>
              <div>
                <p className="text-white font-medium">{testimonial.author}</p>
                <p className="text-white/50 text-sm">{testimonial.role}, {testimonial.company}</p>
              </div>
            </div>
            {testimonial.result && (
              <div className="text-right p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="text-2xl font-black text-emerald-400">{testimonial.result.value}</div>
                <p className="text-white/50 text-xs">{testimonial.result.label}</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
