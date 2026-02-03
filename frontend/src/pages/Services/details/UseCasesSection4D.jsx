import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { X, ArrowRight, Headphones, Target, Sparkles, Calendar, BookOpen, Rocket, Truck, MessageCircle, ShoppingCart, Clock, Users, LifeBuoy, Search, TrendingUp, CalendarCheck, Package, RefreshCw, Instagram, FileText, Video, ShoppingBag, Layers, Smartphone, Mail, Megaphone } from 'lucide-react';
import { getUseCaseData } from '../../../data/useCaseData';

// Icon mapping
const iconComponents = {
  'headset': Headphones,
  'target': Target,
  'sparkles': Sparkles,
  'calendar': Calendar,
  'book': BookOpen,
  'rocket': Rocket,
  'truck': Truck,
  'message-circle': MessageCircle,
  'shopping-cart': ShoppingCart,
  'clock': Clock,
  'users': Users,
  'life-buoy': LifeBuoy,
  'search': Search,
  'trending-up': TrendingUp,
  'calendar-check': CalendarCheck,
  'package': Package,
  'refresh-cw': RefreshCw,
  'instagram': Instagram,
  'file-text': FileText,
  'video': Video,
  'shopping-bag': ShoppingBag,
  'layers': Layers,
  'smartphone': Smartphone,
  'mail': Mail,
  'megaphone': Megaphone
};

const getIconComponent = (iconName) => iconComponents[iconName] || Sparkles;

