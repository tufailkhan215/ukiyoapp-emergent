import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, RefreshCw, Clock, Award } from 'lucide-react';

const GuaranteeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  const guarantees = [
    {
      icon: Shield,
      title: '100% Money-Back Guarantee',
      description: "If you don't see measurable results within 90 days, we'll refund every penny. No questions asked."
    },
    {
      icon: RefreshCw,
      title: 'Unlimited Revisions',
      description: "We work until you're 100% satisfied. Your vision is our mission."
    },
    {
      icon: Clock,
      title: 'On-Time Delivery',
      description: "We guarantee delivery on schedule or your next month is free."
    },
    {
      icon: Award,
      title: 'Results or We Work Free',
      description: "If our strategies don't increase your revenue, we'll work for free until they do."
    }
  ];

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-[#fafafa] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }} />
      
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-5">(Risk Reversal)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
            Zero Risk. <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">All Reward.</span>
          </h2>
          <p className="text-lg text-black/50 max-w-2xl mx-auto">We're so confident in our results that we put our money where our mouth is.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {guarantees.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
              className="group relative p-8 border border-black/[0.05] bg-white hover:bg-black/[0.01] hover:border-black/10 transition-all duration-500 shadow-sm"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-full bg-black/[0.03] flex items-center justify-center flex-shrink-0 group-hover:bg-black/[0.06] transition-colors">
                  <item.icon className="w-6 h-6 text-black/60" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-black/50 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-8 py-4 border border-black/20 bg-white rounded-full shadow-sm">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-black font-medium">90-Day Iron-Clad Guarantee</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GuaranteeSection;
