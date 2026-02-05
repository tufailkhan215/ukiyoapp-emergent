import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Download, Zap, Users, ArrowRight, Workflow, GraduationCap, Bot, Layout, Star, Shield, Headphones, Sparkles, ChevronDown } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { membershipPlans, shopCategories, getTotalLibraryItems, automationTemplates, courses, aiAgents } from '../../data/membershipData';
import { TrustIndicators, TestimonialCarousel, SocialProofBanner } from '../../components/common/SocialProof';

// Enhanced Product Card with micro-interactions
const ProductCard = ({ item, showFree, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      {/* Glow on hover */}
      <motion.div 
        className="absolute -inset-0.5 bg-gradient-to-r from-white/10 to-white/5 rounded-2xl blur-lg"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      />
      
      <div className="relative p-4 rounded-xl bg-white/[0.02] border border-white/10 group-hover:border-white/20 transition-all duration-300">
        <div className="aspect-video rounded-lg overflow-hidden mb-3 bg-white/5">
          <motion.img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <h4 className="text-white font-medium text-sm line-clamp-1 group-hover:text-white transition-colors">{item.name}</h4>
        <p className="text-white/40 text-xs mt-1">{showFree && item.price === 0 ? 'Free' : `$${item.price}`}</p>
        
        {/* Hover action hint */}
        <motion.div 
          className="mt-2 flex items-center gap-1 text-xs text-white/30"
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 5 }}
        >
          <Download className="w-3 h-3" />
          <span>Included in membership</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

