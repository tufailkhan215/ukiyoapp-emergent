import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight } from 'lucide-react';

// Use case descriptions
const getUseCaseData = (useCase) => {
  const descriptions = {
    'Customer Support Automation': {
      title: 'Customer Support Automation',
      desc: 'Deliver instant, 24/7 support that delights customers. Our AI handles inquiries, resolves issues, and escalates when needed.',
      benefits: ['95% faster response', 'Handle 10x tickets', '24/7 availability', 'Human handoff'],
      result: '40% reduction in support costs within 60 days.'
    },
    'Sales Lead Qualification': {
      title: 'Sales Lead Qualification',
      desc: 'Turn every visitor into a qualified opportunity. AI engages prospects and delivers sales-ready leads.',
      benefits: ['3x qualified leads', 'Lead scoring', 'Smart flows', 'CRM sync'],
      result: '25% increase in average deal size.'
    },
    'Product Recommendations': {
      title: 'Product Recommendations',
      desc: 'Personalized product suggestions that convert. AI surfaces exactly what customers want.',
      benefits: ['35% higher AOV', 'Personalized UX', 'Cross-sell', 'Behavior tracking'],
      result: '28% revenue lift from recommendations.'
    },
    'Appointment Scheduling': {
      title: 'Appointment Scheduling',
      desc: 'Effortless booking that fills your calendar. AI handles availability and reminders.',
      benefits: ['Zero double-bookings', 'Auto reminders', 'Time zone smart', 'Calendar sync'],
      result: '50% reduction in no-shows.'
    }
  };
  return descriptions[useCase] || {
    title: useCase,
    desc: 'Streamline this aspect of your business with intelligent automation.',
    benefits: ['Efficiency', 'Cost savings', 'Better UX', 'Scalable'],
    result: 'See results within 30 days.'
  };
};

// Simple animated card
const UseCaseCard = ({ text, index, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ scale: 1.03, y: -5 }}
    onClick={onClick}
    className="group cursor-pointer relative"
    data-testid={`use-case-card-${index}`}
  >
    <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-white/10 to-white/5 opacity-0 group-hover:opacity-100 blur-lg transition-opacity" />
    <div className="relative px-6 py-5 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20 transition-all">
      <div className="flex items-center justify-between">
        <span className="text-white/90 font-medium">{text}</span>
        <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white/60 transition-colors" />
      </div>
    </div>
  </motion.div>
);

// Detail modal  
const UseCaseModal = ({ useCase, onClose }) => {
  const data = getUseCaseData(useCase);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
      data-testid="use-case-modal"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-xl w-full"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-white/10 to-white/5 rounded-2xl blur-xl" />
        
        <div className="relative bg-black/90 border border-white/20 rounded-2xl p-8">
          <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10" data-testid="modal-close-button">
            <X className="w-5 h-5 text-white/60" />
          </button>
          
          <h3 className="text-2xl font-bold text-white mb-4">{data.title}</h3>
          <p className="text-white/60 mb-6">{data.desc}</p>
          
          <div className="grid grid-cols-2 gap-3 mb-6">
            <BenefitItem text={data.benefits[0]} />
            <BenefitItem text={data.benefits[1]} />
            <BenefitItem text={data.benefits[2]} />
            <BenefitItem text={data.benefits[3]} />
          </div>
          
          <div className="p-4 rounded-xl bg-white/[0.03] border-l-2 border-white/30 mb-6">
            <p className="text-white/80 font-medium">{data.result}</p>
          </div>
          
          <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer" className="block" data-testid="modal-cta-link">
            <button className="w-full py-4 bg-white text-black rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition" data-testid="modal-cta-button">
              Get This For Your Business <ArrowRight className="w-5 h-5" />
            </button>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BenefitItem = ({ text }) => (
  <div className="flex items-center gap-2 p-3 rounded-lg bg-white/[0.03] border border-white/[0.05]">
    <Sparkles className="w-4 h-4 text-white/50 flex-shrink-0" />
    <span className="text-sm text-white/70">{text}</span>
  </div>
);

// Main component
const UseCasesSection4D = ({ useCases }) => {
  const [selected, setSelected] = useState(null);
  
  return (
    <section className="relative py-28 lg:py-40 bg-black overflow-hidden" data-testid="use-cases-section-4d">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Perfect For)</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Cases</span></h2>
          <p className="text-white/40 max-w-xl mx-auto">Click any use case to explore how it transforms your business</p>
        </motion.div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <UseCaseCard text={useCases[0]} index={0} onClick={() => setSelected(useCases[0])} />
          <UseCaseCard text={useCases[1]} index={1} onClick={() => setSelected(useCases[1])} />
          <UseCaseCard text={useCases[2]} index={2} onClick={() => setSelected(useCases[2])} />
          <UseCaseCard text={useCases[3]} index={3} onClick={() => setSelected(useCases[3])} />
          <UseCaseCard text={useCases[4]} index={4} onClick={() => setSelected(useCases[4])} />
          <UseCaseCard text={useCases[5]} index={5} onClick={() => setSelected(useCases[5])} />
          <UseCaseCard text={useCases[6]} index={6} onClick={() => setSelected(useCases[6])} />
          <UseCaseCard text={useCases[7]} index={7} onClick={() => setSelected(useCases[7])} />
        </div>
      </div>
      
      <AnimatePresence>
        {selected && <UseCaseModal useCase={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default UseCasesSection4D;
