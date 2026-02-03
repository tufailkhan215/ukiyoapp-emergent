import React, { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, Clock, DollarSign } from 'lucide-react';

const TransformationSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [activeTab, setActiveTab] = useState(0);

  const transformations = [
    {
      company: 'E-Commerce Brand',
      industry: 'Fashion & Apparel',
      before: {
        revenue: '$12K/mo',
        leads: '50/month',
        conversion: '1.2%',
        hours: '80hrs/week manual work'
      },
      after: {
        revenue: '$147K/mo',
        leads: '2,400/month',
        conversion: '4.8%',
        hours: '10hrs/week (automated)'
      },
      timeline: '6 months',
      quote: "Ukiyo transformed our entire business. We went from struggling to thriving."
    },
    {
      company: 'SaaS Startup',
      industry: 'B2B Technology',
      before: {
        revenue: '$8K/mo',
        leads: '30/month',
        conversion: '0.8%',
        hours: '60hrs/week'
      },
      after: {
        revenue: '$89K/mo',
        leads: '1,200/month',
        conversion: '5.2%',
        hours: '15hrs/week'
      },
      timeline: '4 months',
      quote: "The AI automation alone saved us 200+ hours monthly."
    },
    {
      company: 'Local Service Business',
      industry: 'Home Services',
      before: {
        revenue: '$25K/mo',
        leads: '80/month',
        conversion: '2.1%',
        hours: '90hrs/week'
      },
      after: {
        revenue: '$210K/mo',
        leads: '3,500/month',
        conversion: '6.7%',
        hours: '20hrs/week'
      },
      timeline: '5 months',
      quote: "We scaled 8x while working less. Unbelievable results."
    }
  ];

  const current = transformations[activeTab];

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-[#fafafa] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,0,0,0.01),transparent_60%)]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-5">(Before & After)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
            Real <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">Transformations</span>
          </h2>
          <p className="text-lg text-black/50 max-w-2xl mx-auto">These aren't hypotheticals. These are actual results from real clients.</p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {transformations.map((t, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeTab === index
                  ? 'bg-black text-white'
                  : 'bg-white text-black/60 border border-black/10 hover:bg-black/[0.02] shadow-sm'
              }`}
            >
              {t.company}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Before */}
              <div className="p-8 border border-red-500/20 bg-white shadow-sm">
                <h3 className="text-red-500 font-semibold mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  BEFORE UKIYO
                </h3>
                <MetricItem icon={DollarSign} label="Monthly Revenue" value={current.before.revenue} color="red" />
                <MetricItem icon={Users} label="Monthly Leads" value={current.before.leads} color="red" />
                <MetricItem icon={TrendingUp} label="Conversion Rate" value={current.before.conversion} color="red" />
                <MetricItem icon={Clock} label="Work Hours" value={current.before.hours} color="red" />
              </div>

              {/* Arrow */}
              <div className="hidden lg:flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <ArrowRight className="w-12 h-12 text-black/20 mb-4" />
                  <span className="text-black/40 text-sm">In {current.timeline}</span>
                </div>
              </div>

              {/* After */}
              <div className="p-8 border border-green-500/20 bg-white shadow-sm">
                <h3 className="text-green-600 font-semibold mb-6 flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  AFTER UKIYO
                </h3>
                <MetricItem icon={DollarSign} label="Monthly Revenue" value={current.after.revenue} color="green" />
                <MetricItem icon={Users} label="Monthly Leads" value={current.after.leads} color="green" />
                <MetricItem icon={TrendingUp} label="Conversion Rate" value={current.after.conversion} color="green" />
                <MetricItem icon={Clock} label="Work Hours" value={current.after.hours} color="green" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-12 text-center"
            >
              <blockquote className="text-2xl text-black/60 italic max-w-2xl mx-auto">
                "{current.quote}"
              </blockquote>
              <p className="text-black/40 mt-4">{current.company} • {current.industry}</p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

const MetricItem = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-center justify-between py-3 border-b border-black/[0.05] last:border-0">
    <div className="flex items-center gap-3">
      <Icon className={`w-4 h-4 ${color === 'green' ? 'text-green-600' : 'text-red-500'}`} />
      <span className="text-black/50 text-sm">{label}</span>
    </div>
    <span className={`font-bold ${color === 'green' ? 'text-green-600' : 'text-red-500'}`}>{value}</span>
  </div>
);

export default TransformationSection;
