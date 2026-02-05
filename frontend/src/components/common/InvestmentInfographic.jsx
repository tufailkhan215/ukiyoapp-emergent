import React from 'react';
import { motion } from 'framer-motion';
import { TrendingDown, TrendingUp, DollarSign, Clock, XCircle, CheckCircle, Skull, Trophy, AlertTriangle, Target, ArrowRight } from 'lucide-react';

const InvestmentInfographic = () => {
  return (
    <section className="relative py-12 lg:py-16 bg-black overflow-hidden" data-testid="investment-infographic">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">
            (The Hard Truth)
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-2">
            F*CK AROUND
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
              & FIND OUT
            </span>
          </h2>
          <p className="text-base text-white/50 max-w-2xl mx-auto">
            The real cost of "saving money" on your brand. 
            <span className="text-white/70 font-medium"> Spoiler: it's expensive.</span>
          </p>
        </motion.div>
        
        {/* Two Columns */}
        <div className="grid lg:grid-cols-2 gap-4 mb-8">
          {/* Budget Route */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative p-5 rounded-2xl bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30"
          >
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-xl bg-black flex items-center justify-center text-2xl border border-red-500/30">
              💀
            </div>
            
            <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-black/50 text-red-400 text-xs font-bold uppercase tracking-wider mb-3">
              <TrendingDown className="w-3 h-3" />
              F*ck Around
            </div>
            <h3 className="text-xl font-bold text-white mb-1">The "Budget" Route</h3>
            
            <div className="flex items-center gap-4 text-xs mb-4">
              <div className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-white/40" />
                <span className="text-white/70">$500 - $2K</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-white/40" />
                <span className="text-white/70">2 weeks</span>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/50">Generic template that looks like everyone else</span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/50">Developer ghosts you after 3 revisions</span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/50">Site breaks on mobile (discovered by your biggest client)</span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/50">SEO? Never heard of her</span>
              </div>
              <div className="flex items-start gap-2">
                <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/50">You rebuild it in 6 months anyway</span>
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-black/30 border border-red-500/30">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-0.5">True Cost</div>
              <div className="text-base font-bold text-red-400">$15K+ (time wasted, lost clients, rebuild)</div>
            </div>
          </motion.div>
          
          {/* Investment Route */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative p-5 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/20 border border-emerald-500/30"
          >
            <div className="absolute -top-2 -right-2 w-12 h-12 rounded-xl bg-black flex items-center justify-center text-2xl border border-emerald-500/30">
              🏆
            </div>
            
            <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-black/50 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <TrendingUp className="w-3 h-3" />
              Do It Right
            </div>
            <h3 className="text-xl font-bold text-white mb-1">The "Investment" Route</h3>
            
            <div className="flex items-center gap-4 text-xs mb-4">
              <div className="flex items-center gap-1">
                <DollarSign className="w-3 h-3 text-white/40" />
                <span className="text-white/70">$5K - $25K+</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-white/40" />
                <span className="text-white/70">4-8 weeks</span>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/70">Custom design that makes competitors jealous</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/70">Actually converts visitors into customers</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/70">Works flawlessly on every device</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/70">SEO optimized from day one</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-xs text-white/70">Scales with your business for years</span>
              </div>
            </div>
            
            <div className="p-3 rounded-lg bg-black/30 border border-emerald-500/30">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-0.5">Return</div>
              <div className="text-base font-bold text-emerald-400">ROI: 300-1000% in first year</div>
            </div>
          </motion.div>
        </div>
        
        {/* Math Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
            <h3 className="text-xl font-bold text-white mb-4 text-center">The Math Don't Lie</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                <Skull className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-red-400 mb-1">$1,500</div>
                <div className="text-xs text-white/50 mb-2">Initial "savings"</div>
                <div className="text-[10px] text-white/30">
                  + $5K lost clients<br/>+ $3K fixes<br/>+ $8K rebuild<br/>
                  <span className="text-red-400 font-bold">= $17,500 total</span>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="text-3xl font-black text-white/20">VS</div>
              </div>
              
              <div className="text-center p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <Trophy className="w-8 h-8 text-emerald-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-emerald-400 mb-1">$10,000</div>
                <div className="text-xs text-white/50 mb-2">Quality investment</div>
                <div className="text-[10px] text-white/30">
                  + $0 fixes<br/>+ $0 rebuilds<br/>+ $50K new business<br/>
                  <span className="text-emerald-400 font-bold">= $40K profit</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <div className="inline-block p-5 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
            <div className="text-xl md:text-2xl font-bold text-white/80 italic mb-2">
              "Cheap work ain't good, good work ain't cheap."
            </div>
            <div className="text-white/40 text-xs">— Every experienced business owner ever</div>
          </div>
        </motion.div>
        
        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-lg font-bold text-white mb-4 text-center">6 Months Later...</h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-red-400" />
                <span className="text-white font-semibold text-sm">The "Budget" Client</span>
              </div>
              <div className="space-y-1 text-xs text-white/50">
                <p>• On their 3rd designer</p>
                <p>• Lost 2 major deals due to "unprofessional website"</p>
                <p>• Still explaining why the contact form doesn't work</p>
                <p>• Considering just using a Wix template</p>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-emerald-400" />
                <span className="text-white font-semibold text-sm">The "Investment" Client</span>
              </div>
              <div className="space-y-1 text-xs text-white/50">
                <p>• Closed 15 new clients directly from website</p>
                <p>• Featured in industry publication</p>
                <p>• Competitors asking "who did your branding?"</p>
                <p>• Planning expansion into new market</p>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-white/50 mb-4 text-sm">Ready to do it right the first time?</p>
          <a 
            href="https://tidycal.com/salesautomateiq" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors group text-sm"
          >
            <span>Let's Talk</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestmentInfographic;
