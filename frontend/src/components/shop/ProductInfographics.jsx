import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  TrendingUp, TrendingDown, Clock, DollarSign, Zap, Target, 
  BarChart3, PieChart, Activity, ArrowUp, ArrowDown, CheckCircle,
  XCircle, Minus, Users, Brain, Sparkles, Shield, Rocket
} from 'lucide-react';
import { AnimatedCounter } from '../common/CinematicEffects';

// ================== ANIMATED BAR CHART ==================
const AnimatedBarChart = ({ data, color = 'blue' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const colorMap = {
    blue: 'from-blue-500 to-cyan-500',
    purple: 'from-purple-500 to-pink-500',
    green: 'from-emerald-500 to-teal-500',
    amber: 'from-amber-500 to-orange-500'
  };
  
  return (
    <div ref={ref} className="space-y-3">
      {data.map((item, i) => (
        <div key={i} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span className="text-white/70">{item.label}</span>
            <span className="text-white font-medium">{item.value}%</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full`}
              initial={{ width: 0 }}
              animate={isInView ? { width: `${item.value}%` } : {}}
              transition={{ duration: 1, delay: i * 0.1, ease: "easeOut" }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

// ================== COMPARISON CHART ==================
const ComparisonChart = ({ withProduct, withoutProduct, title, color = 'blue' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const colorMap = {
    blue: 'border-blue-500/30 bg-blue-500/10',
    purple: 'border-purple-500/30 bg-purple-500/10',
    green: 'border-emerald-500/30 bg-emerald-500/10',
    amber: 'border-amber-500/30 bg-amber-500/10'
  };
  
  return (
    <div ref={ref} className="grid md:grid-cols-2 gap-6">
      {/* Without Product */}
      <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20">
        <div className="flex items-center gap-2 mb-4">
          <XCircle className="w-5 h-5 text-red-400" />
          <span className="text-white font-medium">Without {title}</span>
        </div>
        <div className="space-y-3">
          {withoutProduct.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-2"
            >
              <Minus className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
              <span className="text-white/50 text-sm">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* With Product */}
      <div className={`p-6 rounded-2xl ${colorMap[color]}`}>
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span className="text-white font-medium">With {title}</span>
        </div>
        <div className="space-y-3">
          {withProduct.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-2"
            >
              <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <span className="text-white/70 text-sm">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ================== ROI CALCULATOR VISUAL ==================
const ROIVisual = ({ savings, timeBack, productivity, color = 'blue' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const colorMap = {
    blue: 'from-blue-500 to-cyan-500',
    purple: 'from-purple-500 to-pink-500',
    green: 'from-emerald-500 to-teal-500',
    amber: 'from-amber-500 to-orange-500'
  };
  
  return (
    <div ref={ref} className="grid grid-cols-3 gap-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10"
      >
        <DollarSign className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
        <div className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${colorMap[color]}`}>
          <AnimatedCounter end={savings} prefix="$" suffix="" duration={2} />
        </div>
        <div className="text-white/40 text-sm mt-1">Monthly Savings</div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1 }}
        className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10"
      >
        <Clock className="w-8 h-8 text-blue-400 mx-auto mb-3" />
        <div className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${colorMap[color]}`}>
          <AnimatedCounter end={timeBack} suffix="hrs" duration={2} />
        </div>
        <div className="text-white/40 text-sm mt-1">Time Saved Weekly</div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2 }}
        className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/10"
      >
        <TrendingUp className="w-8 h-8 text-purple-400 mx-auto mb-3" />
        <div className={`text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r ${colorMap[color]}`}>
          <AnimatedCounter end={productivity} suffix="%" duration={2} />
        </div>
        <div className="text-white/40 text-sm mt-1">Productivity Boost</div>
      </motion.div>
    </div>
  );
};

// ================== MINI DONUT CHART ==================
const DonutChart = ({ percentage, label, color = 'blue' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const colorMap = {
    blue: '#3B82F6',
    purple: '#8B5CF6',
    green: '#10B981',
    amber: '#F59E0B'
  };
  
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (percentage / 100) * circumference;
  
  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={colorMap[color]}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset: offset } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl font-bold text-white">{percentage}%</span>
        </div>
      </div>
      <span className="text-white/50 text-sm mt-2 text-center">{label}</span>
    </div>
  );
};

// ================== BEFORE/AFTER METRICS ==================
const BeforeAfterMetrics = ({ metrics, color = 'blue' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  return (
    <div ref={ref} className="space-y-4">
      {metrics.map((metric, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: i * 0.1 }}
          className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/10"
        >
          <div className="flex items-center gap-3">
            <metric.icon className="w-5 h-5 text-white/40" />
            <span className="text-white/70">{metric.label}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-red-400 text-sm line-through">{metric.before}</span>
            <ArrowUp className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 font-bold">{metric.after}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// ================== MAIN INFOGRAPHIC SECTIONS ==================

// Automation Templates Infographic
export const AutomationProductInfo = () => (
  <div className="space-y-12">
    {/* ROI Section */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-blue-400" />
        Expected Return on Investment
      </h3>
      <ROIVisual savings={2500} timeBack={15} productivity={340} color="blue" />
    </div>
    
    {/* Efficiency Chart */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Activity className="w-5 h-5 text-cyan-400" />
        Efficiency Improvements
      </h3>
      <AnimatedBarChart 
        data={[
          { label: 'Manual Task Reduction', value: 85 },
          { label: 'Error Rate Decrease', value: 95 },
          { label: 'Process Speed Increase', value: 78 },
          { label: 'Team Capacity Freed', value: 60 }
        ]} 
        color="blue"
      />
    </div>
    
    {/* Before/After Comparison */}
    <ComparisonChart
      title="Automation"
      withoutProduct={[
        '4+ hours daily on repetitive tasks',
        'Human errors in data entry',
        'Inconsistent follow-up timing',
        'Missed leads and opportunities',
        'Team burnout from boring work'
      ]}
      withProduct={[
        'Tasks run automatically 24/7',
        'Zero errors with validated workflows',
        'Instant, consistent responses',
        'Every lead captured and nurtured',
        'Team focuses on high-value work'
      ]}
      color="blue"
    />
  </div>
);

// Courses Infographic
export const CourseProductInfo = () => (
  <div className="space-y-12">
    {/* Learning Outcomes */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Target className="w-5 h-5 text-purple-400" />
        What Students Achieve
      </h3>
      <div className="grid grid-cols-4 gap-4">
        <DonutChart percentage={94} label="Course Completion" color="purple" />
        <DonutChart percentage={87} label="Apply Skills Within 1 Week" color="purple" />
        <DonutChart percentage={76} label="Career Advancement" color="purple" />
        <DonutChart percentage={92} label="Would Recommend" color="purple" />
      </div>
    </div>
    
    {/* Skill Progress */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-pink-400" />
        Skill Development Progress
      </h3>
      <AnimatedBarChart 
        data={[
          { label: 'Technical Proficiency', value: 90 },
          { label: 'Creative Application', value: 85 },
          { label: 'Industry Knowledge', value: 88 },
          { label: 'Problem Solving', value: 82 }
        ]} 
        color="purple"
      />
    </div>
    
    {/* Before/After */}
    <ComparisonChart
      title="This Course"
      withoutProduct={[
        'Hours of random YouTube tutorials',
        'Outdated or conflicting information',
        'No structured learning path',
        'Trial and error approach',
        'No community or support'
      ]}
      withProduct={[
        'Curated, expert-led curriculum',
        'Current industry best practices',
        'Step-by-step progression',
        'Proven frameworks and templates',
        'Access to private community'
      ]}
      color="purple"
    />
  </div>
);

// AI Agents Infographic
export const AIAgentProductInfo = () => (
  <div className="space-y-12">
    {/* Performance Metrics */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Brain className="w-5 h-5 text-emerald-400" />
        Agent Performance Metrics
      </h3>
      <BeforeAfterMetrics
        metrics={[
          { icon: Clock, label: 'Response Time', before: '24hrs', after: '<1min' },
          { icon: Users, label: 'Support Capacity', before: '50/day', after: 'Unlimited' },
          { icon: Target, label: 'Lead Qualification', before: '60%', after: '95%' },
          { icon: DollarSign, label: 'Cost Per Interaction', before: '$15', after: '$0.02' }
        ]}
        color="green"
      />
    </div>
    
    {/* Capability Chart */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-teal-400" />
        AI Capabilities Score
      </h3>
      <AnimatedBarChart 
        data={[
          { label: 'Natural Language Understanding', value: 95 },
          { label: 'Context Retention', value: 88 },
          { label: 'Task Accuracy', value: 92 },
          { label: 'Learning Ability', value: 85 }
        ]} 
        color="green"
      />
    </div>
    
    {/* Comparison */}
    <ComparisonChart
      title="AI Agent"
      withoutProduct={[
        'Limited to business hours',
        'Inconsistent response quality',
        'Expensive human overhead',
        'Slow scaling capability',
        'Knowledge limited to individuals'
      ]}
      withProduct={[
        'Available 24/7/365',
        'Consistent, on-brand responses',
        'Fraction of the cost',
        'Instant scale to any volume',
        'Collective knowledge base'
      ]}
      color="green"
    />
  </div>
);

// Shopify Sections Infographic
export const ShopifyProductInfo = () => (
  <div className="space-y-12">
    {/* Conversion Impact */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Rocket className="w-5 h-5 text-amber-400" />
        Conversion Impact
      </h3>
      <ROIVisual savings={1800} timeBack={8} productivity={156} color="amber" />
    </div>
    
    {/* Store Metrics */}
    <div>
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-orange-400" />
        Average Store Improvements
      </h3>
      <AnimatedBarChart 
        data={[
          { label: 'Conversion Rate Lift', value: 45 },
          { label: 'Time on Site Increase', value: 68 },
          { label: 'Bounce Rate Reduction', value: 35 },
          { label: 'Mobile Experience Score', value: 92 }
        ]} 
        color="amber"
      />
    </div>
    
    {/* Before/After */}
    <ComparisonChart
      title="Premium Sections"
      withoutProduct={[
        'Generic, template-looking store',
        'Hours of custom coding',
        'Mobile responsiveness issues',
        'Slow page load times',
        'Limited customization options'
      ]}
      withProduct={[
        'Unique, premium store design',
        'Install in minutes, no code',
        'Perfect on every device',
        'Optimized for speed',
        'Full theme customizer control'
      ]}
      color="amber"
    />
  </div>
);

// Wrapper Component that selects the right infographic
const ProductInfographics = ({ category }) => {
  switch(category) {
    case 'automation-templates':
      return <AutomationProductInfo />;
    case 'courses':
      return <CourseProductInfo />;
    case 'ai-agents':
      return <AIAgentProductInfo />;
    case 'shopify-sections':
      return <ShopifyProductInfo />;
    default:
      return <AutomationProductInfo />;
  }
};

export default ProductInfographics;
