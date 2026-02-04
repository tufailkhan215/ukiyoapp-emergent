// Service Infographic Components - Enhanced with Animations & Varied Designs
// Small, isolated components to display educational infographics

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Clock, Users, TrendingDown, TrendingUp, Zap, MessageSquare, 
  MessageCircle, ShoppingCart, UserX, Target, DollarSign, Search, 
  Handshake, BarChart, FileText, Gauge, Smartphone, Laptop, 
  Bug, CheckCircle, Palette, RefreshCw, Book, Calendar, Eye, 
  Mail, Brain, ArrowRight, ExternalLink, X, Check, Code, Database, Cloud, Cpu, Bot
} from 'lucide-react';
import InteractiveTechStack from './InteractiveTechStack';

// Icon mapping helper
const iconMap = {
  Clock, Users, TrendingDown, TrendingUp, Zap, MessageSquare,
  MessageCircle, ShoppingCart, UserX, Target, DollarSign, Search,
  Handshake, BarChart, FileText, Gauge, Smartphone, Laptop,
  Bug, CheckCircle, Palette, RefreshCw, Book, Calendar, Eye,
  Mail, Brain, ArrowRight
};

// Design variant selector based on service category
const getDesignVariant = (serviceId) => {
  const variants = {
    'company-agent-builder': 'gradient',
    'ai-revenue-concierge': 'glassmorphism',
    'partnership-collaboration': 'minimal',
    'web-development': 'cards',
    'mobile-app-development': 'neon',
    'graphic-design': 'artistic',
    'monthly-content-calendar': 'gradient',
    'pinterest-seo': 'glassmorphism',
    'seo-blog': 'minimal',
    'klaviyo-flows': 'cards',
    'paid-ads-creative': 'neon',
    'virtual-assistance': 'artistic',
    'ai-content-generator': 'gradient',
    'ai-analytics-dashboard': 'glassmorphism',
    'business-plan-creation': 'minimal'
  };
  return variants[serviceId] || 'gradient';
};

// ================== PAIN POINT CARD VARIANTS ==================

const PainCardGradient = ({ point, index }) => {
  const Icon = iconMap[point.icon] || Clock;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30, scale: 0.95 }} 
      whileInView={{ opacity: 1, y: 0, scale: 1 }} 
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 to-orange-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative p-8 rounded-2xl bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 hover:border-red-500/40 transition-all duration-500">
        <motion.div 
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/30 to-red-600/10 flex items-center justify-center mb-6"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <Icon className="w-8 h-8 text-red-400" />
        </motion.div>
        <h4 className="text-xl font-bold text-white mb-2">{point.title}</h4>
        <motion.p 
          className="text-4xl font-black bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent mb-2"
          initial={{ scale: 1 }}
          whileInView={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {point.stat}
        </motion.p>
        <p className="text-sm text-white/50">{point.desc}</p>
      </div>
    </motion.div>
  );
};

const PainCardGlass = ({ point, index }) => {
  const Icon = iconMap[point.icon] || Clock;
  return (
    <motion.div 
      initial={{ opacity: 0, x: -30 }} 
      whileInView={{ opacity: 1, x: 0 }} 
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      whileHover={{ x: 10 }}
      className="relative backdrop-blur-xl bg-white/[0.02] border border-white/10 rounded-3xl p-8 overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="relative flex items-start gap-6">
        <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-red-400" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white mb-1">{point.title}</h4>
          <p className="text-3xl font-black text-red-400 mb-1">{point.stat}</p>
          <p className="text-sm text-white/40">{point.desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

const PainCardMinimal = ({ point, index }) => {
  const Icon = iconMap[point.icon] || Clock;
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      whileInView={{ opacity: 1 }} 
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="text-center group"
    >
      <motion.div 
        className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-red-500/30 flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-500/10 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
      >
        <Icon className="w-8 h-8 text-red-400" />
      </motion.div>
      <p className="text-5xl font-black text-red-400 mb-2">{point.stat}</p>
      <h4 className="text-xl font-bold text-white mb-2">{point.title}</h4>
      <p className="text-sm text-white/40 max-w-xs mx-auto">{point.desc}</p>
    </motion.div>
  );
};

// ================== SOLUTION CARD VARIANTS ==================

const SolutionCardGradient = ({ solution, index }) => {
  const Icon = iconMap[solution.icon] || CheckCircle;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30, scale: 0.95 }} 
      whileInView={{ opacity: 1, y: 0, scale: 1 }} 
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-teal-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 hover:border-emerald-500/40 transition-all duration-500">
        <motion.div 
          className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500/30 to-emerald-600/10 flex items-center justify-center mb-6"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Icon className="w-8 h-8 text-emerald-400" />
        </motion.div>
        <h4 className="text-xl font-bold text-white mb-2">{solution.title}</h4>
        <p className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">{solution.result}</p>
      </div>
    </motion.div>
  );
};

