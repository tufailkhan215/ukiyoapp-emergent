import React from 'react';
import { motion } from 'framer-motion';
import { 
  Workflow, Zap, Clock, TrendingUp, Target, Layers, 
  GraduationCap, Play, Award, BookOpen, Users, CheckCircle,
  Bot, Brain, MessageSquare, Sparkles, Shield, RefreshCw,
  Layout, Palette, Code, Monitor, ShoppingBag, BarChart3,
  ArrowRight, Check, Star
} from 'lucide-react';
import { AnimatedCounter } from '../common/CinematicEffects';

// ================== INFOGRAPHIC COMPONENTS ==================

const StatBlock = ({ value, suffix = '', label, color = 'white' }) => (
  <div className="text-center">
    <div className={`text-3xl md:text-4xl font-black ${color === 'gradient' ? 'text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400' : 'text-white'}`}>
      <AnimatedCounter end={parseFloat(value) || 0} suffix={suffix} duration={2} />
    </div>
    <div className="text-white/40 text-sm mt-1">{label}</div>
  </div>
);

const FeatureRow = ({ icon: Icon, title, description, color }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="flex gap-4 items-start"
  >
    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div>
      <h4 className="text-white font-semibold mb-1">{title}</h4>
      <p className="text-white/50 text-sm">{description}</p>
    </div>
  </motion.div>
);

const ProcessStep = ({ number, title, description, isLast }) => (
  <div className="relative flex gap-4">
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white font-bold">
        {number}
      </div>
      {!isLast && <div className="w-px h-full bg-white/10 my-2" />}
    </div>
    <div className="pb-8">
      <h4 className="text-white font-semibold mb-1">{title}</h4>
      <p className="text-white/50 text-sm">{description}</p>
    </div>
  </div>
);

// ================== AUTOMATION TEMPLATES INFO ==================

