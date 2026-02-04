import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Check, Zap, Shield, Globe, Code, Database, Cloud, Cpu, Bot, Mail, ShoppingCart, MessageSquare, BarChart3, Palette } from 'lucide-react';

// Tool/Tech detailed data
const techDetails = {
  // AI & Automation
  'OpenAI': {
    name: 'OpenAI',
    category: 'AI Platform',
    icon: Bot,
    gradient: 'from-emerald-500 to-teal-500',
    description: 'Industry-leading AI models powering intelligent automation, natural language processing, and creative generation.',
    shortDesc: 'GPT-4 powered AI solutions',
    features: ['GPT-4 Language Models', 'Image Generation (DALL-E)', 'Embeddings & Search', 'Fine-tuning Capabilities'],
    stats: [{ value: '100M+', label: 'Weekly Users' }, { value: '500B+', label: 'Tokens Processed' }, { value: '99.9%', label: 'Uptime' }],
    tags: ['AI', 'NLP', 'Automation']
  },
  'Claude': {
    name: 'Claude (Anthropic)',
    category: 'AI Assistant',
    icon: Bot,
    gradient: 'from-orange-500 to-amber-500',
    description: 'Advanced AI assistant known for nuanced understanding, ethical responses, and long-context conversations.',
    shortDesc: 'Constitutional AI assistant',
    features: ['200K Context Window', 'Code Analysis', 'Document Understanding', 'Ethical AI Design'],
    stats: [{ value: '200K', label: 'Context Length' }, { value: '#1', label: 'Safety Ratings' }, { value: '4.9', label: 'User Rating' }],
    tags: ['AI', 'Safety', 'Analysis']
  },
  'Langchain': {
    name: 'LangChain',
    category: 'AI Framework',
    icon: Code,
    gradient: 'from-green-500 to-emerald-500',
    description: 'Framework for developing applications powered by language models with chains, agents, and memory.',
    shortDesc: 'LLM application framework',
    features: ['Chain Composition', 'Agent Workflows', 'Memory Management', 'Tool Integration'],
    stats: [{ value: '70K+', label: 'GitHub Stars' }, { value: '2M+', label: 'Downloads/Week' }, { value: '500+', label: 'Integrations' }],
    tags: ['Framework', 'LLM', 'Python']
  },
  'Zapier': {
    name: 'Zapier',
    category: 'Automation',
    icon: Zap,
    gradient: 'from-orange-500 to-red-500',
    description: 'Connect and automate workflows across 5,000+ apps without writing code.',
    shortDesc: 'No-code automation platform',
    features: ['5000+ App Integrations', 'Multi-step Zaps', 'Conditional Logic', 'Custom Webhooks'],
    stats: [{ value: '5000+', label: 'Apps' }, { value: '2M+', label: 'Businesses' }, { value: '5B+', label: 'Tasks/Year' }],
    tags: ['No-Code', 'Automation', 'Integration']
  },
  'Make': {
    name: 'Make (Integromat)',
    category: 'Automation',
    icon: Zap,
    gradient: 'from-purple-500 to-violet-500',
    description: 'Visual automation platform for complex workflows with advanced data transformation capabilities.',
    shortDesc: 'Visual workflow automation',
    features: ['Visual Scenario Builder', 'Data Transformation', 'HTTP/Webhook Support', 'Error Handling'],
    stats: [{ value: '1500+', label: 'Apps' }, { value: '500K+', label: 'Users' }, { value: '99.9%', label: 'Uptime' }],
    tags: ['Visual', 'Automation', 'Complex Flows']
  },
  
  // E-commerce & CRM
  'Shopify': {
    name: 'Shopify',
    category: 'E-commerce',
    icon: ShoppingCart,
    gradient: 'from-green-500 to-lime-500',
    description: 'Complete commerce platform for building and scaling online stores with powerful admin tools.',
    shortDesc: 'E-commerce platform',
    features: ['Storefront Builder', 'Payment Processing', 'Inventory Management', 'App Ecosystem'],
    stats: [{ value: '4.4M+', label: 'Merchants' }, { value: '$444B+', label: 'GMV' }, { value: '175+', label: 'Countries' }],
    tags: ['E-commerce', 'Retail', 'D2C']
  },
  'Gorgias': {
    name: 'Gorgias',
    category: 'Customer Support',
    icon: MessageSquare,
    gradient: 'from-blue-500 to-indigo-500',
    description: 'E-commerce helpdesk that centralizes customer conversations and enables automated responses.',
    shortDesc: 'E-commerce helpdesk',
    features: ['Omnichannel Inbox', 'Macros & Rules', 'Order Management', 'Revenue Statistics'],
    stats: [{ value: '12K+', label: 'Brands' }, { value: '50%', label: 'Ticket Reduction' }, { value: '4x', label: 'Response Speed' }],
    tags: ['Support', 'E-commerce', 'Automation']
  },
  'Klaviyo': {
    name: 'Klaviyo',
    category: 'Email Marketing',
    icon: Mail,
    gradient: 'from-green-600 to-emerald-500',
    description: 'Marketing automation platform built for e-commerce with powerful segmentation and personalization.',
    shortDesc: 'E-commerce email & SMS',
    features: ['Advanced Segmentation', 'Flow Builder', 'SMS Marketing', 'Revenue Attribution'],
    stats: [{ value: '100K+', label: 'Brands' }, { value: '$10B+', label: 'Revenue Driven' }, { value: '50+', label: 'Integrations' }],
    tags: ['Email', 'SMS', 'E-commerce']
  },
  'HubSpot': {
    name: 'HubSpot',
    category: 'CRM Platform',
    icon: Database,
    gradient: 'from-orange-500 to-amber-500',
    description: 'All-in-one CRM platform with marketing, sales, service, and content management tools.',
    shortDesc: 'Complete CRM platform',
    features: ['Marketing Hub', 'Sales Hub', 'Service Hub', 'CMS Hub'],
    stats: [{ value: '177K+', label: 'Customers' }, { value: '135+', label: 'Countries' }, { value: '#1', label: 'CRM for SMB' }],
    tags: ['CRM', 'Marketing', 'Sales']
  },
  
  // Social & Chat
  'Manychat': {
    name: 'ManyChat',
    category: 'Chat Marketing',
    icon: MessageSquare,
    gradient: 'from-blue-500 to-cyan-500',
    description: 'Chat marketing platform for Instagram, Facebook Messenger, and SMS automation.',
    shortDesc: 'Chat marketing automation',
    features: ['Instagram DM Automation', 'Comment Triggers', 'Flow Builder', 'Growth Tools'],
    stats: [{ value: '1M+', label: 'Businesses' }, { value: '1B+', label: 'Conversations' }, { value: '200+', label: 'Countries' }],
    tags: ['Chat', 'Instagram', 'SMS']
  },
  'Instagram API': {
    name: 'Instagram API',
    category: 'Social Platform',
    icon: Globe,
    gradient: 'from-pink-500 to-purple-500',
    description: 'Official Instagram Graph API for building automated messaging and content management solutions.',
    shortDesc: 'Instagram automation',
    features: ['DM Automation', 'Comment Management', 'Insights Access', 'Content Publishing'],
    stats: [{ value: '2B+', label: 'Users' }, { value: '#2', label: 'Social Platform' }, { value: '500M+', label: 'Daily Stories' }],
    tags: ['Social', 'API', 'Messaging']
  },
  
  // Development
  'React': {
    name: 'React',
    category: 'Frontend Framework',
    icon: Code,
    gradient: 'from-cyan-500 to-blue-500',
    description: 'Industry-standard JavaScript library for building dynamic, component-based user interfaces.',
    shortDesc: 'UI component library',
    features: ['Component Architecture', 'Virtual DOM', 'Rich Ecosystem', 'Server Components'],
    stats: [{ value: '210K+', label: 'GitHub Stars' }, { value: '#1', label: 'JS Framework' }, { value: '40%+', label: 'Web Market Share' }],
    tags: ['JavaScript', 'Frontend', 'UI']
  },
  'Next.js': {
    name: 'Next.js',
    category: 'React Framework',
    icon: Code,
    gradient: 'from-gray-700 to-black',
    description: 'The React framework for production with hybrid static & server rendering, and edge functions.',
    shortDesc: 'Full-stack React framework',
    features: ['App Router', 'Server Actions', 'Edge Runtime', 'Image Optimization'],
    stats: [{ value: '115K+', label: 'GitHub Stars' }, { value: '1M+', label: 'Weekly Downloads' }, { value: '#1', label: 'React Framework' }],
    tags: ['React', 'SSR', 'Full-stack']
  },
  'Webflow': {
    name: 'Webflow',
    category: 'Visual Development',
    icon: Palette,
    gradient: 'from-blue-600 to-indigo-600',
    description: 'Visual web development platform combining the power of code with design freedom.',
    shortDesc: 'Visual web builder',
    features: ['Visual Designer', 'CMS Collections', 'E-commerce', 'Interactions'],
    stats: [{ value: '3.5M+', label: 'Users' }, { value: '200K+', label: 'Sites Launched' }, { value: '$140M', label: 'Funding' }],
    tags: ['No-Code', 'Design', 'CMS']
  },
  'Vercel': {
    name: 'Vercel',
    category: 'Deployment',
    icon: Cloud,
    gradient: 'from-gray-800 to-black',
    description: 'Frontend cloud platform for deploying and scaling web applications with global edge network.',
    shortDesc: 'Frontend deployment platform',
    features: ['Zero-config Deploy', 'Edge Functions', 'Analytics', 'Preview Deployments'],
    stats: [{ value: '1M+', label: 'Developers' }, { value: '100+', label: 'Edge Locations' }, { value: '99.99%', label: 'Uptime' }],
    tags: ['Deployment', 'Edge', 'Serverless']
  },
  
  // Data & Research
  'Apollo.io': {
    name: 'Apollo.io',
    category: 'Sales Intelligence',
    icon: Database,
    gradient: 'from-purple-600 to-indigo-600',
    description: 'B2B sales intelligence platform with 275M+ contacts for prospecting and engagement.',
    shortDesc: 'Sales prospecting platform',
    features: ['Contact Database', 'Email Sequences', 'Dialer', 'Analytics'],
    stats: [{ value: '275M+', label: 'Contacts' }, { value: '73M+', label: 'Companies' }, { value: '1M+', label: 'Users' }],
    tags: ['Sales', 'Data', 'Outreach']
  },
  'LinkedIn Sales Navigator': {
    name: 'Sales Navigator',
    category: 'Social Selling',
    icon: Globe,
    gradient: 'from-blue-600 to-blue-800',
    description: 'LinkedIn\'s premium sales tool for finding and engaging with the right prospects.',
    shortDesc: 'LinkedIn sales tool',
    features: ['Advanced Search', 'Lead Recommendations', 'InMail Credits', 'CRM Sync'],
    stats: [{ value: '900M+', label: 'LinkedIn Users' }, { value: '63M+', label: 'Companies' }, { value: '#1', label: 'B2B Platform' }],
    tags: ['Social', 'B2B', 'Networking']
  },
  'Notion': {
    name: 'Notion',
    category: 'Workspace',
    icon: Database,
    gradient: 'from-gray-700 to-gray-900',
    description: 'All-in-one workspace for notes, docs, wikis, and project management with AI assistance.',
    shortDesc: 'Connected workspace',
    features: ['Databases', 'Docs & Wikis', 'AI Assistant', 'Integrations'],
    stats: [{ value: '30M+', label: 'Users' }, { value: '1M+', label: 'Teams' }, { value: '$10B', label: 'Valuation' }],
    tags: ['Productivity', 'Docs', 'Database']
  },
  'Airtable': {
    name: 'Airtable',
    category: 'Database Platform',
    icon: Database,
    gradient: 'from-yellow-500 to-orange-500',
    description: 'Low-code platform combining spreadsheet simplicity with database power for building apps.',
    shortDesc: 'Spreadsheet-database hybrid',
    features: ['Views & Filters', 'Automations', 'Interface Designer', 'Extensions'],
    stats: [{ value: '300K+', label: 'Organizations' }, { value: '80%', label: 'Fortune 100' }, { value: '$11B', label: 'Valuation' }],
    tags: ['Database', 'No-Code', 'Apps']
  },
  
  // Analytics
  'Google Analytics': {
    name: 'Google Analytics',
    category: 'Analytics',
    icon: BarChart3,
    gradient: 'from-orange-500 to-yellow-500',
    description: 'Industry-standard web analytics service tracking website traffic and user behavior.',
    shortDesc: 'Web analytics platform',
    features: ['Real-time Data', 'Custom Reports', 'Event Tracking', 'Conversion Goals'],
    stats: [{ value: '55%+', label: 'Web Market Share' }, { value: '28M+', label: 'Websites' }, { value: 'Free', label: 'Core Features' }],
    tags: ['Analytics', 'Free', 'Google']
  },
  'Hotjar': {
    name: 'Hotjar',
    category: 'Behavior Analytics',
    icon: BarChart3,
    gradient: 'from-red-500 to-orange-500',
    description: 'Product experience insights tool with heatmaps, recordings, and user feedback.',
    shortDesc: 'UX analytics & feedback',
    features: ['Heatmaps', 'Session Recordings', 'Surveys', 'Feedback Widgets'],
    stats: [{ value: '1M+', label: 'Websites' }, { value: '180+', label: 'Countries' }, { value: '900K+', label: 'Users' }],
    tags: ['UX', 'Heatmaps', 'Feedback']
  },
  
  // Default fallback
  'default': {
    name: 'Technology',
    category: 'Tool',
    icon: Cpu,
    gradient: 'from-gray-500 to-gray-700',
    description: 'Professional-grade tool used in our workflow to deliver exceptional results.',
    shortDesc: 'Professional tool',
    features: ['Industry Standard', 'Reliable Performance', 'Regular Updates', 'Support Available'],
    stats: [{ value: '★★★★★', label: 'Rating' }],
    tags: ['Tool', 'Professional']
  }
};

