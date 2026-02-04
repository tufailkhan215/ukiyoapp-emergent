import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, Clock, DollarSign, Zap, Target, BarChart3, PieChart, Activity, Layers, Shield, Award, Rocket, CheckCircle } from 'lucide-react';

// Animated Counter
export const AnimatedCounter = ({ value, suffix = '', prefix = '', duration = 2 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const numericValue = parseInt(value.toString().replace(/[^0-9]/g, '')) || 0;
  
  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = numericValue;
      const increment = end / (duration * 60);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 1000 / 60);
      return () => clearInterval(timer);
    }
  }, [isInView, numericValue, duration]);
  
  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

// Before/After Comparison
export const BeforeAfterComparison = ({ title, beforeItems, afterItems }) => (
  <div className="grid md:grid-cols-2 gap-6">
    <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
          <TrendingDown className="w-5 h-5 text-red-400" />
        </div>
        <h4 className="text-lg font-bold text-red-400">Before</h4>
      </div>
      <ul className="space-y-3">
        {beforeItems.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
            <span className="text-red-400 mt-1">✗</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
    
    <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
        </div>
        <h4 className="text-lg font-bold text-emerald-400">After Ukiyo</h4>
      </div>
      <ul className="space-y-3">
        {afterItems.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
            <span className="text-emerald-400 mt-1">✓</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// ROI Calculator Display
export const ROICalculator = ({ metrics }) => (
  <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10">
    <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-3">
      <DollarSign className="w-5 h-5 text-emerald-400" />
      Expected ROI
    </h4>
    <div className="grid grid-cols-2 gap-6">
      {metrics.map((metric, i) => (
        <div key={i} className="text-center">
          <div className="text-3xl font-black text-emerald-400 mb-1">
            <AnimatedCounter value={metric.value} suffix={metric.suffix} prefix={metric.prefix} />
          </div>
          <p className="text-white/50 text-sm">{metric.label}</p>
        </div>
      ))}
    </div>
  </div>
);

// Timeline/Milestone Tracker
export const MilestoneTracker = ({ milestones }) => (
  <div className="relative">
    <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent" />
    <div className="space-y-8">
      {milestones.map((milestone, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="flex gap-6"
        >
          <div className="relative z-10 w-12 h-12 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white font-bold">
            {milestone.week}
          </div>
          <div className="flex-1 pb-4">
            <h5 className="text-white font-semibold mb-1">{milestone.title}</h5>
            <p className="text-white/50 text-sm">{milestone.description}</p>
            {milestone.deliverables && (
              <div className="flex flex-wrap gap-2 mt-3">
                {milestone.deliverables.map((d, j) => (
                  <span key={j} className="px-3 py-1 bg-white/5 rounded-full text-xs text-white/60">{d}</span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

// Progress Bar with Labels
export const ProgressBar = ({ label, percentage, color = 'emerald' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-white/70">{label}</span>
        <span className="text-white font-medium">{percentage}%</span>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${percentage}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${
            color === 'emerald' ? 'from-emerald-500 to-emerald-400' :
            color === 'blue' ? 'from-blue-500 to-blue-400' :
            color === 'purple' ? 'from-purple-500 to-purple-400' :
            'from-white/60 to-white/40'
          } rounded-full`}
        />
      </div>
    </div>
  );
};

// Comparison Grid
export const ComparisonGrid = ({ items }) => (
  <div className="grid md:grid-cols-3 gap-4">
    {items.map((item, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center"
      >
        <div className="text-3xl font-black text-white mb-2">{item.value}</div>
        <div className="text-white/70 font-medium mb-1">{item.label}</div>
        <div className="text-white/40 text-sm">{item.description}</div>
      </motion.div>
    ))}
  </div>
);

// Pain Points Card
export const PainPointsCard = ({ title, painPoints }) => (
  <div className="p-6 rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/20">
    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
      <Target className="w-5 h-5 text-red-400" />
      {title}
    </h4>
    <ul className="space-y-3">
      {painPoints.map((point, i) => (
        <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
          <span className="text-red-400 font-bold">{i + 1}.</span>
          <span>{point}</span>
        </li>
      ))}
    </ul>
  </div>
);

// Solutions Card
export const SolutionsCard = ({ title, solutions }) => (
  <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
    <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
      <CheckCircle className="w-5 h-5 text-emerald-400" />
      {title}
    </h4>
    <ul className="space-y-3">
      {solutions.map((solution, i) => (
        <li key={i} className="flex items-start gap-3 text-white/60 text-sm">
          <span className="text-emerald-400 font-bold">→</span>
          <span>{solution}</span>
        </li>
      ))}
    </ul>
  </div>
);

// Industry Stats Grid
export const IndustryStatsGrid = ({ stats }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {stats.map((stat, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center"
      >
        <div className="text-2xl font-black text-white mb-1">
          <AnimatedCounter value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
        </div>
        <p className="text-white/50 text-xs">{stat.label}</p>
      </motion.div>
    ))}
  </div>
);

// Feature Highlight Card
export const FeatureHighlight = ({ icon: Icon, title, description, stats }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-colors"
  >
    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-white/60" />
    </div>
    <h4 className="text-lg font-bold text-white mb-2">{title}</h4>
    <p className="text-white/50 text-sm mb-4">{description}</p>
    {stats && (
      <div className="pt-4 border-t border-white/10">
        <div className="text-2xl font-black text-emerald-400">{stats.value}</div>
        <p className="text-white/40 text-xs">{stats.label}</p>
      </div>
    )}
  </motion.div>
);

// Use Case Scenario
export const UseCaseScenario = ({ scenario, result, icon: Icon }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="p-6 rounded-2xl bg-white/[0.02] border border-white/10"
  >
    <div className="flex items-start gap-4">
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 text-white/70" />
      </div>
      <div>
        <p className="text-white/70 text-sm mb-3">{scenario}</p>
        <div className="flex items-center gap-2">
          <Rocket className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-400 text-sm font-medium">{result}</span>
        </div>
      </div>
    </div>
  </motion.div>
);

// Interactive Tool Showcase
export const ToolShowcase = ({ tools }) => (
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
    {tools.map((tool, i) => (
      <motion.div
        key={i}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.1 }}
        className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center group hover:bg-white/[0.04] transition-colors"
      >
        <div className="w-10 h-10 mx-auto rounded-lg bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
          <span className="text-xl">{tool.icon}</span>
        </div>
        <h5 className="text-white font-medium text-sm">{tool.name}</h5>
        <p className="text-white/40 text-xs mt-1">{tool.description}</p>
      </motion.div>
    ))}
  </div>
);

// Testimonial Quote
export const TestimonialQuote = ({ quote, author, role, company, result }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="p-8 rounded-2xl bg-white/[0.02] border border-white/10"
  >
    <div className="text-4xl text-white/10 mb-4">"</div>
    <p className="text-lg text-white/70 italic mb-6">{quote}</p>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-white font-medium">{author}</p>
        <p className="text-white/50 text-sm">{role}, {company}</p>
      </div>
      {result && (
        <div className="text-right">
          <p className="text-emerald-400 font-bold text-lg">{result.value}</p>
          <p className="text-white/40 text-xs">{result.label}</p>
        </div>
      )}
    </div>
  </motion.div>
);

export default {
  AnimatedCounter,
  BeforeAfterComparison,
  ROICalculator,
  MilestoneTracker,
  ProgressBar,
  ComparisonGrid,
  PainPointsCard,
  SolutionsCard,
  IndustryStatsGrid,
  FeatureHighlight,
  UseCaseScenario,
  ToolShowcase,
  TestimonialQuote
};
