import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight, Zap, MessageSquare, Calendar, ShoppingCart, HelpCircle, Users, Package, Star } from 'lucide-react';

// Floating particle system
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/20 rounded-full"
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            y: [null, '-100%'],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            delay: Math.random() * 5
          }}
        />
      ))}
    </div>
  );
};

// Morphing background orb
const MorphingOrb = ({ isActive }) => (
  <motion.div 
    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
    animate={{ 
      scale: isActive ? [1, 1.2, 1] : 1,
      opacity: isActive ? 0.15 : 0.05
    }}
    transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
    style={{
      background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
      filter: 'blur(40px)'
    }}
  />
);

// Icon map for use cases
const iconMap = {
  'Customer Support': MessageSquare,
  'Sales Lead': Zap,
  'Product': Package,
  'Appointment': Calendar,
  'FAQ': HelpCircle,
  'Onboarding': Users,
  'Order': ShoppingCart,
  'Feedback': Star,
  default: Sparkles
};

const getIcon = (text) => {
  for (const [key, Icon] of Object.entries(iconMap)) {
    if (text.toLowerCase().includes(key.toLowerCase())) return Icon;
  }
  return iconMap.default;
};

// Use case descriptions
const useCaseDescriptions = {
  'Customer Support Automation': {
    title: 'Customer Support Automation',
    desc: 'Deliver instant, 24/7 support that delights customers. Our AI handles inquiries, resolves issues, and escalates when needed—reducing response time by 95%.',
    benefits: ['95% faster response times', 'Handle 10x more tickets', '24/7 availability', 'Seamless human handoff'],
    result: 'Brands see 40% reduction in support costs within 60 days.'
  },
  'Sales Lead Qualification': {
    title: 'Sales Lead Qualification',
    desc: 'Turn every visitor into a qualified opportunity. AI engages prospects, asks the right questions, and delivers sales-ready leads to your team.',
    benefits: ['3x more qualified leads', 'Instant lead scoring', 'Smart conversation flows', 'CRM integration'],
    result: 'Average deal size increases 25% with pre-qualified leads.'
  },
  'Product Recommendations': {
    title: 'Product Recommendations',
    desc: 'Personalized product suggestions that convert. AI analyzes behavior and preferences to surface exactly what customers want.',
    benefits: ['35% higher AOV', 'Personalized experiences', 'Cross-sell opportunities', 'Behavior tracking'],
    result: 'E-commerce brands see 28% revenue lift from smart recommendations.'
  },
  'Appointment Scheduling': {
    title: 'Appointment Scheduling',
    desc: 'Effortless booking that fills your calendar. AI handles availability, confirmations, and reminders—so you never miss a meeting.',
    benefits: ['Zero double-bookings', 'Automatic reminders', 'Time zone smart', 'Calendar sync'],
    result: 'Service businesses see 50% reduction in no-shows.'
  },
  'FAQ & Knowledge Base': {
    title: 'FAQ & Knowledge Base',
    desc: 'Intelligent self-service that actually works. AI understands questions and delivers accurate answers from your knowledge base.',
    benefits: ['80% deflection rate', 'Always accurate', 'Learns over time', 'Multi-language'],
    result: 'Support teams reclaim 30+ hours per week.'
  },
  'Onboarding Assistance': {
    title: 'Onboarding Assistance',
    desc: 'Guide new customers to success. AI provides personalized onboarding paths that increase activation and retention.',
    benefits: ['2x faster activation', 'Personalized journeys', 'Progress tracking', 'Proactive help'],
    result: '65% improvement in time-to-value for new customers.'
  },
  'Order Status Updates': {
    title: 'Order Status Updates',
    desc: 'Proactive order communication that builds trust. AI keeps customers informed at every step—before they even ask.',
    benefits: ['90% fewer "where\'s my order" calls', 'Real-time tracking', 'Proactive alerts', 'Multi-channel'],
    result: 'CSAT scores increase 35% with proactive updates.'
  },
  'Feedback Collection': {
    title: 'Feedback Collection',
    desc: 'Capture insights at the perfect moment. AI collects feedback naturally, analyzes sentiment, and surfaces actionable insights.',
    benefits: ['4x response rates', 'Sentiment analysis', 'Trend detection', 'Actionable insights'],
    result: 'Product teams make 60% faster decisions with real-time feedback.'
  }
};