// Get tech data with fallback
const getTechData = (toolName) => {
  return techDetails[toolName] || { 
    ...techDetails['default'], 
    name: toolName,
    shortDesc: `${toolName} integration`
  };
};

// Tech Stack Modal
export const TechStackModal = ({ isOpen, onClose, tech }) => {
  if (!tech || !isOpen) return null;
  
  const Icon = tech.icon || Cpu;
  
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
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl z-50 p-4"
          >
            <div className={`relative rounded-3xl bg-gradient-to-br ${tech.gradient} p-[1px]`}>
              <div className="bg-black rounded-3xl p-8 overflow-hidden">
                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tech.gradient} flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{tech.name}</h3>
                    <p className="text-white/50">{tech.category}</p>
                  </div>
                </div>
                
                {/* Description */}
                <p className="text-white/70 text-lg leading-relaxed mb-8">{tech.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {tech.tags?.map((tag, i) => (
                    <span key={i} className={`px-3 py-1 rounded-full bg-gradient-to-r ${tech.gradient} text-white text-xs font-medium`}>
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* Features */}
                <div className="mb-8">
                  <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Key Features</h4>
                  <div className="grid grid-cols-2 gap-3">
                    {tech.features?.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2 text-white/60"
                      >
                        <Check className={`w-4 h-4 text-white`} />
                        <span className="text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Stats */}
                {tech.stats && (
                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                    {tech.stats.map((stat, i) => (
                      <div key={i} className="text-center">
                        <div className="text-2xl font-bold text-white">{stat.value}</div>
                        <div className="text-white/40 text-xs">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                )}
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
    const techData = getTechData(toolName);
    setSelectedTech(techData);
    setIsModalOpen(true);
  };
  
  return (
    <>
      <div className="space-y-6">
        <h4 className="text-lg font-bold text-white mb-4">{title}</h4>
        <div className="flex flex-wrap gap-3">
          {tools.map((tool, index) => {
            const techData = getTechData(tool);
            const Icon = techData.icon || Cpu;
            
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
                {/* Glow effect */}
                <div className={`absolute -inset-1 rounded-xl bg-gradient-to-r ${techData.gradient} opacity-0 group-hover:opacity-30 blur-lg transition-all duration-300`} />
                
                <div className="relative flex items-center gap-2 px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 group-hover:border-white/20 group-hover:bg-white/[0.06] transition-all duration-300">
                  <Icon className={`w-5 h-5 text-white/60 group-hover:text-white transition-colors`} />
                  <span className="text-white/80 group-hover:text-white font-medium transition-colors">{tool}</span>
                  <motion.span 
                    className="text-white/40 text-xs ml-1"
                    initial={{ opacity: 0, x: -5 }}
                    whileHover={{ opacity: 1, x: 0 }}
                  >
                    →
                  </motion.span>
                </div>
              </motion.button>
            );
          })}
        </div>
        <p className="text-white/40 text-sm">Click on any tool to learn more about how we use it</p>
      </div>
      
      <TechStackModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        tech={selectedTech} 
      />
    </>
  );
};

export default InteractiveTechStack;
export { getTechData, techDetails };
