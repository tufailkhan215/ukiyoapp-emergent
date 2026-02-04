// Service Infographic Components
// Small, isolated components to display educational infographics

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, Users, TrendingDown, TrendingUp, Zap, MessageSquare, 
  MessageCircle, ShoppingCart, UserX, Target, DollarSign, Search, 
  Handshake, BarChart, FileText, Gauge, Smartphone, Laptop, 
  Bug, CheckCircle, Palette, RefreshCw, Book, Calendar, Eye, 
  Mail, Brain, ArrowRight
} from 'lucide-react';

// Icon mapping helper
const iconMap = {
  Clock, Users, TrendingDown, TrendingUp, Zap, MessageSquare,
  MessageCircle, ShoppingCart, UserX, Target, DollarSign, Search,
  Handshake, BarChart, FileText, Gauge, Smartphone, Laptop,
  Bug, CheckCircle, Palette, RefreshCw, Book, Calendar, Eye,
  Mail, Brain, ArrowRight
};

// Single Pain Point Card - isolated to avoid babel issues
const PainCard = ({ point }) => {
  const Icon = iconMap[point.icon] || Clock;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-red-500/5 border border-red-500/10"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-red-400" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-1">{point.title}</h4>
          <p className="text-3xl font-black text-red-400 mb-1">{point.stat}</p>
          <p className="text-sm text-white/50">{point.desc}</p>
        </div>
      </div>
    </motion.div>
  );
};

// Single Solution Card
const SolutionCard = ({ solution }) => {
  const Icon = iconMap[solution.icon] || CheckCircle;
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} 
      whileInView={{ opacity: 1, y: 0 }} 
      viewport={{ once: true }}
      className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
          <Icon className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-1">{solution.title}</h4>
          <p className="text-xl font-bold text-emerald-400">{solution.result}</p>
        </div>
      </div>
    </motion.div>
  );
};

// Single Tool Badge
const ToolBadge = ({ name }) => (
  <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70">
    {name}
  </span>
);

// Single Timeline Step
const TimelineStep = ({ step, isLast }) => (
  <div className="flex items-center gap-4">
    <div className="flex flex-col items-center">
      <div className="w-3 h-3 rounded-full bg-white" />
      {!isLast && <div className="w-px h-12 bg-white/20" />}
    </div>
    <div className="pb-8">
      <p className="text-white/40 text-xs uppercase tracking-wider">{step.week}</p>
      <p className="text-white font-medium">{step.milestone}</p>
    </div>
  </div>
);

// Pain Points Section - Main Export
export const PainPointsSection = ({ painPoints }) => {
  if (!painPoints || painPoints.length === 0) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(The Problem)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Challenges We <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">Solve</span>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <PainCard point={painPoints[0]} />
          {painPoints[1] && <PainCard point={painPoints[1]} />}
          {painPoints[2] && <PainCard point={painPoints[2]} />}
        </div>
      </div>
    </section>
  );
};

// Solutions Section - Main Export
export const SolutionsSection = ({ solutions }) => {
  if (!solutions || solutions.length === 0) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Our Solution)</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Help</span>
          </h2>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <SolutionCard solution={solutions[0]} />
          {solutions[1] && <SolutionCard solution={solutions[1]} />}
          {solutions[2] && <SolutionCard solution={solutions[2]} />}
        </div>
      </div>
    </section>
  );
};

// Tools Section - Main Export
export const ToolsSection = ({ tools }) => {
  if (!tools || tools.length === 0) return null;
  
  return (
    <section className="relative py-16 lg:py-20 bg-black">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Tech Stack)</span>
          <div className="flex flex-wrap justify-center gap-3">
            <ToolBadge name={tools[0]} />
            {tools[1] && <ToolBadge name={tools[1]} />}
            {tools[2] && <ToolBadge name={tools[2]} />}
            {tools[3] && <ToolBadge name={tools[3]} />}
            {tools[4] && <ToolBadge name={tools[4]} />}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Timeline Section - Main Export
export const TimelineSection = ({ timeline }) => {
  if (!timeline || timeline.length === 0) return null;
  
  return (
    <section className="relative py-20 lg:py-28 bg-black">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Timeline)</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Project <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Milestones</span>
            </h2>
            <p className="text-white/50">A clear roadmap from kickoff to launch.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }}
          >
            <TimelineStep step={timeline[0]} isLast={false} />
            {timeline[1] && <TimelineStep step={timeline[1]} isLast={false} />}
            {timeline[2] && <TimelineStep step={timeline[2]} isLast={false} />}
            {timeline[3] && <TimelineStep step={timeline[3]} isLast={true} />}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Combined Infographics Component - Easy to import
export const ServiceInfographics = ({ infographics }) => {
  if (!infographics) return null;
  
  return (
    <>
      {infographics.painPoints && <PainPointsSection painPoints={infographics.painPoints} />}
      {infographics.solutions && <SolutionsSection solutions={infographics.solutions} />}
      {infographics.tools && <ToolsSection tools={infographics.tools} />}
      {infographics.timeline && <TimelineSection timeline={infographics.timeline} />}
    </>
  );
};

export default ServiceInfographics;