const SolutionCardGlass = ({ solution, index }) => {
  const Icon = iconMap[solution.icon] || CheckCircle;
  return (
    <motion.div 
      initial={{ opacity: 0, x: 30 }} 
      whileInView={{ opacity: 1, x: 0 }} 
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      whileHover={{ x: -10 }}
      className="relative backdrop-blur-xl bg-white/[0.02] border border-white/10 rounded-3xl p-8 overflow-hidden group"
    >
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      <div className="relative flex items-start gap-6">
        <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-emerald-400" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white mb-1">{solution.title}</h4>
          <p className="text-2xl font-bold text-emerald-400">{solution.result}</p>
        </div>
      </div>
    </motion.div>
  );
};

const SolutionCardMinimal = ({ solution, index }) => {
  const Icon = iconMap[solution.icon] || CheckCircle;
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      whileInView={{ opacity: 1 }} 
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      className="text-center group"
    >
      <motion.div 
        className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-emerald-500/30 flex items-center justify-center group-hover:border-emerald-500 group-hover:bg-emerald-500/10 transition-all duration-300"
        whileHover={{ scale: 1.1 }}
      >
        <Icon className="w-8 h-8 text-emerald-400" />
      </motion.div>
      <h4 className="text-xl font-bold text-white mb-2">{solution.title}</h4>
      <p className="text-2xl font-bold text-emerald-400">{solution.result}</p>
    </motion.div>
  );
};

// ================== ENHANCED TECH STACK SECTION ==================

const AnimatedToolBadge = ({ name, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group cursor-pointer"
    >
      {/* Glow effect */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/5 rounded-2xl blur-xl"
        animate={{ 
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.2 : 1
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Main badge */}
      <motion.div 
        className="relative px-8 py-5 rounded-2xl bg-white/[0.03] border border-white/10 group-hover:border-white/30 group-hover:bg-white/[0.08] transition-all duration-300"
        animate={{ 
          y: isHovered ? -5 : 0
        }}
      >
        <span className="text-lg font-medium text-white/80 group-hover:text-white transition-colors">
          {name}
        </span>
        
        {/* Animated underline */}
        <motion.div 
          className="absolute bottom-3 left-8 right-8 h-0.5 bg-gradient-to-r from-white/0 via-white/50 to-white/0"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
      
      {/* Floating particles on hover */}
      {isHovered && (
        <>
          <motion.div 
            className="absolute -top-2 left-1/4 w-1 h-1 bg-white/60 rounded-full"
            animate={{ y: [-10, -20], opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute -top-1 right-1/3 w-1.5 h-1.5 bg-white/40 rounded-full"
            animate={{ y: [-10, -25], opacity: [1, 0] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
          />
        </>
      )}
    </motion.div>
  );
};

export const EnhancedToolsSection = ({ tools, variant = 'default' }) => {
  if (!tools || tools.length === 0) return null;
  
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Background decorations */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03),transparent_50%)]" />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] border border-white/[0.03] rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Powered By)</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Tech <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Stack</span>
          </h2>
          <p className="text-white/40 max-w-md mx-auto">Industry-leading tools that power your success</p>
        </motion.div>
        
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          <AnimatedToolBadge name={tools[0]} index={0} />
          {tools[1] && <AnimatedToolBadge name={tools[1]} index={1} />}
          {tools[2] && <AnimatedToolBadge name={tools[2]} index={2} />}
          {tools[3] && <AnimatedToolBadge name={tools[3]} index={3} />}
          {tools[4] && <AnimatedToolBadge name={tools[4]} index={4} />}
        </div>
        
        {/* Connecting lines decoration */}
        <motion.div 
          className="absolute left-1/2 bottom-0 w-px h-20 bg-gradient-to-b from-white/10 to-transparent"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        />
      </div>
    </section>
  );
};

// ================== TIMELINE VARIANTS ==================

const TimelineStepAnimated = ({ step, index, isLast, variant }) => (
  <motion.div 
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.15 }}
    className="flex items-start gap-6"
  >
    <div className="flex flex-col items-center">
      <motion.div 
        className="w-12 h-12 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white font-bold"
        whileHover={{ scale: 1.1, borderColor: 'rgba(255,255,255,0.5)' }}
      >
        {index + 1}
      </motion.div>
      {!isLast && <div className="w-px h-20 bg-gradient-to-b from-white/20 to-transparent my-2" />}
    </div>
    <div className="pt-2 pb-8">
      <p className="text-white/30 text-xs uppercase tracking-widest mb-1">{step.week}</p>
      <p className="text-xl font-semibold text-white">{step.milestone}</p>
    </div>
  </motion.div>
);

