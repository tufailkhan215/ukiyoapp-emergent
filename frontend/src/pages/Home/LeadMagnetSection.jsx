import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Download, Mail, ArrowRight, Check, FileText, Video, Zap } from 'lucide-react';

const LeadMagnetSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
    }
  };

  const bonuses = [
    { icon: FileText, title: '100-Point Brand Audit Checklist', value: '$297' },
    { icon: Video, title: '3-Part Video Training Series', value: '$497' },
    { icon: Zap, title: 'AI Automation Templates Pack', value: '$197' }
  ];

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_60%)]" />
      
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
          >
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">(Free Resources)</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Get Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">$991 Value</span> Resource Pack Free
            </h2>
            <p className="text-lg text-white/40 mb-8">
              The exact frameworks, templates, and strategies we use to help brands scale from $10K to $100K+ monthly.
            </p>

            <div className="space-y-4 mb-8">
              {bonuses.map((bonus, index) => (
                <motion.div
                  key={bonus.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center">
                    <bonus.icon className="w-5 h-5 text-white/60" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{bonus.title}</p>
                  </div>
                  <span className="text-white/40 text-sm line-through">{bonus.value}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Check className="w-4 h-4 text-green-400" />
              <span>No spam, ever. Unsubscribe anytime.</span>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-white/[0.02] border border-white/[0.05] p-8 lg:p-10"
          >
            {!isSubmitted ? (
              <>
                <div className="flex items-center gap-3 mb-6">
                  <Download className="w-6 h-6 text-white/60" />
                  <h3 className="text-xl font-bold text-white">Instant Download</h3>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label className="text-white/60 text-sm block mb-2">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full bg-white/[0.03] border border-white/10 rounded-lg pl-12 pr-4 py-4 text-white placeholder:text-white/30 focus:outline-none focus:border-white/30"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-white text-black rounded-lg font-bold text-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                  >
                    Get Free Access
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>

                <p className="text-white/30 text-xs text-center mt-6">
                  Join 2,847+ entrepreneurs who've downloaded this resource
                </p>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Check Your Email!</h3>
                <p className="text-white/40">Your resource pack is on its way.</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LeadMagnetSection;