// Enhanced Category Card with animated border
const CategoryCard = ({ cat, iconMap, index }) => {
  const Icon = iconMap[cat.icon] || Workflow;
  const [isHovered, setIsHovered] = useState(false);
  
  const colorMap = {
    'automation-templates': 'from-blue-500 to-cyan-500',
    'courses': 'from-purple-500 to-pink-500',
    'ai-agents': 'from-emerald-500 to-teal-500',
    'shopify-sections': 'from-amber-500 to-orange-500'
  };
  
  const bgColor = colorMap[cat.slug] || 'from-white/20 to-white/10';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/shop/${cat.slug}`} className="group block relative">
        {/* Animated border */}
        <motion.div 
          className={`absolute -inset-0.5 bg-gradient-to-r ${bgColor} rounded-2xl opacity-0 blur-sm`}
          animate={{ opacity: isHovered ? 0.5 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/10 group-hover:bg-white/[0.04] transition-all duration-300">
          {/* Icon with animation */}
          <motion.div 
            className={`w-14 h-14 rounded-xl bg-gradient-to-br ${bgColor} flex items-center justify-center mb-4`}
            animate={{ 
              scale: isHovered ? 1.1 : 1,
              rotate: isHovered ? 5 : 0
            }}
            transition={{ duration: 0.3 }}
          >
            <Icon className="w-7 h-7 text-white" />
          </motion.div>
          
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white transition-colors">{cat.name}</h3>
          <p className="text-white/50 text-sm mb-4 line-clamp-2">{cat.description}</p>
          
          {/* Footer with animated arrow */}
          <div className="flex items-center justify-between">
            <span className="text-white/40 text-sm">{cat.itemCount}+ items</span>
            <motion.div
              animate={{ x: isHovered ? 5 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// Enhanced Pricing Card
const PricingCard = ({ plan, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      {/* Highlight glow for popular plan */}
      {plan.highlighted && (
        <motion.div 
          className="absolute -inset-1 bg-gradient-to-r from-white/20 to-white/5 rounded-3xl blur-xl"
          animate={{ opacity: isHovered ? 1 : 0.5 }}
        />
      )}
      
      <div className={`relative p-8 rounded-2xl border transition-all duration-300 ${plan.highlighted ? 'bg-white/[0.04] border-white/20' : 'bg-white/[0.02] border-white/10'} ${isHovered ? 'border-white/30' : ''}`}>
        {plan.badge && (
          <motion.div 
            className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold rounded-full"
            animate={{ y: isHovered ? -2 : 0 }}
          >
            {plan.badge}
          </motion.div>
        )}
        
        <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
        <p className="text-white/50 text-sm mb-6">{plan.description}</p>
        
        <div className="flex items-baseline gap-1 mb-6">
          <motion.span 
            className="text-4xl font-black text-white"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.2 }}
          >
            ${plan.price}
          </motion.span>
          <span className="text-white/40">/{plan.period}</span>
        </div>
        
        <div className="space-y-3 mb-8">
          {plan.features.slice(0, 4).map((feature, i) => (
            <motion.div 
              key={i}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
            >
              <Check className="w-4 h-4 text-emerald-400" />
              <span className="text-white/60 text-sm">{feature}</span>
            </motion.div>
          ))}
        </div>
        
        <Link 
          to="/contact" 
          className={`block w-full py-3 rounded-full text-center font-semibold transition-all ${plan.highlighted ? 'bg-white text-black hover:bg-gray-200' : 'border border-white/20 text-white hover:bg-white/10'}`}
        >
          Get Started
        </Link>
      </div>
    </motion.div>
  );
};

// FAQ with animation
const FaqCard = ({ question, answer, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-2xl bg-white/[0.02] border border-white/10 overflow-hidden"
    >
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left"
      >
        <h4 className="text-white font-medium pr-4">{question}</h4>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="overflow-hidden"
      >
        <p className="px-6 pb-6 text-white/50 text-sm">{answer}</p>
      </motion.div>
    </motion.div>
  );
};

// Animated stat card
const StatCard = ({ value, label, index }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1 }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center cursor-default"
  >
    <motion.div 
      className="text-4xl md:text-5xl font-black text-white mb-1"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {value}
    </motion.div>
    <p className="text-white/40 text-sm">{label}</p>
  </motion.div>
);

const MembershipPage = () => {
  const totalItems = getTotalLibraryItems();
  const iconMap = { 'Workflow': Workflow, 'GraduationCap': GraduationCap, 'Bot': Bot, 'Layout': Layout };
  
  // Prepare shop categories with links
  const categoriesWithLinks = shopCategories.map(cat => ({
    ...cat,
    link: `/shop/${cat.slug}`
  }));

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid="membership-page">
        
        {/* HERO */}
        <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
          {/* Background elements */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03),transparent_50%)]" />
          <motion.div 
            className="absolute top-1/4 left-1/4 w-96 h-96 border border-white/[0.02] rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div 
            className="absolute bottom-1/4 right-1/4 w-64 h-64 border border-white/[0.03] rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          />
          
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20 text-center">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
            >
              (Membership)
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-4"
            >
              UNLIMITED
            </motion.h1>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white/40 leading-[0.9] mb-8"
            >
              DIGITAL ASSETS
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12"
            >
              One subscription. Complete access to automation templates, courses, AI agents, and Shopify sections.
            </motion.p>
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
              <StatCard value={`${totalItems.templates}+`} label="Templates" index={0} />
              <StatCard value={`${totalItems.courses}+`} label="Courses" index={1} />
              <StatCard value={`${totalItems.agents}+`} label="AI Agents" index={2} />
              <StatCard value={`${totalItems.sections}+`} label="Sections" index={3} />
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="inline-block p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20"
            >
              <p className="text-white/60 text-sm mb-1">Total Library Value</p>
              <p className="text-4xl font-black text-emerald-400">$2,500+</p>
            </motion.div>
          </div>
        </section>

        {/* VALUE PROPS */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Why Membership)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Everything You Need</h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { icon: Download, title: 'Unlimited Downloads', desc: 'No limits, no extra fees' },
                { icon: Zap, title: 'Instant Access', desc: 'Start using immediately' },
                { icon: Sparkles, title: 'New Releases', desc: 'Get all new content' },
                { icon: Users, title: 'Community', desc: 'Private Discord access' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center group cursor-default"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <item.icon className="w-7 h-7 text-white/60 group-hover:text-white transition-colors" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-white/50 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Star, title: 'Premium Quality', desc: 'Battle-tested templates', color: 'text-yellow-400' },
                { icon: Shield, title: 'Cancel Anytime', desc: 'No contracts', color: 'text-emerald-400' },
                { icon: Headphones, title: 'Priority Support', desc: 'Direct team access', color: 'text-blue-400' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  whileHover={{ x: 5 }}
                  className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4"
                >
                  <item.icon className={`w-8 h-8 ${item.color}`} />
                  <div>
                    <h4 className="text-white font-medium">{item.title}</h4>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Pricing)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Choose Your Plan</h2>
              <p className="text-white/50 max-w-xl mx-auto">Start with monthly or save with longer commitments.</p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              <PricingCard plan={membershipPlans[0]} index={0} />
              <PricingCard plan={{ ...membershipPlans[1], highlighted: true, badge: 'Most Popular' }} index={1} />
              <PricingCard plan={membershipPlans[2]} index={2} />
            </div>
          </div>
        </section>

        {/* LIBRARY CATEGORIES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Browse Library)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">What's Included</h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categoriesWithLinks.map((cat, i) => (
                <CategoryCard key={cat.id} cat={cat} iconMap={iconMap} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* DETAILED CATEGORY BREAKDOWN */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Deep Dive)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Everything in Detail</h2>
              <p className="text-white/50 max-w-2xl mx-auto">Each category is packed with premium assets designed to help you ship faster.</p>
            </motion.div>
            
            {/* Automation Templates Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 p-8 rounded-3xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border border-blue-500/20"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Workflow className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Automation Templates</h3>
                      <span className="text-blue-400 text-sm">8 templates • $99 each value</span>
                    </div>
                  </div>
                  <p className="text-white/50 mb-6">Pre-built Make.com blueprints for common business workflows. Import, connect your apps, and start automating in minutes.</p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {['Lead Generation', 'Social Media', 'Email Marketing', 'Content Pipeline'].map((use, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                        <Check className="w-4 h-4 text-blue-400" />
                        <span>{use}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/shop/automation-templates" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium">
                    View All Templates <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-blue-400">50+</div>
                    <div className="text-white/40 text-xs">Scenarios</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">100</div>
                    <div className="text-white/40 text-xs">Hours Saved</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">5m</div>
                    <div className="text-white/40 text-xs">Setup Time</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Courses Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 p-8 rounded-3xl bg-gradient-to-br from-purple-500/5 to-pink-500/5 border border-purple-500/20"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Courses</h3>
                      <span className="text-purple-400 text-sm">11 courses • Free & Premium</span>
                    </div>
                  </div>
                  <p className="text-white/50 mb-6">Practical, project-based courses teaching AI tools, content creation, and brand building. Learn skills you can apply immediately.</p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {['AI Image Generation', 'Prompt Engineering', 'Video Production', 'Brand Systems'].map((skill, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                        <Check className="w-4 h-4 text-purple-400" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/shop/courses" className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 font-medium">
                    View All Courses <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-purple-400">50+</div>
                    <div className="text-white/40 text-xs">Lessons</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">15</div>
                    <div className="text-white/40 text-xs">Hours</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-emerald-400">FREE</div>
                    <div className="text-white/40 text-xs">Courses Avail.</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Agents Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8 p-8 rounded-3xl bg-gradient-to-br from-emerald-500/5 to-teal-500/5 border border-emerald-500/20"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">AI Agents</h3>
                      <span className="text-emerald-400 text-sm">10 agents • GPT-4 powered</span>
                    </div>
                  </div>
                  <p className="text-white/50 mb-6">Purpose-built AI assistants for specific tasks. Pre-trained with domain knowledge and optimized prompts for immediate deployment.</p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {['Customer Support', 'Sales Outreach', 'SEO Strategy', 'Course Creation'].map((use, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span>{use}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/shop/ai-agents" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-medium">
                    View All Agents <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-emerald-400">10</div>
                    <div className="text-white/40 text-xs">Specialists</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">24/7</div>
                    <div className="text-white/40 text-xs">Available</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">∞</div>
                    <div className="text-white/40 text-xs">Conversations</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Shopify Sections Card */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl bg-gradient-to-br from-amber-500/5 to-orange-500/5 border border-amber-500/20"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                      <Layout className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">Shopify Sections</h3>
                      <span className="text-amber-400 text-sm">86 sections • No code required</span>
                    </div>
                  </div>
                  <p className="text-white/50 mb-6">Premium Shopify 2.0 sections for every store need. Drag, drop, and customize in the theme editor—zero coding required.</p>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {['Hero Sections (25)', 'CTA Sections (19)', 'Media Galleries (23)', 'Collections (9)'].map((type, i) => (
                      <div key={i} className="flex items-center gap-2 text-white/60 text-sm">
                        <Check className="w-4 h-4 text-amber-400" />
                        <span>{type}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/shop/shopify-sections" className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 font-medium">
                    View All Sections <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-amber-400">86</div>
                    <div className="text-white/40 text-xs">Sections</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">5</div>
                    <div className="text-white/40 text-xs">Categories</div>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 text-center">
                    <div className="text-3xl font-black text-white">100%</div>
                    <div className="text-white/40 text-xs">Customizable</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* FEATURED TEMPLATES */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Featured)</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Automation Templates</h3>
              </div>
              <Link to="/shop/automation-templates" className="text-white/60 hover:text-white text-sm flex items-center gap-2 group">
                View All 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {automationTemplates.slice(0, 4).map((item, i) => (
                <ProductCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED COURSES */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Featured)</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Courses</h3>
              </div>
              <Link to="/shop/courses" className="text-white/60 hover:text-white text-sm flex items-center gap-2 group">
                View All 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {courses.slice(0, 4).map((item, i) => (
                <ProductCard key={item.id} item={item} showFree index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED AGENTS */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Featured)</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">AI Agents</h3>
              </div>
              <Link to="/shop/ai-agents" className="text-white/60 hover:text-white text-sm flex items-center gap-2 group">
                View All 
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {aiAgents.slice(0, 4).map((item, i) => (
                <ProductCard key={item.id} item={item} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[800px] mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Questions)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked</h2>
            </motion.div>
            <div className="space-y-4">
              <FaqCard question="How does membership work?" answer="Choose a plan and get instant access to download any asset. No limits." index={0} />
              <FaqCard question="Can I download everything at once?" answer="Yes! No download limits. Download as many assets as you want." index={1} />
              <FaqCard question="What happens when I cancel?" answer="You keep everything downloaded. Just lose access to new downloads." index={2} />
              <FaqCard question="Do you add new content?" answer="Yes! We add new templates, courses, and agents regularly." index={3} />
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Social Proof)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">What Our Members Say</h2>
              <TrustIndicators className="mb-12" />
            </motion.div>
            <TestimonialCarousel />
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to Start Building?</h2>
              <p className="text-white/50 text-lg mb-8">Join hundreds of creators using our library to ship faster.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link to="/contact" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold">
                    <span>Get Started Today</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
                  <Link to="/shop/automation-templates" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold border border-white/10">
                    <span>Browse Samples</span>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default MembershipPage;