export const EnhancedTimelineSection = ({ timeline }) => {
  if (!timeline || timeline.length === 0) return null;
  
  return (
    <section className="relative py-24 lg:py-32 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Delivery)</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Timeline</span>
            </h2>
            <p className="text-lg text-white/50 mb-8">A clear roadmap from kickoff to launch. No surprises, just results.</p>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-white font-medium">On-Time Guarantee</p>
                <p className="text-white/40 text-sm">Or your next month is free</p>
              </div>
            </div>
          </motion.div>
          
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-white/10 via-white/5 to-transparent" />
            <TimelineStepAnimated step={timeline[0]} index={0} isLast={false} />
            {timeline[1] && <TimelineStepAnimated step={timeline[1]} index={1} isLast={false} />}
            {timeline[2] && <TimelineStepAnimated step={timeline[2]} index={2} isLast={false} />}
            {timeline[3] && <TimelineStepAnimated step={timeline[3]} index={3} isLast={true} />}
          </div>
        </div>
      </div>
    </section>
  );
};

// ================== MAIN SECTIONS ==================

export const PainPointsSection = ({ painPoints, variant = 'gradient' }) => {
  if (!painPoints || painPoints.length === 0) return null;
  
  const CardComponent = variant === 'glassmorphism' ? PainCardGlass : variant === 'minimal' ? PainCardMinimal : PainCardGradient;
  
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(239,68,68,0.05),transparent_50%)]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Challenge)</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Problems We <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">Solve</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">These common pain points are holding businesses back. We fix them.</p>
        </motion.div>
        
        <div className={`grid ${variant === 'minimal' ? 'md:grid-cols-3 gap-12' : 'md:grid-cols-3 gap-6'}`}>
          <CardComponent point={painPoints[0]} index={0} />
          {painPoints[1] && <CardComponent point={painPoints[1]} index={1} />}
          {painPoints[2] && <CardComponent point={painPoints[2]} index={2} />}
        </div>
      </div>
    </section>
  );
};

export const SolutionsSection = ({ solutions, variant = 'gradient' }) => {
  if (!solutions || solutions.length === 0) return null;
  
  const CardComponent = variant === 'glassmorphism' ? SolutionCardGlass : variant === 'minimal' ? SolutionCardMinimal : SolutionCardGradient;
  
  return (
    <section className="relative py-24 lg:py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.05),transparent_50%)]" />
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Solution)</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Deliver</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">Proven strategies that get real results for your business.</p>
        </motion.div>
        
        <div className={`grid ${variant === 'minimal' ? 'md:grid-cols-3 gap-12' : 'md:grid-cols-3 gap-6'}`}>
          <CardComponent solution={solutions[0]} index={0} />
          {solutions[1] && <CardComponent solution={solutions[1]} index={1} />}
          {solutions[2] && <CardComponent solution={solutions[2]} index={2} />}
        </div>
      </div>
    </section>
  );
};

// Combined Infographics Component with Variant Support
export const ServiceInfographics = ({ infographics, serviceId }) => {
  if (!infographics) return null;
  
  const variant = getDesignVariant(serviceId);
  
  return (
    <>
      {infographics.painPoints && <PainPointsSection painPoints={infographics.painPoints} variant={variant} />}
      {infographics.solutions && <SolutionsSection solutions={infographics.solutions} variant={variant} />}
      {infographics.tools && <EnhancedToolsSection tools={infographics.tools} variant={variant} />}
      {infographics.timeline && <EnhancedTimelineSection timeline={infographics.timeline} />}
    </>
  );
};

export default ServiceInfographics;