// Animated floating orbs background
const FloatingOrbs = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <motion.div
      className="absolute w-96 h-96 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)', left: '10%', top: '20%' }}
      animate={{ x: [0, 50, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
      transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute w-64 h-64 rounded-full"
      style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)', right: '15%', bottom: '30%' }}
      animate={{ x: [0, -40, 0], y: [0, 40, 0], scale: [1, 1.2, 1] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>
);

// Use Case Card with scroll animation
const UseCaseCard = ({ text, index, onClick, isInView }) => {
  const data = getUseCaseData(text);
  const Icon = getIconComponent(data.icon);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, type: 'spring', stiffness: 80 }}
      whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.25 } }}
      onClick={onClick}
      className="group cursor-pointer relative"
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-white/10 via-white/5 to-white/10 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500" />
      
      <div className="relative bg-white/[0.02] backdrop-blur-sm border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.04] hover:border-white/20 transition-all duration-500">
        {/* Floating icon */}
        <motion.div
          className="absolute -top-4 -right-2 w-12 h-12 rounded-xl bg-black border border-white/20 flex items-center justify-center shadow-xl"
          animate={{ y: [0, -6, 0], rotate: [0, 3, -3, 0] }}
          transition={{ duration: 4 + index * 0.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="w-5 h-5 text-white/70" />
        </motion.div>
        
        {/* Content */}
        <div className="pr-8">
          <h4 className="text-white font-semibold mb-2 group-hover:text-white transition-colors">{text}</h4>
          <p className="text-white/40 text-sm line-clamp-2">{data.tagline}</p>
        </div>
        
        {/* Arrow */}
        <div className="mt-4 flex items-center gap-2 text-white/30 group-hover:text-white/70 transition-colors">
          <span className="text-xs uppercase tracking-wider">Explore</span>
          <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
        </div>
        
        {/* Bottom line animation */}
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
          initial={{ width: 0 }}
          whileHover={{ width: '80%' }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
};

// Full Detail Modal
const UseCaseModal = ({ useCase, onClose }) => {
  const data = getUseCaseData(useCase);
  const Icon = getIconComponent(data.icon);
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      onClick={onClose}
    >
      {/* Backdrop */}
      <motion.div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />
      
      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto"
      >
        {/* Outer glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-white/10 via-white/5 to-white/10 rounded-3xl blur-xl" />
        
        <div className="relative bg-black/95 border border-white/15 rounded-2xl overflow-hidden">
          {/* Top gradient line */}
          <motion.div
            className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white/60" />
          </button>
          
          {/* Content Grid */}
          <div className="grid md:grid-cols-2 gap-0">
            {/* Left - Content */}
            <div className="p-8 md:p-10">
              {/* Icon + Title */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-start gap-4 mb-6"
              >
                <div className="w-14 h-14 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-7 h-7 text-white/70" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">{data.title}</h2>
                  <p className="text-white/50 text-sm">{data.tagline}</p>
                </div>
              </motion.div>
              
              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-white/60 leading-relaxed mb-8"
              >
                {data.description}
              </motion.p>
              
              {/* Benefits Grid */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mb-4">Key Benefits</p>
                <div className="grid grid-cols-2 gap-3">
                  {data.benefits.map((benefit, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.05] transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center flex-shrink-0">
                        <Sparkles className="w-4 h-4 text-white/50" />
                      </div>
                      <div>
                        <p className="text-white/80 text-sm font-medium">{benefit.text}</p>
                        <p className="text-white/40 text-xs">{benefit.stat}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
              
              {/* Result Highlight */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8 p-5 rounded-xl bg-gradient-to-r from-white/[0.05] to-transparent border-l-2 border-white/30"
              >
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white">{data.result.stat}</span>
                  <span className="text-white/60">{data.result.stat.includes('%') ? '' : '%'}</span>
                </div>
                <p className="text-white/50 text-sm mt-1">{data.result.text}</p>
              </motion.div>
              
              {/* CTA */}
              <motion.a
                href="https://tidycal.com/salesautomateiq"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 }}
                className="mt-8 w-full py-4 bg-white text-black rounded-full font-semibold flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors group"
              >
                {data.cta}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </motion.a>
            </div>
            
            {/* Right - Illustration */}
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent z-10" />
              <motion.img
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 0.6, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.7 }}
                src={data.illustration}
                alt={data.title}
                className="absolute inset-0 w-full h-full object-cover grayscale"
              />
              
              {/* Floating stats overlay */}
              <div className="absolute bottom-8 right-8 z-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="bg-black/80 backdrop-blur-md border border-white/10 rounded-xl p-4"
                >
                  <p className="text-white/40 text-xs uppercase tracking-wider mb-1">Expected Result</p>
                  <p className="text-2xl font-bold text-white">{data.result.stat}</p>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Main Component
const UseCasesSection4D = ({ useCases }) => {
  const [selected, setSelected] = useState(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  
  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <FloatingOrbs />
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span 
            className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5"
            animate={isInView ? { opacity: [0.4, 0.8, 0.4] } : {}}
            transition={{ duration: 3, repeat: Infinity }}
          >
            (Perfect For)
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Cases</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto text-lg">
            Click any use case to see how it transforms your business
          </p>
        </motion.div>
        
        {/* Grid - explicitly render each card */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {useCases[0] && <UseCaseCard text={useCases[0]} index={0} onClick={() => setSelected(useCases[0])} isInView={isInView} />}
          {useCases[1] && <UseCaseCard text={useCases[1]} index={1} onClick={() => setSelected(useCases[1])} isInView={isInView} />}
          {useCases[2] && <UseCaseCard text={useCases[2]} index={2} onClick={() => setSelected(useCases[2])} isInView={isInView} />}
          {useCases[3] && <UseCaseCard text={useCases[3]} index={3} onClick={() => setSelected(useCases[3])} isInView={isInView} />}
          {useCases[4] && <UseCaseCard text={useCases[4]} index={4} onClick={() => setSelected(useCases[4])} isInView={isInView} />}
          {useCases[5] && <UseCaseCard text={useCases[5]} index={5} onClick={() => setSelected(useCases[5])} isInView={isInView} />}
          {useCases[6] && <UseCaseCard text={useCases[6]} index={6} onClick={() => setSelected(useCases[6])} isInView={isInView} />}
          {useCases[7] && <UseCaseCard text={useCases[7]} index={7} onClick={() => setSelected(useCases[7])} isInView={isInView} />}
        </div>
      </div>
      
      {/* Modal */}
      <AnimatePresence>
        {selected && <UseCaseModal useCase={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
};

export default UseCasesSection4D;