// Single use case card
const UseCaseCard = ({ text, index, isSelected, onClick, totalCards }) => {
  const Icon = getIcon(text);
  const angle = (index / totalCards) * 360;
  const isHovered = useState(false)[0];
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: 'spring',
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.05, 
        y: -10,
        transition: { duration: 0.3 }
      }}
      onClick={onClick}
      className={`
        group relative cursor-pointer
        ${isSelected ? 'z-20' : 'z-10'}
      `}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))',
          filter: 'blur(10px)'
        }}
      />
      
      {/* Card */}
      <div className={`
        relative px-6 py-5 rounded-2xl border transition-all duration-500
        ${isSelected 
          ? 'bg-white/10 border-white/30 shadow-2xl shadow-white/10' 
          : 'bg-white/[0.02] border-white/[0.08] hover:bg-white/[0.05] hover:border-white/20'
        }
      `}>
        {/* Floating icon */}
        <motion.div
          className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-black border border-white/20 flex items-center justify-center"
          animate={{ 
            y: [0, -5, 0],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ 
            duration: 3 + index * 0.5, 
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          <Icon className="w-4 h-4 text-white/60" />
        </motion.div>
        
        {/* Content */}
        <div className="flex items-center gap-3">
          <span className="text-white/90 font-medium">{text}</span>
          <motion.div
            animate={{ x: isSelected ? 5 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ArrowRight className={`w-4 h-4 transition-all duration-300 ${isSelected ? 'text-white' : 'text-white/30 group-hover:text-white/60'}`} />
          </motion.div>
        </div>
        
        {/* Animated underline */}
        <motion.div
          className="absolute bottom-0 left-1/2 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
          initial={{ width: 0, x: '-50%' }}
          whileHover={{ width: '80%' }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

// Expanded detail modal
const UseCaseDetail = ({ useCase, onClose }) => {
  const data = useCaseDescriptions[useCase] || {
    title: useCase,
    desc: 'Streamline this aspect of your business with intelligent automation that works 24/7.',
    benefits: ['Increased efficiency', 'Reduced costs', 'Better experiences', 'Scalable solution'],
    result: 'See measurable results within 30 days.'
  };
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      {/* Backdrop with blur */}
      <motion.div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      
      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50, rotateX: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 50 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-2xl w-full"
      >
        {/* Floating particles around modal */}
        <div className="absolute -inset-20 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/30 rounded-full"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`
              }}
              animate={{
                y: [0, -20, 0],
                x: [0, Math.random() * 20 - 10, 0],
                opacity: [0.3, 0.8, 0.3]
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: i * 0.3
              }}
            />
          ))}
        </div>
        
        {/* Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-3xl blur-xl" />
        
        {/* Content */}
        <div className="relative bg-black/90 border border-white/20 rounded-2xl overflow-hidden">
          {/* Header with animated gradient */}
          <div className="relative p-8 pb-0">
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/50 to-transparent"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5 text-white/60" />
            </button>
            
            <motion.h3 
              className="text-3xl font-bold text-white mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              {data.title}
            </motion.h3>
            
            <motion.p 
              className="text-lg text-white/60 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {data.desc}
            </motion.p>
          </div>
          
          {/* Benefits */}
          <div className="p-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <p className="text-xs text-white/40 uppercase tracking-wider mb-4">Key Benefits</p>
              <div className="grid grid-cols-2 gap-3">
                {data.benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white/[0.03] border border-white/[0.05]"
                  >
                    <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-3 h-3 text-white/60" />
                    </div>
                    <span className="text-sm text-white/70">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            {/* Result highlight */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-6 p-4 rounded-xl bg-gradient-to-r from-white/[0.05] to-transparent border-l-2 border-white/30"
            >
              <p className="text-white/80 font-medium">{data.result}</p>
            </motion.div>
            
            {/* CTA */}
            <motion.a
              href="https://tidycal.com/salesautomateiq"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="mt-6 w-full py-4 bg-white text-black rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
            >
              Get This For Your Business
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Main component
const UseCasesSection4D = ({ useCases }) => {
  const [selectedUseCase, setSelectedUseCase] = useState(null);
  const [isAnyHovered, setIsAnyHovered] = useState(false);
  
  return (
    <section className="relative py-28 lg:py-40 bg-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <MorphingOrb isActive={isAnyHovered || selectedUseCase} />
      <FloatingParticles />
      
      {/* Decorative grid lines */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '50px 50px'
      }} />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4"
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            (Perfect For)
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Cases</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">Click any use case to explore how it can transform your business</p>
        </motion.div>
        
        {/* Use case grid */}
        <div 
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4"
          onMouseEnter={() => setIsAnyHovered(true)}
          onMouseLeave={() => setIsAnyHovered(false)}
        >
          {useCases.map((useCase, index) => (
            <UseCaseCard
              key={useCase}
              text={useCase}
              index={index}
              isSelected={selectedUseCase === useCase}
              onClick={() => setSelectedUseCase(useCase)}
              totalCards={useCases.length}
            />
          ))}
        </div>
      </div>
      
      {/* Detail modal */}
      <AnimatePresence>
        {selectedUseCase && (
          <UseCaseDetail
            useCase={selectedUseCase}
            onClose={() => setSelectedUseCase(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default UseCasesSection4D;
