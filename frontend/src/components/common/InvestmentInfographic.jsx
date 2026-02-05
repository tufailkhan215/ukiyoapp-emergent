import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingDown, TrendingUp, DollarSign, Clock, AlertTriangle, CheckCircle, XCircle, Skull, Trophy, Target, Zap, ArrowRight } from 'lucide-react';

// The "F*ck Around & Find Out" Investment Infographic
const InvestmentInfographic = () => {
  const [activeScenario, setActiveScenario] = useState(null);
  
  const scenarios = [
    {
      id: 'cheap',
      title: 'The "Budget" Route',
      emoji: '💀',
      icon: TrendingDown,
      tagline: 'F*ck Around',
      cost: '$500 - $2K',
      timeline: '2 weeks',
      outcome: 'Find Out',
      results: [
        { text: 'Generic template that looks like everyone else', bad: true },
        { text: 'Developer ghosts you after 3 revisions', bad: true },
        { text: 'Site breaks on mobile (discovered by your biggest client)', bad: true },
        { text: 'SEO? Never heard of her', bad: true },
        { text: 'You rebuild it in 6 months anyway', bad: true },
      ],
      realCost: '$15K+ (including time wasted, lost clients, rebuild)',
      color: 'from-red-500/20 to-orange-500/20',
      borderColor: 'border-red-500/30',
      textColor: 'text-red-400',
    },
    {
      id: 'premium',
      title: 'The "Investment" Route',
      emoji: '🏆',
      icon: TrendingUp,
      tagline: 'Do It Right',
      cost: '$5K - $25K+',
      timeline: '4-8 weeks',
      outcome: 'Win',
      results: [
        { text: 'Custom design that makes competitors jealous', bad: false },
        { text: 'Actually converts visitors into customers', bad: false },
        { text: 'Works flawlessly on every device', bad: false },
        { text: 'SEO optimized from day one', bad: false },
        { text: 'Scales with your business for years', bad: false },
      ],
      realCost: 'ROI: 300-1000% in first year',
      color: 'from-emerald-500/20 to-green-500/20',
      borderColor: 'border-emerald-500/30',
      textColor: 'text-emerald-400',
    }
  ];
  
  const funnyQuotes = [
    '"Cheap work ain\'t good, good work ain\'t cheap."',
    '"Pay peanuts, get monkeys."',
    '"The bitterness of poor quality lingers long after the sweetness of low price."',
  ];
  
  const randomQuote = funnyQuotes[Math.floor(Math.random() * funnyQuotes.length)];
  
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden" data-testid="investment-infographic">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
            (The Hard Truth)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            F*CK AROUND
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
              & FIND OUT
            </span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto">
            The real cost of "saving money" on your brand. 
            <span className="text-white/70 font-medium"> Spoiler: it's expensive.</span>
          </p>
        </motion.div>
        
        {/* Two Path Comparison */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {scenarios.map((scenario, index) => (
            <motion.div
              key={scenario.id}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              onMouseEnter={() => setActiveScenario(scenario.id)}
              onMouseLeave={() => setActiveScenario(null)}
              className={`relative group cursor-pointer`}
            >
              <div className={`relative p-8 rounded-3xl bg-gradient-to-br ${scenario.color} border ${scenario.borderColor} transition-all duration-500 ${activeScenario === scenario.id ? 'scale-[1.02]' : ''}`}>
                {/* Corner Badge */}
                <div className={`absolute -top-3 -right-3 w-16 h-16 rounded-2xl bg-black flex items-center justify-center text-3xl border ${scenario.borderColor}`}>
                  {scenario.emoji}
                </div>
                
                {/* Header */}
                <div className="mb-6">
                  <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/50 ${scenario.textColor} text-xs font-bold uppercase tracking-wider mb-4`}>
                    <scenario.icon className="w-3 h-3" />
                    {scenario.tagline}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{scenario.title}</h3>
                  
                  {/* Cost & Timeline */}
                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-4 h-4 text-white/40" />
                      <span className="text-white/70">{scenario.cost}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-white/40" />
                      <span className="text-white/70">{scenario.timeline}</span>
                    </div>
                  </div>
                </div>
                
                {/* Results List */}
                <div className="space-y-3 mb-6">
                  {scenario.results.map((result, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + (i * 0.1) }}
                      className="flex items-start gap-3"
                    >
                      {result.bad ? (
                        <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                      )}
                      <span className={`text-sm ${result.bad ? 'text-white/50' : 'text-white/70'}`}>
                        {result.text}
                      </span>
                    </motion.div>
                  ))}
                </div>
                
                {/* Real Cost */}
                <div className={`p-4 rounded-xl bg-black/30 border ${scenario.borderColor}`}>
                  <div className="text-xs text-white/40 uppercase tracking-wider mb-1">
                    {scenario.id === 'cheap' ? 'True Cost' : 'Return'}
                  </div>
                  <div className={`text-lg font-bold ${scenario.textColor}`}>
                    {scenario.realCost}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* The Math Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              The Math Don't Lie 📊
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* Cheap Route Math */}
              <div className="text-center p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
                <Skull className="w-10 h-10 text-red-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-red-400 mb-2">$1,500</div>
                <div className="text-sm text-white/50 mb-4">Initial "savings"</div>
                <div className="text-xs text-white/30">
                  + $5K lost clients<br/>
                  + $3K fixes<br/>
                  + $8K rebuild<br/>
                  <span className="text-red-400 font-bold">= $17,500 total</span>
                </div>
              </div>
              
              {/* VS */}
              <div className="flex items-center justify-center">
                <div className="text-4xl font-black text-white/20">VS</div>
              </div>
              
              {/* Premium Route Math */}
              <div className="text-center p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
                <Trophy className="w-10 h-10 text-emerald-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-emerald-400 mb-2">$10,000</div>
                <div className="text-sm text-white/50 mb-4">Quality investment</div>
                <div className="text-xs text-white/30">
                  + $0 fixes<br/>
                  + $0 rebuilds<br/>
                  + $50K new business<br/>
                  <span className="text-emerald-400 font-bold">= $40K profit</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* Quote Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10">
            <div className="text-2xl md:text-3xl font-bold text-white/80 italic mb-4">
              {randomQuote}
            </div>
            <div className="text-white/40 text-sm">— Every experienced business owner ever</div>
          </div>
        </motion.div>
        
        {/* Timeline Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-xl font-bold text-white mb-8 text-center">
            6 Months Later...
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Cheap Route Timeline */}
            <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                <span className="text-white font-semibold">The "Budget" Client</span>
              </div>
              <div className="space-y-2 text-sm text-white/50">
                <p>• On their 3rd designer</p>
                <p>• Lost 2 major deals due to "unprofessional website"</p>
                <p>• Still explaining to clients why the contact form doesn't work</p>
                <p>• Considering just using a Wix template</p>
              </div>
            </div>
            
            {/* Premium Route Timeline */}
            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-4">
                <Target className="w-6 h-6 text-emerald-400" />
                <span className="text-white font-semibold">The "Investment" Client</span>
              </div>
              <div className="space-y-2 text-sm text-white/50">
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
          <p className="text-white/50 mb-6">
            Ready to do it right the first time?
          </p>
          <a 
            href="https://tidycal.com/salesautomateiq" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors group"
          >
            <span>Let's Talk</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestmentInfographic;
