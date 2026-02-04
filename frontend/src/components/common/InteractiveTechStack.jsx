import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Zap, Shield, Globe, Code, Database, Cloud, Cpu, Bot, Mail, ShoppingCart, MessageSquare, BarChart3, Palette } from 'lucide-react';

// Icon mapping
const iconMap = {
  'OpenAI': Bot,
  'Claude': Bot,
  'Langchain': Code,
  'Zapier': Zap,
  'Make': Zap,
  'Shopify': ShoppingCart,
  'Gorgias': MessageSquare,
  'Klaviyo': Mail,
  'HubSpot': Database,
  'Manychat': MessageSquare,
  'Instagram API': Globe,
  'React': Code,
  'Next.js': Code,
  'Webflow': Palette,
  'Vercel': Cloud,
  'Apollo.io': Database,
  'LinkedIn Sales Navigator': Globe,
  'Notion': Database,
  'Airtable': Database,
  'Google Analytics': BarChart3,
  'Hotjar': BarChart3,
  'default': Cpu
};

// Gradient mapping
const gradientMap = {
  'OpenAI': 'from-emerald-500 to-teal-500',
  'Claude': 'from-orange-500 to-amber-500',
  'Langchain': 'from-green-500 to-emerald-500',
  'Zapier': 'from-orange-500 to-red-500',
  'Make': 'from-purple-500 to-violet-500',
  'Shopify': 'from-green-500 to-lime-500',
  'Klaviyo': 'from-green-600 to-emerald-500',
  'HubSpot': 'from-orange-500 to-amber-500',
  'React': 'from-cyan-500 to-blue-500',
  'Next.js': 'from-gray-700 to-black',
  'Vercel': 'from-gray-800 to-black',
  'default': 'from-gray-500 to-gray-700'
};

// Tech Stack Modal
const TechModal = ({ isOpen, onClose, name }) => {
  if (!isOpen || !name) return null;
  
  const Icon = iconMap[name] || iconMap['default'];
  const gradient = gradientMap[name] || gradientMap['default'];
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-50 p-4"
          >
            <div className={`relative rounded-2xl bg-gradient-to-br ${gradient} p-[1px]`}>
              <div className="bg-black rounded-2xl p-6">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </button>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{name}</h3>
                    <p className="text-white/50 text-sm">Professional Tool</p>
                  </div>
                </div>
                
                <p className="text-white/70 mb-4">Industry-leading tool used in our workflow to deliver exceptional results for your project.</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <Check className="w-4 h-4 text-white" />
                    <span>Industry Standard</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <Check className="w-4 h-4 text-white" />
                    <span>Enterprise Ready</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/60 text-sm">
                    <Check className="w-4 h-4 text-white" />
                    <span>Fully Supported</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Interactive Tech Stack Section
const InteractiveTechStack = ({ tools, title = "Tools We Use" }) => {
  const [selectedTech, setSelectedTech] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const handleTechClick = (toolName) => {
    setSelectedTech(toolName);
    setIsModalOpen(true);
  };
  
  if (!tools || tools.length === 0) return null;
  
  return (
    <>
      <div className="space-y-6">
        {title && <h4 className="text-lg font-bold text-white mb-4">{title}</h4>}
        <div className="flex flex-wrap gap-3">
          {tools.map((tool, index) => {
            const Icon = iconMap[tool] || iconMap['default'];
            const gradient = gradientMap[tool] || gradientMap['default'];
            
            return (
              <motion.button
                key={tool}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleTechClick(tool)}
                className="group relative"
              >
                <div className={`absolute -inset-1 rounded-xl bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-30 blur-lg transition-all duration-300`} />
                
                <div className="relative flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-white/20 group-hover:bg-white/[0.06] transition-all duration-300">
                  <Icon className="w-5 h-5 text-white/60 group-hover:text-white transition-colors" />
                  <span className="text-white/80 group-hover:text-white font-medium transition-colors">{tool}</span>
                  <span className="text-white/40 text-xs ml-1">→</span>
                </div>
              </motion.button>
            );
          })}
        </div>
        <p className="text-white/40 text-sm">Click on any tool to learn more</p>
      </div>
      
      <TechModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        name={selectedTech} 
      />
    </>
  );
};

export default InteractiveTechStack;
