import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, DollarSign, Clock, Zap, Target, Award, BarChart3 } from 'lucide-react';

const WorkInfographics = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  const stats = [
    {
      icon: DollarSign,
      value: '$50M+',
      label: 'Revenue Generated',
      desc: 'For clients through strategic campaigns',
      color: 'from-green-400 to-emerald-600',
      delay: 0
    },
    {
      icon: TrendingUp,
      value: '340%',
      label: 'Average Growth',
      desc: 'Monthly revenue increase',
      color: 'from-blue-400 to-indigo-600',
      delay: 0.1
    },
    {
      icon: Users,
      value: '500K+',
      label: 'Audience Reached',
      desc: 'Through combined campaigns',
      color: 'from-purple-400 to-violet-600',
      delay: 0.2
    },
    {
      icon: Clock,
      value: '1000+',
      label: 'Hours Saved',
      desc: 'Monthly through automation',
      color: 'from-orange-400 to-red-600',
      delay: 0.3
    }
  ];

  const achievements = [
    { icon: Award, text: 'Featured at SXSW 2024' },
    { icon: Target, text: 'Coachella Brand Partner' },
    { icon: Zap, text: 'Polaroid Collaboration' },
    { icon: BarChart3, text: '50+ Brands Transformed' }
  ];

  return (
    <section ref={ref} className="relative py-28 lg:py-36 bg-black overflow-hidden" data-testid="work-infographics">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Background effects */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
        >
          <div className="absolute inset-0 rounded-full border border-white/[0.03]" />
          <div className="absolute inset-12 rounded-full border border-white/[0.02]" />
          <div className="absolute inset-24 rounded-full border border-white/[0.015]" />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">
            (Our Impact)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Numbers That <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Matter</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            Real results from real partnerships. Here's what we've achieved together.
          </p>
        </motion.div>

        {/* Main stats grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: stat.delay }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative h-full p-8 glass-card overflow-hidden">
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                
                {/* Animated border */}
                <motion.div
                  className={`absolute top-0 left-0 h-1 bg-gradient-to-r ${stat.color}`}
                  initial={{ width: '0%' }}
                  animate={isInView ? { width: '100%' } : {}}
                  transition={{ duration: 1.5, delay: 0.5 + stat.delay }}
                />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-6 opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <stat.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + stat.delay }}
                    className="text-4xl lg:text-5xl font-black text-white mb-2"
                  >
                    {stat.value}
                  </motion.div>
                  
                  <h3 className="text-lg font-semibold text-white mb-1">{stat.label}</h3>
                  <p className="text-sm text-white/40">{stat.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.text}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 px-5 py-3 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-sm"
            >
              <achievement.icon className="w-5 h-5 text-white/60" />
              <span className="text-sm font-medium text-white/70">{achievement.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Visual connection line */}
        <div className="relative mt-20 pt-20">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-white/10 to-transparent" />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
            className="text-center"
          >
            <p className="text-white/30 text-sm uppercase tracking-wider mb-2">
              Ready to add your brand to this list?
            </p>
            <a 
              href="https://tidycal.com/salesautomateiq"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white font-medium hover:text-white/80 transition-colors"
            >
              <span>Let's talk</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WorkInfographics;
