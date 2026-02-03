import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingDown, Clock, DollarSign, Brain, Coffee, AlertTriangle, Frown, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const FunnyInfographic = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });

  const selfSabotage = [
    { icon: Clock, title: "DIY Design Disasters", stat: "47 hours/week", desc: "Spent watching Canva tutorials while your competitors hire professionals", color: "bg-red-500" },
    { icon: DollarSign, title: "Money Left on Table", stat: "$127K/year", desc: "Revenue you're missing because your website looks like it's from 2009", color: "bg-orange-500" },
    { icon: Brain, title: "Mental Breakdowns", stat: "3.7 per week", desc: "Crying over why Instagram keeps changing its algorithm", color: "bg-yellow-500" },
    { icon: Coffee, title: "Caffeine Dependency", stat: "∞ cups", desc: "Needed to stay awake while editing that 'quick' video at 3am", color: "bg-amber-500" },
  ];

  const withUkiyo = [
    { icon: TrendingDown, stat: "0 hrs", label: "Wasted on DIY fails" },
    { icon: DollarSign, stat: "+$340%", label: "Average revenue growth" },
    { icon: Brain, stat: "100%", label: "Sanity preserved" },
    { icon: Clock, stat: "1000+ hrs", label: "Saved annually" },
  ];

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Marble background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-white/[0.02] blur-[120px]" />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-medium text-red-400/70 tracking-[0.3em] uppercase block mb-5">(Brutal Honesty Incoming)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Businesses Are <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400">Playing With Themselves</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            ...by not working with us. Here's what "doing it yourself" actually looks like:
          </p>
        </motion.div>

        {/* Main Infographic */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* Left: The Self-Sabotage Side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-red-500/10 rounded-full blur-2xl" />
            
            <div className="relative bg-white/[0.02] border-2 border-dashed border-red-500/30 rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-8 bg-[repeating-linear-gradient(45deg,#fbbf24,#fbbf24_10px,#000_10px,#000_20px)] opacity-30" />
              
              <div className="flex items-center gap-3 mb-8 pt-4">
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-red-400">WITHOUT UKIYO</h3>
                  <p className="text-white/40 text-sm">The struggle is real (and expensive)</p>
                </div>
              </div>

              <div className="space-y-4">
                {selfSabotage.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/[0.05]"
                  >
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-white">{item.title}</h4>
                        <span className="text-lg font-black text-red-400">{item.stat}</span>
                      </div>
                      <p className="text-white/40 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.8, type: "spring" }}
                className="absolute -bottom-6 -right-6 w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center"
              >
                <Frown className="w-12 h-12 text-red-400/50" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: With Ukiyo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl" />
            
            <div className="relative bg-white rounded-3xl p-8 text-black h-full">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-green-600">WITH UKIYO</h3>
                  <p className="text-black/40 text-sm">Let the grown-ups handle it</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                {withUkiyo.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="text-center p-6 bg-black/[0.03] rounded-xl border border-black/5"
                  >
                    <item.icon className="w-6 h-6 text-green-600 mx-auto mb-2" />
                    <p className="text-3xl font-black text-green-600 mb-1">{item.stat}</p>
                    <p className="text-black/50 text-xs">{item.label}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1 }}
                className="text-center"
              >
                <p className="text-black/60 mb-6">
                  "We went from chaos to clarity. Now I actually have time for hobbies."
                  <br />
                  <span className="text-black/40 text-sm">— Every Ukiyo client ever</span>
                </p>
                
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-4 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 mx-auto"
                  >
                    Stop Playing With Yourself
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">The Math Doesn't Lie</h3>
            <p className="text-white/50">Average business owner's time and money wasted annually</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-red-500/10 rounded-xl border border-red-500/20">
              <p className="text-5xl font-black text-red-400 mb-2">2,080</p>
              <p className="text-red-400/70 text-sm font-medium">Hours lost to DIY marketing</p>
              <p className="text-red-400/40 text-xs mt-1">(That's 52 weeks of full-time work)</p>
            </div>
            
            <div className="text-center p-6 bg-orange-500/10 rounded-xl border border-orange-500/20">
              <p className="text-5xl font-black text-orange-400 mb-2">$89K</p>
              <p className="text-orange-400/70 text-sm font-medium">Avg. lost revenue opportunity</p>
              <p className="text-orange-400/40 text-xs mt-1">(From poor branding & no automation)</p>
            </div>
            
            <div className="text-center p-6 bg-yellow-500/10 rounded-xl border border-yellow-500/20">
              <p className="text-5xl font-black text-yellow-400 mb-2">847</p>
              <p className="text-yellow-400/70 text-sm font-medium">Gray hairs grown prematurely</p>
              <p className="text-yellow-400/40 text-xs mt-1">(Okay we made this one up, but still)</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FunnyInfographic;
