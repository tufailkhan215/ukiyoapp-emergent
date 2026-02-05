import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Workflow, GraduationCap, Bot, Layout, Download, Star, Clock, Users, Check, Sparkles, Play, Zap, ShoppingCart } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { shopCategories, automationTemplates, courses, aiAgents, getAllShopifySections } from '../../data/membershipData';
import { AutomationTemplatesInfo, CoursesInfo, AIAgentsInfo, ShopifySectionsInfo } from '../../components/shop/CategoryInfoSections';
import { shopAPI } from '../../services/shopAPI';

const iconMap = { 
  'Workflow': Workflow, 
  'GraduationCap': GraduationCap, 
  'Bot': Bot, 
  'Layout': Layout 
};

// ================== PRODUCT CARD VARIANTS ==================

const ProductCardTemplate = ({ item, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Link to={`/shop/automation-templates/${item.slug}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative"
        data-testid={`product-card-${item.slug}`}
      >
        {/* Glow effect on hover */}
        <motion.div 
          className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-2xl blur-xl"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden group-hover:border-white/20 transition-all duration-500">
          {/* Image with overlay */}
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-blue-900/20 to-cyan-900/10">
            <img 
              src={item.image} 
              alt={item.name} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Floating download icon */}
            <motion.div 
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20"
              animate={{ y: isHovered ? 0 : 10, opacity: isHovered ? 1 : 0 }}
            >
              <Download className="w-5 h-5 text-white" />
            </motion.div>
            
            {/* Price tag */}
            <div className="absolute bottom-4 left-4">
              <span className="px-4 py-2 rounded-full bg-white text-black font-bold text-sm">${item.price}</span>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-blue-400 transition-colors">{item.name}</h3>
            <p className="text-sm text-white/50 line-clamp-2 mb-4">{item.description}</p>
            
            {/* Features preview */}
            <div className="flex flex-wrap gap-2">
              {item.features?.slice(0, 2).map((feat, i) => (
                <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-white/60">{feat}</span>
              ))}
            </div>
          </div>
          
          {/* Bottom action bar */}
          <motion.div 
            className="px-6 pb-6"
            animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
          >
            <span className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold flex items-center justify-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              View Details
            </span>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
};

const ProductCardCourse = ({ item, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Link to={`/shop/courses/${item.slug}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative"
        data-testid={`product-card-${item.slug}`}
      >
        <motion.div 
          className="absolute -inset-0.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden group-hover:border-white/20 transition-all duration-500">
          {/* Image with play overlay */}
          <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-purple-900/20 to-pink-900/10">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            {/* Play button */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center"
              animate={{ scale: isHovered ? 1 : 0.8, opacity: isHovered ? 1 : 0.7 }}
            >
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:bg-white/30 transition-all">
                <Play className="w-6 h-6 text-white ml-1" />
              </div>
            </motion.div>
            
            {/* Price badge */}
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 rounded-full ${item.price === 0 ? 'bg-emerald-500 text-white' : 'bg-white text-black'} font-bold text-sm`}>
                {item.price === 0 ? 'Free' : `$${item.price}`}
              </span>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-3">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-white/40 uppercase tracking-wider">Course</span>
            </div>
            <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-purple-400 transition-colors">{item.name}</h3>
            <p className="text-sm text-white/50 line-clamp-2 mb-4">{item.description}</p>
            
            {/* Course meta */}
            <div className="flex items-center gap-4 text-sm text-white/40">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{item.duration || '2-4 hours'}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{item.students || '1.2k'}</span>
              </div>
            </div>
          </div>
          
          {/* Enroll button */}
          <div className="px-6 pb-6">
            <span className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Play className="w-4 h-4" />
              View Course
            </span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

const ProductCardAgent = ({ item, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Link to={`/shop/ai-agents/${item.slug}`} className="block">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative"
        data-testid={`product-card-${item.slug}`}
      >
        <motion.div 
          className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-2xl blur-xl"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
        
        <div className="relative bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden group-hover:border-emerald-500/30 transition-all duration-500">
          {/* Animated header */}
          <div className="relative h-32 bg-gradient-to-br from-emerald-900/30 to-teal-900/20 overflow-hidden">
            <motion.div 
              className="absolute inset-0 opacity-30"
              animate={{ backgroundPosition: isHovered ? '200% 200%' : '0% 0%' }}
              transition={{ duration: 3, ease: 'linear' }}
              style={{ 
                backgroundImage: 'radial-gradient(circle at center, rgba(16,185,129,0.3) 0%, transparent 50%)',
                backgroundSize: '100% 100%'
              }}
            />
            
            {/* Bot icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ y: isHovered ? -5 : 0 }}
                className="w-20 h-20 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center"
              >
                <Bot className="w-10 h-10 text-emerald-400" />
              </motion.div>
            </div>
            
            {/* Status indicator */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400">Active</span>
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">{item.name}</h3>
            <p className="text-sm text-white/50 line-clamp-2 mb-4">{item.description}</p>
            
            {/* Capabilities */}
            <div className="space-y-2 mb-4">
              {item.features?.slice(0, 3).map((feat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-white/60">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
            
            {/* Price and action */}
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-white">${item.price}</span>
              <span className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-medium group-hover:bg-emerald-500/20 transition-colors">
                View Details
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

const ProductCardSection = ({ item, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <Link to={`/shop/shopify-sections/${item.id}`} className="block">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group"
        data-testid={`product-card-${item.id}`}
      >
        <div className="relative bg-white/[0.02] border border-white/10 rounded-xl overflow-hidden group-hover:border-amber-500/30 transition-all duration-300">
          {/* Preview */}
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-amber-900/10 to-orange-900/5">
            <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Quick view overlay */}
            <motion.div 
              className="absolute inset-0 bg-black/60 flex items-center justify-center"
              animate={{ opacity: isHovered ? 1 : 0 }}
            >
              <span className="text-white font-medium">View Details</span>
            </motion.div>
          </div>
          
          {/* Content */}
          <div className="p-4">
            <h3 className="text-sm font-semibold text-white mb-1 line-clamp-1 group-hover:text-amber-400 transition-colors">{item.name}</h3>
            <p className="text-xs text-white/40 mb-2">{item.type || 'Section'}</p>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-white">${item.price}</span>
              <Download className="w-4 h-4 text-white/40 group-hover:text-amber-400 transition-colors" />
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

// ================== HERO VARIANTS ==================

const HeroAutomation = ({ category, productCount }) => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden">
    {/* Animated grid background */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-black" />
    
    {/* Floating elements */}
    <motion.div 
      className="absolute top-1/4 right-1/4 w-64 h-64 border border-blue-500/10 rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
    />
    
    <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
      <Link to="/membership" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Shop</span>
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
          <Workflow className="w-6 h-6 text-white" />
        </div>
        <span className="text-blue-400 font-medium">{productCount || automationTemplates.length} Templates</span>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6"
      >
        AUTOMATION<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">TEMPLATES</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-white/50 max-w-2xl mb-8"
      >
        Pre-built Make.com automation systems. Download, import, and start automating in minutes—not months.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-4"
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Zap className="w-4 h-4 text-blue-400" />
          <span className="text-white/70 text-sm">Instant Setup</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Download className="w-4 h-4 text-blue-400" />
          <span className="text-white/70 text-sm">Lifetime Access</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Star className="w-4 h-4 text-blue-400" />
          <span className="text-white/70 text-sm">5-Star Rated</span>
        </div>
      </motion.div>
    </div>
  </section>
);

const HeroCourses = ({ category, productCount }) => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/10" />
    
    {/* Decorative circles */}
    <motion.div 
      className="absolute top-20 right-20 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl"
      animate={{ scale: [1, 1.2, 1] }}
      transition={{ duration: 8, repeat: Infinity }}
    />
    
    <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
      <Link to="/membership" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Shop</span>
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <GraduationCap className="w-6 h-6 text-white" />
        </div>
        <span className="text-purple-400 font-medium">{productCount || courses.length} Courses</span>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6"
      >
        LEARN.<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">BUILD. GROW.</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-white/50 max-w-2xl mb-8"
      >
        Practical, no-fluff courses from industry experts. Learn proven frameworks you can apply immediately.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-4"
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Play className="w-4 h-4 text-purple-400" />
          <span className="text-white/70 text-sm">On-Demand</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Users className="w-4 h-4 text-purple-400" />
          <span className="text-white/70 text-sm">5K+ Students</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span className="text-emerald-400 text-sm">Free Courses Available</span>
        </div>
      </motion.div>
    </div>
  </section>
);

const HeroAgents = ({ category, productCount }) => (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/10 via-black to-black" />
    
    {/* Neural network pattern */}
    <div className="absolute inset-0 opacity-20">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-emerald-400 rounded-full"
          style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.5, 1] }}
          transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
        />
      ))}
    </div>
    
    <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
      <Link to="/membership" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Shop</span>
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <motion.div 
          className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center"
          animate={{ boxShadow: ['0 0 20px rgba(16,185,129,0.3)', '0 0 40px rgba(16,185,129,0.5)', '0 0 20px rgba(16,185,129,0.3)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Bot className="w-6 h-6 text-white" />
        </motion.div>
        <span className="text-emerald-400 font-medium">{productCount || aiAgents.length} AI Agents</span>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6"
      >
        AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">AGENTS</span><br />
        READY TO DEPLOY
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-white/50 max-w-2xl mb-8"
      >
        Pre-trained AI assistants for your business. Deploy intelligent automation that works 24/7.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-4"
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-emerald-400 text-sm">Always Online</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Zap className="w-4 h-4 text-emerald-400" />
          <span className="text-white/70 text-sm">GPT-4 Powered</span>
        </div>
      </motion.div>
    </div>
  </section>
);

const HeroSections = ({ category, productCount }) => {
  const sectionsCount = productCount || getAllShopifySections().length;
  
  return (
  <section className="relative min-h-[70vh] flex items-center overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-amber-900/10 via-black to-orange-900/5" />
    
    {/* Grid pattern */}
    <div className="absolute inset-0 bg-[linear-gradient(rgba(251,191,36,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(251,191,36,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
    
    <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
      <Link to="/membership" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Shop</span>
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
          <Layout className="w-6 h-6 text-white" />
        </div>
        <span className="text-amber-400 font-medium">{sectionsCount}+ Sections</span>
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[0.95] mb-6"
      >
        SHOPIFY<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">SECTIONS</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-xl text-white/50 max-w-2xl mb-8"
      >
        Premium Shopify 2.0 sections. Drag, drop, and customize—no coding required.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-4"
      >
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Layout className="w-4 h-4 text-amber-400" />
          <span className="text-white/70 text-sm">Shopify 2.0</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-white/70 text-sm">No Code</span>
        </div>
      </motion.div>
    </div>
  </section>
);
};

// ================== MAIN COMPONENT ==================

const ShopCategoryPage = () => {
  const { categorySlug } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingBackend, setUsingBackend] = useState(false);
  
  const category = shopCategories.find(c => c.slug === categorySlug);
  
  // Fetch products from backend or use mock data
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      
      // Try to fetch from backend first
      const backendProducts = await shopAPI.fetchProducts(categorySlug);
      
      if (backendProducts && backendProducts.length > 0) {
        setProducts(backendProducts);
        setUsingBackend(true);
      } else {
        // Fallback to mock data
        const mockProducts = getMockProducts(categorySlug);
        setProducts(mockProducts);
        setUsingBackend(false);
      }
      
      setLoading(false);
    };
    
    fetchProducts();
  }, [categorySlug]);
  
  // Get mock products based on category
  const getMockProducts = (slug) => {
    switch(slug) {
      case 'automation-templates': return automationTemplates;
      case 'courses': return courses;
      case 'ai-agents': return aiAgents;
      case 'shopify-sections': return getAllShopifySections();
      default: return [];
    }
  };
  
  if (!category) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Category Not Found</h1>
            <Link to="/membership" className="text-white/60 hover:text-white">← Back to Shop</Link>
          </div>
        </div>
      </PageTransition>
    );
  }
  
  const getHero = () => {
    switch(categorySlug) {
      case 'automation-templates': return <HeroAutomation category={category} productCount={products.length} />;
      case 'courses': return <HeroCourses category={category} productCount={products.length} />;
      case 'ai-agents': return <HeroAgents category={category} productCount={products.length} />;
      case 'shopify-sections': return <HeroSections category={category} productCount={products.length} />;
      default: return null;
    }
  };
  
  const getInfoSection = () => {
    switch(categorySlug) {
      case 'automation-templates': return <AutomationTemplatesInfo />;
      case 'courses': return <CoursesInfo />;
      case 'ai-agents': return <AIAgentsInfo />;
      case 'shopify-sections': return <ShopifySectionsInfo />;
      default: return null;
    }
  };
  
  const getProductCard = (item, index) => {
    switch(categorySlug) {
      case 'automation-templates': return <ProductCardTemplate key={item.id} item={item} index={index} />;
      case 'courses': return <ProductCardCourse key={item.id} item={item} index={index} />;
      case 'ai-agents': return <ProductCardAgent key={item.id} item={item} index={index} />;
      case 'shopify-sections': return <ProductCardSection key={item.id} item={item} index={index} />;
      default: return null;
    }
  };
  
  const gridClass = categorySlug === 'shopify-sections' ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4' : 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6';
  
  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid={`shop-${categorySlug}`}>
        {getHero()}
        
        {/* Category Info Section with Infographics */}
        {getInfoSection()}
        
        {/* Products Grid */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-center justify-between mb-12">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Browse)</span>
                <h2 className="text-2xl font-bold text-white">
                  {loading ? 'Loading...' : `${products.length} Products Available`}
                  {usingBackend && <span className="ml-2 text-xs text-emerald-400 font-normal">(Live)</span>}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm">Sort by:</span>
                <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-white/30">
                  <option>Popular</option>
                  <option>Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>
            
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
              </div>
            ) : (
              <div className={`grid ${gridClass}`}>
                {products.map((item, index) => getProductCard(item, index))}
              </div>
            )}
          </div>
        </section>
        
        {/* Membership CTA */}
        <section className="relative py-20 lg:py-28">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get Unlimited Access</h2>
              <p className="text-white/50 mb-8">Join membership and download everything for one monthly price.</p>
              <Link 
                to="/membership" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                <span>View Membership Plans</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ShopCategoryPage;
