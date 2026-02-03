import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, ArrowRight, Calculator, DollarSign } from 'lucide-react';

const ValueStackSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [monthlyRevenue, setMonthlyRevenue] = useState(50000);
  
  const calculatedResults = {
    aiAutomation: Math.round(monthlyRevenue * 0.35),
    emailFlows: Math.round(monthlyRevenue * 0.25),
    contentStrategy: Math.round(monthlyRevenue * 0.15),
    brandRefresh: Math.round(monthlyRevenue * 0.20),
    total: Math.round(monthlyRevenue * 0.95)
  };

  const valueItems = [
    { name: 'AI Revenue Concierge Chatbot', value: '$15,000', desc: 'Captures leads 24/7, converts DMs to sales' },
    { name: 'Complete Brand Identity System', value: '$25,000', desc: 'Logo, colors, typography, guidelines' },
    { name: 'High-Converting Website', value: '$35,000', desc: 'Custom design, SEO optimized' },
    { name: 'Email Automation Flows', value: '$12,000', desc: 'Welcome, abandoned cart, win-back' },
    { name: 'Content Strategy + Calendar', value: '$8,000', desc: '90-day content plan with templates' },
    { name: '1:1 Strategy Sessions', value: '$5,000', desc: 'Monthly calls with our strategists' }
  ];

  const totalValue = 100000;

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.02),transparent_60%)]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">(The Value Stack)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            What You <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Get</span>
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto">Everything you need to 10x your brand and automate your revenue</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Value Stack */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-4">
              {valueItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center justify-between p-4 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{item.name}</p>
                      <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                  </div>
                  <span className="text-white/50 line-through">{item.value}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="mt-8 p-6 border-2 border-white/20 bg-white/[0.02]"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="text-white/60">Total Value:</span>
                <span className="text-2xl text-white/50 line-through">${totalValue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white font-semibold">Your Investment:</span>
                <span className="text-4xl font-bold text-white">$15,000</span>
              </div>
              <p className="text-white/40 text-sm mt-4 text-center">That's 85% OFF the total value</p>
            </motion.div>
          </motion.div>

          {/* ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="bg-white/[0.02] border border-white/[0.05] p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-6 h-6 text-white/60" />
              <h3 className="text-2xl font-bold text-white">ROI Calculator</h3>
            </div>
            
            <div className="mb-8">
              <label className="text-white/60 text-sm block mb-3">Your Current Monthly Revenue</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                <input
                  type="number"
                  value={monthlyRevenue}
                  onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-12 py-4 text-white text-2xl font-semibold focus:outline-none focus:border-white/30"
                />
              </div>
            </div>

            <div className="space-y-4 mb-8">
              <p className="text-white/40 text-sm uppercase tracking-wider">Potential Additional Monthly Revenue</p>
              <ResultRow label="AI Automation (+35%)" value={calculatedResults.aiAutomation} />
              <ResultRow label="Email Flows (+25%)" value={calculatedResults.emailFlows} />
              <ResultRow label="Content Strategy (+15%)" value={calculatedResults.contentStrategy} />
              <ResultRow label="Brand Refresh (+20%)" value={calculatedResults.brandRefresh} />
            </div>

            <div className="border-t border-white/10 pt-6">
              <div className="flex justify-between items-center">
                <span className="text-white/60">Potential Monthly Increase:</span>
                <span className="text-3xl font-bold text-green-400">+${calculatedResults.total.toLocaleString()}</span>
              </div>
              <p className="text-white/30 text-sm mt-2">Based on results from 150+ clients</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ResultRow = ({ label, value }) => (
  <div className="flex justify-between items-center p-3 bg-white/[0.02] rounded">
    <span className="text-white/60">{label}</span>
    <span className="text-white font-semibold">+${value.toLocaleString()}</span>
  </div>
);

export default ValueStackSection;
