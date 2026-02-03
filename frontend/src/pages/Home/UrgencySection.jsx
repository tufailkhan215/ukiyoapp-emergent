import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Clock, Users, Zap, ArrowUpRight } from 'lucide-react';

const UrgencySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [timeLeft, setTimeLeft] = useState({ hours: 47, minutes: 59, seconds: 59 });
  const [spotsLeft] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-white/[0.02] blur-[100px] animate-pulse" />
      </div>
      
      <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="text-[10px] font-medium text-red-400/80 tracking-[0.3em] uppercase block mb-5">(Limited Availability)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Only <span className="text-red-400">{spotsLeft} Spots</span> Left This Month
          </h2>
          <p className="text-lg text-white/40 max-w-2xl mx-auto mb-12">
            We only take on 5 new clients per month to ensure premium quality. Once spots are filled, you'll have to wait until next month.
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <p className="text-white/40 text-sm mb-4 uppercase tracking-wider">Offer Expires In</p>
          <div className="flex justify-center gap-4">
            <TimeBlock value={timeLeft.hours} label="Hours" />
            <TimeBlock value={timeLeft.minutes} label="Minutes" />
            <TimeBlock value={timeLeft.seconds} label="Seconds" />
          </div>
        </motion.div>

        {/* Benefits strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          <div className="flex items-center gap-2 text-white/60">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Free Strategy Session ($500 value)</span>
          </div>
          <div className="flex items-center gap-2 text-white/60">
            <Users className="w-4 h-4" />
            <span className="text-sm">Priority Onboarding</span>
          </div>
          <div className="flex items-center gap-2 text-white/60">
            <Zap className="w-4 h-4" />
            <span className="text-sm">Bonus: AI Audit Report</span>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
        >
          <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group px-12 py-6 bg-white text-black rounded-full font-bold text-lg"
            >
              <span className="flex items-center gap-3">
                Claim Your Spot Now
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </span>
            </motion.button>
          </a>
          <p className="text-white/30 text-sm mt-4">No credit card required • Free consultation</p>
        </motion.div>
      </div>
    </section>
  );
};

const TimeBlock = ({ value, label }) => (
  <div className="bg-white/[0.03] border border-white/10 px-6 py-4 min-w-[100px]">
    <div className="text-4xl font-bold text-white">{String(value).padStart(2, '0')}</div>
    <div className="text-white/40 text-xs uppercase tracking-wider">{label}</div>
  </div>
);

export default UrgencySection;
