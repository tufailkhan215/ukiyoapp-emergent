import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ArrowRight, Sparkles } from 'lucide-react';

// Simplified use case data inline
const useCaseInfo = {
  'Customer Support Automation': { tagline: 'Never Miss a Customer Question Again', desc: 'Deploy AI-powered support that handles inquiries instantly, 24/7.', benefits: ['95% Faster', 'Handle 10x', '24/7 Live', 'Smart Handoff'], result: '40%', resultText: 'reduction in support costs', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80' },
  'Sales Lead Qualification': { tagline: 'Only Talk to Ready-to-Buy Prospects', desc: 'AI qualifies every lead before they reach your sales team.', benefits: ['3x Leads', 'Instant Score', 'Smart Flow', 'CRM Sync'], result: '25%', resultText: 'increase in deal size', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' },
  'Product Recommendations': { tagline: 'Show Customers Exactly What They Want', desc: 'AI analyzes behavior to surface perfect product suggestions.', benefits: ['+35% AOV', 'Personalized', 'Cross-sell', 'Behavior AI'], result: '28%', resultText: 'revenue lift', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80' },
  'Appointment Scheduling': { tagline: 'Fill Your Calendar on Autopilot', desc: 'Let AI handle booking, rescheduling, and reminders.', benefits: ['Zero Conflicts', 'Auto Remind', 'Time Zones', 'Cal Sync'], result: '50%', resultText: 'reduction in no-shows', img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80' },
  'FAQ & Knowledge Base': { tagline: 'Instant Answers, Zero Wait Time', desc: 'Transform your knowledge base into an intelligent assistant.', benefits: ['80% Deflect', '99% Accurate', 'Auto-Learn', '40+ Languages'], result: '30+', resultText: 'hours saved weekly', img: 'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?w=600&q=80' },
  'Onboarding Assistance': { tagline: 'Guide Every Customer to Success', desc: 'Personalized onboarding flows that adapt to each user.', benefits: ['2x Activation', 'Custom Path', 'Progress Track', 'Proactive'], result: '65%', resultText: 'faster time-to-value', img: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80' },
  'Order Status Updates': { tagline: 'Proactive Communication, Happy Customers', desc: 'Keep customers informed at every step before they ask.', benefits: ['-90% Tickets', 'Real-Time', 'Multi-Channel', 'Delay Alert'], result: '35%', resultText: 'CSAT increase', img: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80' },
  'Feedback Collection': { tagline: 'Capture Insights at the Perfect Moment', desc: 'AI-powered surveys that ask the right questions at the right time.', benefits: ['4x Response', 'Sentiment AI', 'Trend Alert', 'Action Items'], result: '60%', resultText: 'faster decisions', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80' },
  'E-commerce Sales': { tagline: 'Convert Browsers Into Buyers', desc: 'AI sales assistant that engages visitors and guides to purchase.', benefits: ['+35% Conv', 'Product Expert', 'Objections', 'Cart Save'], result: '$2.4M', resultText: 'additional revenue', img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80' },
  'Service Booking': { tagline: 'Book Appointments 24/7', desc: 'Never lose a booking to business hours again.', benefits: ['Always Open', 'Staff Match', 'Instant', 'Reschedule'], result: '45%', resultText: 'more bookings', img: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80' },
  'Lead Generation': { tagline: 'Turn Every Visitor Into a Lead', desc: 'Engage visitors with intelligent conversations.', benefits: ['5x Leads', 'Smart Timing', 'Intent Signal', 'Auto Nurture'], result: '340%', resultText: 'lead increase', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80' },
  'Customer Support': { tagline: 'Support That Scales With You', desc: 'Handle thousands of conversations simultaneously.', benefits: ['<3s Response', '∞ Capacity', 'Smart Route', 'Full Context'], result: '85%', resultText: 'resolved by AI', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80' }
};

const getInfo = (name) => useCaseInfo[name] || { tagline: 'Transform Your Business', desc: 'Intelligent automation that works around the clock.', benefits: ['Efficiency', 'Cost Savings', 'Better UX', 'Scalable'], result: '30', resultText: 'days to results', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80' };

// Card Component
const Card = ({ text, index, onClick, isInView }) => {
  const info = getInfo(text);
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className="group cursor-pointer relative"
    >
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 blur-md transition-opacity" />
      <div className="relative bg-white/[0.02] border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/20 transition-all">
        <motion.div className="absolute -top-3 -right-2 w-10 h-10 rounded-xl bg-black border border-white/20 flex items-center justify-center" animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }}>
          <Sparkles className="w-4 h-4 text-white/60" />
        </motion.div>
        <h4 className="text-white font-semibold mb-2 pr-8">{text}</h4>
        <p className="text-white/40 text-sm mb-4">{info.tagline}</p>
        <div className="flex items-center gap-2 text-white/30 group-hover:text-white/60 transition-colors">
          <span className="text-xs uppercase tracking-wider">Explore</span>
          <ArrowRight className="w-3 h-3" />
        </div>
      </div>
    </motion.div>
  );
};

// Modal Component
const Modal = ({ useCase, onClose }) => {
  const info = getInfo(useCase);
  
  // Handle close on escape key
  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);
  
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />
      <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl">
        <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-white/5 rounded-2xl blur-xl" />
        <div className="relative bg-black/95 border border-white/15 rounded-2xl overflow-hidden">
          <button 
            onClick={(e) => { e.stopPropagation(); onClose(); }} 
            className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/20 hover:border-white/40 transition-all cursor-pointer"
            data-testid="modal-close-btn"
          >
            <X className="w-5 h-5 text-white" />
          </button>
          
          <div className="grid md:grid-cols-2">
            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white/60" />
                </div>
                <h2 className="text-2xl font-bold text-white">{useCase}</h2>
              </div>
              <p className="text-white/50 text-sm mb-2">{info.tagline}</p>
              <p className="text-white/60 mb-6">{info.desc}</p>
              
              <p className="text-[10px] text-white/40 uppercase tracking-widest mb-3">Key Benefits</p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                <BenefitBox text={info.benefits[0]} />
                <BenefitBox text={info.benefits[1]} />
                <BenefitBox text={info.benefits[2]} />
                <BenefitBox text={info.benefits[3]} />
              </div>
              
              <div className="p-4 rounded-xl bg-white/[0.03] border-l-2 border-white/30 mb-6">
                <span className="text-3xl font-black text-white">{info.result}</span>
                <p className="text-white/50 text-sm">{info.resultText}</p>
              </div>
              
              <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer" className="block">
                <button className="w-full py-4 bg-white text-black rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-100">
                  Get This For Your Business <ArrowRight className="w-5 h-5" />
                </button>
              </a>
            </div>
            
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent z-10" />
              <img src={info.img} alt="" className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BenefitBox = ({ text }) => (
  <div className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.03] border border-white/[0.05]">
    <Sparkles className="w-4 h-4 text-white/40 flex-shrink-0" />
    <span className="text-sm text-white/70">{text}</span>
  </div>
);

// Main Export
const UseCasesSection4D = ({ useCases }) => {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  
  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-center mb-16">
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">(Perfect For)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Cases</span></h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">Click any use case to see how it transforms your business</p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases[0] && <Card text={useCases[0]} index={0} onClick={() => setSelected(useCases[0])} isInView={isInView} />}
          {useCases[1] && <Card text={useCases[1]} index={1} onClick={() => setSelected(useCases[1])} isInView={isInView} />}
          {useCases[2] && <Card text={useCases[2]} index={2} onClick={() => setSelected(useCases[2])} isInView={isInView} />}
          {useCases[3] && <Card text={useCases[3]} index={3} onClick={() => setSelected(useCases[3])} isInView={isInView} />}
          {useCases[4] && <Card text={useCases[4]} index={4} onClick={() => setSelected(useCases[4])} isInView={isInView} />}
          {useCases[5] && <Card text={useCases[5]} index={5} onClick={() => setSelected(useCases[5])} isInView={isInView} />}
          {useCases[6] && <Card text={useCases[6]} index={6} onClick={() => setSelected(useCases[6])} isInView={isInView} />}
          {useCases[7] && <Card text={useCases[7]} index={7} onClick={() => setSelected(useCases[7])} isInView={isInView} />}
        </div>
      </div>
      
      <AnimatePresence>{selected && <Modal useCase={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </section>
  );
};

export default UseCasesSection4D;