export const AutomationTemplatesInfo = () => (
  <section className="relative py-16 lg:py-24 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
      {/* Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 mb-16"
      >
        <StatBlock value="50" suffix="+" label="Automation Scenarios" color="gradient" />
        <StatBlock value="100" suffix="hrs" label="Time Saved Monthly" />
        <StatBlock value="5" suffix="min" label="Avg Setup Time" />
        <StatBlock value="99.9" suffix="%" label="Uptime Rate" />
      </motion.div>

      {/* Two Column Info */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
        {/* What's Inside */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-blue-400 tracking-[0.3em] uppercase block mb-4">What's Inside</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Production-Ready Blueprints</h3>
          <p className="text-white/50 mb-8">
            Each template includes complete Make.com blueprints with pre-configured modules, error handling, and documentation. Import once and customize for your specific needs.
          </p>
          
          <div className="space-y-4">
            <FeatureRow 
              icon={Workflow} 
              title="Complete Workflows" 
              description="End-to-end automation from trigger to action"
              color="from-blue-500 to-cyan-500"
            />
            <FeatureRow 
              icon={Zap} 
              title="Error Handling Built-In" 
              description="Automatic retries and failure notifications"
              color="from-blue-500 to-cyan-500"
            />
            <FeatureRow 
              icon={Layers} 
              title="Modular Design" 
              description="Mix and match components across workflows"
              color="from-blue-500 to-cyan-500"
            />
          </div>
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-cyan-400 tracking-[0.3em] uppercase block mb-4">How It Works</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Setup in 3 Steps</h3>
          
          <div className="mt-8">
            <ProcessStep number="1" title="Download & Import" description="Get the JSON blueprint and import into Make.com with one click" />
            <ProcessStep number="2" title="Connect Your Apps" description="Authenticate your accounts (Gmail, Notion, Slack, etc.)" />
            <ProcessStep number="3" title="Activate & Go" description="Turn on the scenario and watch it run automatically" isLast />
          </div>
        </motion.div>
      </div>

      {/* Use Cases Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4 text-center">Popular Use Cases</span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Target, label: 'Lead Generation' },
            { icon: TrendingUp, label: 'Social Media' },
            { icon: Clock, label: 'Task Management' },
            { icon: Layers, label: 'Data Sync' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center group cursor-default"
            >
              <item.icon className="w-8 h-8 text-blue-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-white/70 text-sm">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

// ================== COURSES INFO ==================

export const CoursesInfo = () => (
  <section className="relative py-16 lg:py-24 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
      {/* Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-16"
      >
        <StatBlock value="50" suffix="+" label="Video Lessons" />
        <StatBlock value="15" suffix="hrs" label="Total Content" />
        <StatBlock value="5" suffix="K+" label="Students Enrolled" />
        <StatBlock value="4.9" suffix="" label="Avg Rating" decimals={1} />
      </motion.div>

      {/* Learning Paths */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-purple-400 tracking-[0.3em] uppercase block mb-4">Learning Approach</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Practical, Not Theoretical</h3>
          <p className="text-white/50 mb-8">
            Every course is built around real-world projects. You'll learn by doing—building actual campaigns, workflows, and assets you can use immediately in your work.
          </p>
          
          <div className="space-y-4">
            <FeatureRow 
              icon={Play} 
              title="On-Demand Videos" 
              description="Learn at your own pace, anytime, anywhere"
              color="from-purple-500 to-pink-500"
            />
            <FeatureRow 
              icon={BookOpen} 
              title="Downloadable Resources" 
              description="Templates, checklists, and swipe files included"
              color="from-purple-500 to-pink-500"
            />
            <FeatureRow 
              icon={Award} 
              title="Completion Certificates" 
              description="Showcase your new skills with verifiable credentials"
              color="from-purple-500 to-pink-500"
            />
          </div>
        </motion.div>

        {/* Course Categories */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-pink-400 tracking-[0.3em] uppercase block mb-4">Course Categories</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Skills That Matter</h3>
          
          <div className="space-y-3 mt-8">
            {[
              { title: 'Content Creation & Visual Media', count: 6, color: 'bg-purple-500' },
              { title: 'Marketing & Brand', count: 3, color: 'bg-pink-500' },
              { title: 'Scaling & Growth', count: 2, color: 'bg-fuchsia-500' }
            ].map((cat, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${cat.color}`} />
                  <span className="text-white">{cat.title}</span>
                </div>
                <span className="text-white/40 text-sm">{cat.count} courses</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
            <div className="flex items-center gap-2 text-emerald-400">
              <Sparkles className="w-5 h-5" />
              <span className="font-medium">Free courses available!</span>
            </div>
            <p className="text-white/50 text-sm mt-1">Start learning with no commitment</p>
          </div>
        </motion.div>
      </div>

      {/* What You'll Learn */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4 text-center">What You'll Master</span>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            'AI Image Generation',
            'Video Production',
            'Prompt Engineering',
            'Brand Systems',
            'Content Scaling'
          ].map((skill, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center"
            >
              <Check className="w-5 h-5 text-purple-400 mx-auto mb-2" />
              <span className="text-white/70 text-sm">{skill}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

// ================== AI AGENTS INFO ==================

export const AIAgentsInfo = () => (
  <section className="relative py-16 lg:py-24 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
      {/* Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 mb-16"
      >
        <StatBlock value="10" suffix="" label="Specialized Agents" />
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-black text-white">24/7</div>
          <div className="text-white/40 text-sm mt-1">Always Available</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-black text-white">GPT-4</div>
          <div className="text-white/40 text-sm mt-1">Powered By</div>
        </div>
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-black text-white">∞</div>
          <div className="text-white/40 text-sm mt-1">Conversations</div>
        </div>
      </motion.div>

      {/* Agent Types */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-emerald-400 tracking-[0.3em] uppercase block mb-4">What Are AI Agents?</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Pre-Trained Specialists</h3>
          <p className="text-white/50 mb-8">
            Each AI agent is purpose-built for a specific task. Unlike generic chatbots, these agents come with custom system prompts, domain knowledge, and optimized workflows for their specialty.
          </p>
          
          <div className="space-y-4">
            <FeatureRow 
              icon={Brain} 
              title="Domain Expertise" 
              description="Pre-loaded with industry-specific knowledge and best practices"
              color="from-emerald-500 to-teal-500"
            />
            <FeatureRow 
              icon={MessageSquare} 
              title="Conversational Interface" 
              description="Natural language interaction—no technical setup required"
              color="from-emerald-500 to-teal-500"
            />
            <FeatureRow 
              icon={RefreshCw} 
              title="Continuous Learning" 
              description="Agents improve with each interaction and feedback"
              color="from-emerald-500 to-teal-500"
            />
          </div>
        </motion.div>

        {/* Agent Capabilities */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-teal-400 tracking-[0.3em] uppercase block mb-4">Agent Capabilities</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">What They Can Do</h3>
          
          <div className="grid grid-cols-2 gap-3 mt-8">
            {[
              { icon: Target, label: 'Lead Research' },
              { icon: MessageSquare, label: 'Customer Support' },
              { icon: BookOpen, label: 'Course Design' },
              { icon: TrendingUp, label: 'SEO Strategy' },
              { icon: Palette, label: 'Image Prompts' },
              { icon: BarChart3, label: 'Ad Creation' }
            ].map((cap, i) => (
              <div key={i} className="p-3 rounded-lg bg-white/[0.02] border border-white/10 flex items-center gap-3">
                <cap.icon className="w-5 h-5 text-emerald-400" />
                <span className="text-white/70 text-sm">{cap.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-medium">Always Online</span>
            </div>
            <p className="text-white/50 text-sm">Deploy once, available 24/7 without maintenance</p>
          </div>
        </motion.div>
      </div>

      {/* Industries */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4 text-center">Perfect For</span>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: ShoppingBag, label: 'E-Commerce' },
            { icon: Users, label: 'Agencies' },
            { icon: GraduationCap, label: 'Educators' },
            { icon: Target, label: 'Sales Teams' }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 text-center group cursor-default"
            >
              <item.icon className="w-8 h-8 text-emerald-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-white/70 text-sm">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

// ================== SHOPIFY SECTIONS INFO ==================

export const ShopifySectionsInfo = () => (
  <section className="relative py-16 lg:py-24 border-t border-white/5">
    <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
      {/* Stats Bar */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 mb-16"
      >
        <StatBlock value="86" suffix="+" label="Premium Sections" />
        <StatBlock value="5" suffix="" label="Section Types" />
        <div className="text-center">
          <div className="text-3xl md:text-4xl font-black text-white">0</div>
          <div className="text-white/40 text-sm mt-1">Code Required</div>
        </div>
        <StatBlock value="100" suffix="%" label="Customizable" />
      </motion.div>

      {/* Section Types */}
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-amber-400 tracking-[0.3em] uppercase block mb-4">Section Library</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Every Section You Need</h3>
          <p className="text-white/50 mb-8">
            From hero banners to product collections, our sections cover every e-commerce use case. Each section is built with Shopify 2.0's section architecture for maximum flexibility.
          </p>
          
          <div className="space-y-4">
            <FeatureRow 
              icon={Layout} 
              title="Shopify 2.0 Native" 
              description="Built for the latest theme architecture with full customizer support"
              color="from-amber-500 to-orange-500"
            />
            <FeatureRow 
              icon={Palette} 
              title="Fully Customizable" 
              description="Adjust colors, fonts, spacing, and content without code"
              color="from-amber-500 to-orange-500"
            />
            <FeatureRow 
              icon={Monitor} 
              title="Mobile Responsive" 
              description="Looks perfect on every device and screen size"
              color="from-amber-500 to-orange-500"
            />
          </div>
        </motion.div>

        {/* Section Breakdown */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[10px] font-medium text-orange-400 tracking-[0.3em] uppercase block mb-4">Section Types</span>
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">Organized by Purpose</h3>
          
          <div className="space-y-3 mt-8">
            {[
              { type: 'Hero Sections', count: 25, desc: 'First impressions that convert', color: 'bg-amber-500' },
              { type: 'CTA Sections', count: 19, desc: 'Drive action and urgency', color: 'bg-orange-500' },
              { type: 'Media Sections', count: 23, desc: 'Galleries, videos, interactive', color: 'bg-yellow-500' },
              { type: 'Collection Sections', count: 9, desc: 'Showcase products beautifully', color: 'bg-red-500' },
              { type: 'Content Sections', count: 10, desc: 'FAQs, testimonials, features', color: 'bg-rose-500' }
            ].map((section, i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${section.color}`} />
                    <span className="text-white font-medium">{section.type}</span>
                  </div>
                  <span className="text-white/40 text-sm">{section.count}</span>
                </div>
                <p className="text-white/40 text-xs pl-5">{section.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Installation Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="p-8 rounded-2xl bg-white/[0.02] border border-white/10"
      >
        <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4 text-center">Installation</span>
        <h3 className="text-xl font-bold text-white mb-8 text-center">Add to Your Store in 3 Steps</h3>
        
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: '1', title: 'Download Section', desc: 'Get the Liquid file and assets' },
            { step: '2', title: 'Upload to Theme', desc: 'Add to your Shopify theme files' },
            { step: '3', title: 'Customize in Editor', desc: 'Adjust settings in theme customizer' }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold mx-auto mb-3">
                {item.step}
              </div>
              <h4 className="text-white font-medium mb-1">{item.title}</h4>
              <p className="text-white/50 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default { AutomationTemplatesInfo, CoursesInfo, AIAgentsInfo, ShopifySectionsInfo };
