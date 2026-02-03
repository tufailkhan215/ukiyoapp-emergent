// Ukiyo Productions - Service Details Data
// All 12 premium services organized by category

export const serviceCategories = {
  'brand-strategy': {
    name: 'Brand Strategy',
    tagline: 'Define your edge',
    color: '#ffffff',
    services: ['company-agent-builder', 'partnership-collaboration']
  },
  'ai-automations': {
    name: 'AI Automations',
    tagline: 'Streamline operations',
    color: '#ffffff',
    services: ['ai-revenue-concierge']
  },
  'brand-identity': {
    name: 'Brand Identity',
    tagline: 'Stand out visually',
    color: '#ffffff',
    services: ['graphic-design']
  },
  'digital-experience': {
    name: 'Digital Experience',
    tagline: 'Captivate audiences',
    color: '#ffffff',
    services: ['web-development', 'mobile-app-development']
  },
  'content-production': {
    name: 'Content Production',
    tagline: 'Visual storytelling',
    color: '#ffffff',
    services: ['monthly-content-calendar', 'pinterest-seo', 'seo-blog']
  },
  'growth-marketing': {
    name: 'Growth Marketing',
    tagline: 'Data-driven growth',
    color: '#ffffff',
    services: ['klaviyo-flows', 'paid-ads-creative', 'virtual-assistance']
  }
};

export const serviceDetails = {
  // BRAND STRATEGY SERVICES
  'company-agent-builder': {
    id: 'company-agent-builder',
    category: 'brand-strategy',
    title: 'Company Agent Builder',
    subtitle: 'Your Brand\'s AI-Powered Strategic Partner',
    heroTagline: 'Build intelligent agents that embody your brand values',
    description: 'Create custom AI agents that understand your company inside and out. From customer service to sales, your brand voice stays consistent across every interaction.',
    longDescription: 'In an era where customer expectations are at an all-time high, having a consistent brand voice across every touchpoint is crucial. Our Company Agent Builder service creates bespoke AI agents trained on your brand guidelines, tone of voice, product knowledge, and company values. These agents become extensions of your team, handling everything from customer inquiries to lead qualification with the precision and personality your brand deserves.',
    stats: [
      { value: '24/7', label: 'Availability', desc: 'Always-on brand representation' },
      { value: '90%', label: 'Query Resolution', desc: 'First-contact resolution rate' },
      { value: '40%', label: 'Cost Reduction', desc: 'In customer service operations' },
      { value: '3x', label: 'Faster Response', desc: 'Compared to traditional support' }
    ],
    features: [
      { title: 'Brand Voice Training', desc: 'AI agents trained on your unique tone, values, and messaging guidelines' },
      { title: 'Multi-Channel Deployment', desc: 'Deploy across website, email, social media, and messaging platforms' },
      { title: 'Knowledge Base Integration', desc: 'Connected to your products, services, and company information' },
      { title: 'Continuous Learning', desc: 'Agents improve over time based on interactions and feedback' },
      { title: 'Human Handoff', desc: 'Seamless escalation to human agents when needed' },
      { title: 'Analytics Dashboard', desc: 'Real-time insights into agent performance and customer satisfaction' }
    ],
    process: [
      { step: '01', title: 'Discovery Workshop', desc: 'Deep dive into your brand voice, values, and customer journey' },
      { step: '02', title: 'Knowledge Mapping', desc: 'Document all products, services, FAQs, and brand guidelines' },
      { step: '03', title: 'Agent Development', desc: 'Build and train your custom AI agent with your brand DNA' },
      { step: '04', title: 'Testing & Refinement', desc: 'Rigorous testing across scenarios and edge cases' },
      { step: '05', title: 'Deployment', desc: 'Launch across your chosen channels with monitoring' },
      { step: '06', title: 'Optimization', desc: 'Continuous improvement based on real interactions' }
    ],
    useCases: [
      'Customer Support Automation',
      'Sales Lead Qualification',
      'Product Recommendations',
      'Appointment Scheduling',
      'FAQ Handling',
      'Onboarding Assistance'
    ],
    testimonial: {
      quote: 'The Company Agent Builder transformed how we interact with customers. Our brand voice is now perfectly consistent 24/7.',
      author: 'Sarah Chen',
      role: 'CEO, TechVenture AI'
    },
    pricing: {
      starting: '$5,000',
      type: 'per agent',
      includes: ['Brand voice training', 'Knowledge base setup', '90-day support', 'Monthly optimizations']
    }
  },

  'partnership-collaboration': {
    id: 'partnership-collaboration',
    category: 'brand-strategy',
    title: 'Partnership & Collaboration Engine',
    subtitle: 'Strategic Alliances That Amplify Growth',
    heroTagline: 'Build powerful partnerships that multiply your reach',
    description: 'Identify, nurture, and manage strategic partnerships that align with your brand values and accelerate growth through collaborative opportunities.',
    longDescription: 'In today\'s interconnected business landscape, the right partnerships can be transformative. Our Partnership & Collaboration Engine is a comprehensive service that helps you identify potential partners, evaluate strategic fit, negotiate terms, and manage ongoing relationships. We leverage data-driven insights and relationship intelligence to build a partnership portfolio that amplifies your brand reach and creates mutual value.',
    stats: [
      { value: '150+', label: 'Partnerships Built', desc: 'Successful collaborations launched' },
      { value: '3.5x', label: 'Average ROI', desc: 'Return on partnership investment' },
      { value: '60%', label: 'Reach Expansion', desc: 'Average audience growth' },
      { value: '45', label: 'Days to Launch', desc: 'Average partnership activation time' }
    ],
    features: [
      { title: 'Partner Discovery', desc: 'AI-powered identification of ideal partnership opportunities' },
      { title: 'Strategic Fit Analysis', desc: 'Deep evaluation of brand alignment and value potential' },
      { title: 'Negotiation Support', desc: 'Expert guidance through partnership terms and agreements' },
      { title: 'Collaboration Framework', desc: 'Structured approach to joint initiatives and campaigns' },
      { title: 'Relationship Management', desc: 'Ongoing nurturing and optimization of partnerships' },
      { title: 'Performance Tracking', desc: 'Clear metrics and reporting on partnership outcomes' }
    ],
    process: [
      { step: '01', title: 'Opportunity Mapping', desc: 'Identify your ideal partner profile and objectives' },
      { step: '02', title: 'Partner Research', desc: 'AI-driven discovery of potential partners in your space' },
      { step: '03', title: 'Outreach Strategy', desc: 'Craft compelling partnership proposals' },
      { step: '04', title: 'Negotiation', desc: 'Structure win-win partnership terms' },
      { step: '05', title: 'Launch Planning', desc: 'Develop joint go-to-market strategy' },
      { step: '06', title: 'Ongoing Management', desc: 'Nurture and optimize the relationship' }
    ],
    useCases: [
      'Co-Marketing Campaigns',
      'Product Integrations',
      'Affiliate Programs',
      'Influencer Partnerships',
      'White-Label Arrangements',
      'Joint Ventures'
    ],
    testimonial: {
      quote: 'They identified partnership opportunities we never would have found on our own. Game-changing for our growth.',
      author: 'Marcus Williams',
      role: 'Founder, Luxe Lifestyle'
    },
    pricing: {
      starting: '$3,500',
      type: 'per month',
      includes: ['Partner discovery', 'Outreach management', 'Negotiation support', 'Monthly reporting']
    }
  },

  // AI AUTOMATIONS SERVICES
  'ai-revenue-concierge': {
    id: 'ai-revenue-concierge',
    category: 'ai-automations',
    title: 'AI Revenue Concierge Chatbot',
    subtitle: 'Website + Instagram DM Automation',
    heroTagline: 'Turn conversations into conversions, 24/7',
    description: 'An intelligent AI chatbot that engages visitors on your website and Instagram DMs, qualifying leads and driving revenue while you sleep.',
    longDescription: 'The AI Revenue Concierge is your always-on sales assistant that lives on your website and Instagram. It doesn\'t just answer questions—it understands buying intent, qualifies leads, recommends products, handles objections, and guides prospects through to purchase. With natural language processing that feels genuinely human, your visitors get instant, helpful responses that move them closer to becoming customers.',
    stats: [
      { value: '35%', label: 'Conversion Lift', desc: 'Increase in visitor-to-customer rate' },
      { value: '< 3s', label: 'Response Time', desc: 'Average time to first response' },
      { value: '78%', label: 'Lead Capture', desc: 'Of engaged visitors provide contact info' },
      { value: '$2.4M', label: 'Revenue Driven', desc: 'For clients in past 12 months' }
    ],
    features: [
      { title: 'Dual-Platform Deployment', desc: 'Seamless presence on website and Instagram DMs' },
      { title: 'Intent Recognition', desc: 'AI understands what visitors really want' },
      { title: 'Product Recommendations', desc: 'Smart suggestions based on conversation context' },
      { title: 'Lead Qualification', desc: 'Automatically scores and routes high-value leads' },
      { title: 'Cart Recovery', desc: 'Re-engage visitors who abandoned checkout' },
      { title: 'Appointment Booking', desc: 'Integrated scheduling for calls and demos' }
    ],
    process: [
      { step: '01', title: 'Revenue Audit', desc: 'Analyze your current conversion funnel and opportunities' },
      { step: '02', title: 'Conversation Design', desc: 'Map out optimal conversation flows for your business' },
      { step: '03', title: 'AI Training', desc: 'Train the chatbot on your products and sales process' },
      { step: '04', title: 'Integration', desc: 'Connect to your website, Instagram, and CRM' },
      { step: '05', title: 'Launch & Test', desc: 'Go live with A/B testing and optimization' },
      { step: '06', title: 'Scale & Optimize', desc: 'Continuous improvement for maximum ROI' }
    ],
    useCases: [
      'E-commerce Sales',
      'Service Booking',
      'Lead Generation',
      'Customer Support',
      'Product Discovery',
      'Upselling & Cross-selling'
    ],
    testimonial: {
      quote: 'Our Instagram DMs went from a time-sink to our highest-converting channel. The AI handles 80% of inquiries perfectly.',
      author: 'Emily Rodriguez',
      role: 'CMO, GreenTech Solutions'
    },
    pricing: {
      starting: '$2,500',
      type: 'per month',
      includes: ['Website + IG integration', 'Custom conversation flows', 'CRM sync', '24/7 operation']
    }
  },

  // BRAND IDENTITY SERVICES
  'graphic-design': {
    id: 'graphic-design',
    category: 'brand-identity',
    title: 'Graphic Design & Brand Identity',
    subtitle: 'Visual Systems That Command Attention',
    heroTagline: 'Design that tells your story at a glance',
    description: 'Comprehensive brand identity design that creates cohesive, memorable visual systems across all touchpoints.',
    longDescription: 'Your brand identity is more than a logo—it\'s the complete visual language that communicates who you are before you say a word. Our Graphic Design & Brand Identity service creates comprehensive visual systems that work seamlessly across digital and print, ensuring every touchpoint reinforces your brand story. From strategic logo design to complete brand guidelines, we build identities that are distinctive, scalable, and built to last.',
    stats: [
      { value: '500+', label: 'Brands Created', desc: 'Complete identity systems delivered' },
      { value: '94%', label: 'Client Retention', desc: 'Return for additional design work' },
      { value: '2.5x', label: 'Recognition Lift', desc: 'Average brand recall improvement' },
      { value: '15', label: 'Design Awards', desc: 'Industry recognition for our work' }
    ],
    features: [
      { title: 'Logo Design System', desc: 'Primary, secondary, and responsive logo variations' },
      { title: 'Color Architecture', desc: 'Strategic palette with usage guidelines' },
      { title: 'Typography System', desc: 'Curated fonts with hierarchy and pairing rules' },
      { title: 'Visual Elements', desc: 'Patterns, icons, illustrations, and photography style' },
      { title: 'Brand Guidelines', desc: 'Comprehensive documentation for consistency' },
      { title: 'Asset Library', desc: 'Complete set of production-ready files' }
    ],
    process: [
      { step: '01', title: 'Brand Discovery', desc: 'Deep dive into your vision, values, and audience' },
      { step: '02', title: 'Competitive Analysis', desc: 'Research the visual landscape in your space' },
      { step: '03', title: 'Concept Development', desc: 'Explore multiple creative directions' },
      { step: '04', title: 'Design Refinement', desc: 'Iterate on the chosen direction to perfection' },
      { step: '05', title: 'System Extension', desc: 'Build out the complete visual system' },
      { step: '06', title: 'Guidelines & Handoff', desc: 'Document everything for consistent use' }
    ],
    useCases: [
      'New Brand Launch',
      'Brand Refresh',
      'Merger Rebrand',
      'Product Line Branding',
      'Event Branding',
      'Personal Branding'
    ],
    testimonial: {
      quote: 'The brand identity they created elevated our entire business. We\'re now seen as the premium option in our market.',
      author: 'David Park',
      role: 'Director of Marketing, Urban Eats'
    },
    pricing: {
      starting: '$8,000',
      type: 'per project',
      includes: ['Logo system', 'Color & typography', 'Brand guidelines', 'Asset library']
    }
  },

  // DIGITAL EXPERIENCE SERVICES
  'web-development': {
    id: 'web-development',
    category: 'digital-experience',
    title: 'Website & Web Development',
    subtitle: 'Digital Experiences That Convert',
    heroTagline: 'Websites that work as hard as you do',
    description: 'Custom website design and development that combines stunning visuals with performance-driven architecture.',
    longDescription: 'Your website is your most important digital asset—it\'s where first impressions are made and business happens. Our Website & Web Development service creates custom digital experiences that look stunning, load fast, and convert visitors into customers. We combine award-winning design with modern development practices to build websites that are as beautiful as they are functional.',
    stats: [
      { value: '200+', label: 'Sites Launched', desc: 'Custom websites delivered' },
      { value: '< 2s', label: 'Load Time', desc: 'Average page speed' },
      { value: '45%', label: 'Conversion Lift', desc: 'Average improvement in conversions' },
      { value: '99.9%', label: 'Uptime', desc: 'Reliability across all projects' }
    ],
    features: [
      { title: 'Custom Design', desc: 'Unique designs that reflect your brand perfectly' },
      { title: 'Responsive Development', desc: 'Flawless experience across all devices' },
      { title: 'Performance Optimization', desc: 'Lightning-fast load times and smooth interactions' },
      { title: 'SEO Foundation', desc: 'Built for search engine visibility from day one' },
      { title: 'CMS Integration', desc: 'Easy content management for your team' },
      { title: 'Analytics Setup', desc: 'Track what matters with proper instrumentation' }
    ],
    process: [
      { step: '01', title: 'Strategy', desc: 'Define goals, audience, and success metrics' },
      { step: '02', title: 'Wireframing', desc: 'Plan the structure and user experience' },
      { step: '03', title: 'Design', desc: 'Create the visual design and interactions' },
      { step: '04', title: 'Development', desc: 'Build with clean, scalable code' },
      { step: '05', title: 'Testing', desc: 'Rigorous QA across devices and browsers' },
      { step: '06', title: 'Launch & Support', desc: 'Deploy and provide ongoing maintenance' }
    ],
    useCases: [
      'Corporate Websites',
      'E-commerce Stores',
      'Landing Pages',
      'Web Applications',
      'Portfolio Sites',
      'Marketing Microsites'
    ],
    testimonial: {
      quote: 'Our new website generated more leads in the first month than our old site did in a year. The ROI was immediate.',
      author: 'Jennifer Liu',
      role: 'VP of Growth, Fintech Pro'
    },
    pricing: {
      starting: '$15,000',
      type: 'per project',
      includes: ['Custom design', 'Responsive development', 'CMS setup', '90-day support']
    }
  },

  'mobile-app-development': {
    id: 'mobile-app-development',
    category: 'digital-experience',
    title: 'Mobile & App Development',
    subtitle: 'Apps That Users Love',
    heroTagline: 'Pocket-sized experiences, enterprise-grade quality',
    description: 'Native and cross-platform mobile app development that delivers seamless user experiences and business results.',
    longDescription: 'Mobile is where your customers are. Our Mobile & App Development service creates native and cross-platform applications that users love to use. From concept to App Store, we handle every aspect of mobile development with a focus on user experience, performance, and business outcomes. Whether you need a customer-facing app or an internal tool, we build mobile experiences that drive engagement and deliver results.',
    stats: [
      { value: '50+', label: 'Apps Launched', desc: 'iOS and Android apps delivered' },
      { value: '4.8', label: 'Average Rating', desc: 'Across App Store & Play Store' },
      { value: '2M+', label: 'Downloads', desc: 'Total downloads across all apps' },
      { value: '65%', label: 'DAU Rate', desc: 'Average daily active user rate' }
    ],
    features: [
      { title: 'Native Development', desc: 'iOS (Swift) and Android (Kotlin) excellence' },
      { title: 'Cross-Platform', desc: 'React Native and Flutter for efficiency' },
      { title: 'UI/UX Design', desc: 'Intuitive interfaces that delight users' },
      { title: 'Backend Integration', desc: 'Robust APIs and cloud infrastructure' },
      { title: 'Push Notifications', desc: 'Engage users with timely, relevant messages' },
      { title: 'Analytics & Tracking', desc: 'Understand user behavior and optimize' }
    ],
    process: [
      { step: '01', title: 'Discovery', desc: 'Define app goals and user needs' },
      { step: '02', title: 'Prototyping', desc: 'Create interactive prototypes for validation' },
      { step: '03', title: 'Design', desc: 'Craft beautiful, intuitive interfaces' },
      { step: '04', title: 'Development', desc: 'Build with modern frameworks and best practices' },
      { step: '05', title: 'Testing', desc: 'Comprehensive QA and beta testing' },
      { step: '06', title: 'Launch', desc: 'App Store submission and marketing support' }
    ],
    useCases: [
      'Consumer Apps',
      'Enterprise Solutions',
      'E-commerce Mobile',
      'Social Platforms',
      'Fitness & Health',
      'On-Demand Services'
    ],
    testimonial: {
      quote: 'They turned our idea into an app that our users can\'t put down. The engagement metrics exceeded all expectations.',
      author: 'Alex Rivera',
      role: 'Founder, StartupXYZ'
    },
    pricing: {
      starting: '$25,000',
      type: 'per project',
      includes: ['Design & development', 'iOS or Android', 'Backend setup', '6-month support']
    }
  },

  // CONTENT PRODUCTION SERVICES
  'monthly-content-calendar': {
    id: 'monthly-content-calendar',
    category: 'content-production',
    title: 'Monthly Content Calendar',
    subtitle: 'Strategic Content, Consistently Delivered',
    heroTagline: 'Never wonder what to post again',
    description: 'Done-for-you monthly content planning and creation that keeps your brand visible and engaging across all platforms.',
    longDescription: 'Consistent, high-quality content is the lifeblood of modern marketing—but it\'s also incredibly time-consuming. Our Monthly Content Calendar service takes the burden off your shoulders with strategic planning and professional content creation delivered every month. We research trending topics, align with your marketing goals, and create a mix of content that engages, educates, and converts your audience.',
    stats: [
      { value: '30+', label: 'Posts per Month', desc: 'Across all your platforms' },
      { value: '156%', label: 'Engagement Lift', desc: 'Average increase in engagement' },
      { value: '4x', label: 'Time Saved', desc: 'Hours reclaimed for your team' },
      { value: '100%', label: 'On-Time Delivery', desc: 'Never miss a posting window' }
    ],
    features: [
      { title: 'Strategic Planning', desc: 'Content aligned with marketing goals and seasons' },
      { title: 'Multi-Platform', desc: 'Optimized for Instagram, TikTok, LinkedIn, and more' },
      { title: 'Content Creation', desc: 'Graphics, videos, and copy ready to post' },
      { title: 'Trend Integration', desc: 'Stay relevant with trending topics and formats' },
      { title: 'Brand Consistency', desc: 'Every piece reinforces your brand identity' },
      { title: 'Performance Reporting', desc: 'Monthly insights on what\'s working' }
    ],
    process: [
      { step: '01', title: 'Strategy Session', desc: 'Align on goals, themes, and content pillars' },
      { step: '02', title: 'Calendar Planning', desc: 'Map out the month with strategic timing' },
      { step: '03', title: 'Content Creation', desc: 'Produce all graphics, videos, and copy' },
      { step: '04', title: 'Review & Approval', desc: 'You review and request any changes' },
      { step: '05', title: 'Scheduling', desc: 'Load content into your scheduling tool' },
      { step: '06', title: 'Reporting', desc: 'Monthly performance review and optimization' }
    ],
    useCases: [
      'Instagram Marketing',
      'TikTok Growth',
      'LinkedIn Thought Leadership',
      'Twitter/X Presence',
      'Facebook Engagement',
      'Pinterest Traffic'
    ],
    testimonial: {
      quote: 'We went from struggling to post twice a week to having a month of premium content ready to go. Complete game-changer.',
      author: 'Sarah Chen',
      role: 'CEO, TechVenture AI'
    },
    pricing: {
      starting: '$2,000',
      type: 'per month',
      includes: ['30+ content pieces', 'Strategy planning', 'Graphics & copy', 'Monthly reporting']
    }
  },

  'pinterest-seo': {
    id: 'pinterest-seo',
    category: 'content-production',
    title: 'Pinterest SEO Services',
    subtitle: 'Visual Search Domination',
    heroTagline: 'Turn Pinterest into your traffic machine',
    description: 'Strategic Pinterest optimization that drives massive organic traffic through visual search and discovery.',
    longDescription: 'Pinterest is a sleeping giant for organic traffic—a visual search engine with over 450 million monthly users actively looking for inspiration and products. Our Pinterest SEO Services transform your Pinterest presence from an afterthought into a powerful traffic driver. We optimize your profile, boards, and pins for maximum visibility, create fresh pin designs, and implement a strategy that compounds over time.',
    stats: [
      { value: '500%', label: 'Traffic Increase', desc: 'Average growth in Pinterest referrals' },
      { value: '10M+', label: 'Monthly Impressions', desc: 'Generated for clients' },
      { value: '25K', label: 'Avg Monthly Clicks', desc: 'To client websites' },
      { value: '12mo', label: 'Compound Growth', desc: 'Content works for years' }
    ],
    features: [
      { title: 'Profile Optimization', desc: 'SEO-optimized profile and board structure' },
      { title: 'Keyword Research', desc: 'Pinterest-specific keyword strategy' },
      { title: 'Pin Design', desc: 'Click-worthy graphics optimized for the platform' },
      { title: 'Fresh Pin Strategy', desc: 'Consistent new content to fuel the algorithm' },
      { title: 'Rich Pins Setup', desc: 'Enhanced pins with real-time data' },
      { title: 'Analytics & Reporting', desc: 'Track growth and optimize continuously' }
    ],
    process: [
      { step: '01', title: 'Audit', desc: 'Analyze current Pinterest presence and opportunities' },
      { step: '02', title: 'Keyword Strategy', desc: 'Research high-volume, relevant keywords' },
      { step: '03', title: 'Profile Optimization', desc: 'Restructure profile and boards for SEO' },
      { step: '04', title: 'Content Creation', desc: 'Design fresh pins with optimized descriptions' },
      { step: '05', title: 'Publishing Strategy', desc: 'Implement consistent pinning schedule' },
      { step: '06', title: 'Optimization', desc: 'Analyze data and refine strategy monthly' }
    ],
    useCases: [
      'E-commerce Traffic',
      'Blog Promotion',
      'Lead Generation',
      'Recipe & Food Sites',
      'Home & DIY Brands',
      'Fashion & Beauty'
    ],
    testimonial: {
      quote: 'Pinterest went from our smallest traffic source to our largest in 6 months. The ROI is incredible.',
      author: 'Emily Rodriguez',
      role: 'CMO, GreenTech Solutions'
    },
    pricing: {
      starting: '$1,500',
      type: 'per month',
      includes: ['Profile optimization', '50+ fresh pins', 'Keyword strategy', 'Monthly reporting']
    }
  },

  'seo-blog': {
    id: 'seo-blog',
    category: 'content-production',
    title: 'SEO Blog Services',
    subtitle: 'Content That Ranks and Converts',
    heroTagline: 'Dominate search results with strategic content',
    description: 'Data-driven SEO blog content that ranks on Google and drives qualified organic traffic to your business.',
    longDescription: 'Organic search traffic is the gift that keeps on giving—but only if you have the right content strategy. Our SEO Blog Services combine data-driven keyword research with expert content creation to publish articles that rank on page one and drive qualified traffic. We handle everything from topic ideation to writing, optimization, and performance tracking, so you get results without lifting a finger.',
    stats: [
      { value: '85%', label: 'First Page', desc: 'Of articles reach page 1 within 6mo' },
      { value: '300%', label: 'Traffic Growth', desc: 'Average organic traffic increase' },
      { value: '2,500', label: 'Avg Word Count', desc: 'Comprehensive, valuable content' },
      { value: '$0.03', label: 'Cost per Click', desc: 'Compared to $2-5 for PPC' }
    ],
    features: [
      { title: 'Keyword Research', desc: 'Find high-value, rankable opportunities' },
      { title: 'Content Strategy', desc: 'Topic clusters and pillar page planning' },
      { title: 'Expert Writing', desc: 'Engaging, well-researched articles' },
      { title: 'On-Page SEO', desc: 'Optimized titles, headers, and meta descriptions' },
      { title: 'Internal Linking', desc: 'Strategic link architecture for SEO power' },
      { title: 'Performance Tracking', desc: 'Monitor rankings and traffic growth' }
    ],
    process: [
      { step: '01', title: 'SEO Audit', desc: 'Analyze current rankings and opportunities' },
      { step: '02', title: 'Keyword Research', desc: 'Identify high-value target keywords' },
      { step: '03', title: 'Content Planning', desc: 'Create strategic content calendar' },
      { step: '04', title: 'Writing', desc: 'Produce high-quality, optimized articles' },
      { step: '05', title: 'Publishing', desc: 'Format and publish with proper SEO' },
      { step: '06', title: 'Monitoring', desc: 'Track rankings and iterate strategy' }
    ],
    useCases: [
      'B2B Lead Generation',
      'E-commerce SEO',
      'SaaS Content Marketing',
      'Local SEO',
      'Thought Leadership',
      'Product Education'
    ],
    testimonial: {
      quote: 'Our organic traffic 4x\'d in 8 months. These articles are now our #1 source of qualified leads.',
      author: 'Jennifer Liu',
      role: 'VP of Growth, Fintech Pro'
    },
    pricing: {
      starting: '$3,000',
      type: 'per month',
      includes: ['4 SEO articles', 'Keyword research', 'On-page optimization', 'Rank tracking']
    }
  },

  // GROWTH MARKETING SERVICES
  'klaviyo-flows': {
    id: 'klaviyo-flows',
    category: 'growth-marketing',
    title: 'Klaviyo Flows Services',
    subtitle: 'Email Automation That Prints Money',
    heroTagline: 'Turn your email list into a revenue engine',
    description: 'Expert Klaviyo flow setup and optimization that converts subscribers into customers on autopilot.',
    longDescription: 'Email marketing has the highest ROI of any marketing channel—but only when done right. Our Klaviyo Flows Services set up sophisticated email automation that nurtures leads, recovers abandoned carts, and maximizes customer lifetime value. We build flows that feel personal and timely, delivering the right message at the right moment to drive conversions while you focus on running your business.',
    stats: [
      { value: '42x', label: 'Average ROI', desc: 'Return on Klaviyo investment' },
      { value: '15%', label: 'Revenue Lift', desc: 'From automated flows alone' },
      { value: '25%', label: 'Cart Recovery', desc: 'Abandoned carts recovered' },
      { value: '3x', label: 'LTV Increase', desc: 'Customer lifetime value growth' }
    ],
    features: [
      { title: 'Welcome Series', desc: 'Convert new subscribers into first-time buyers' },
      { title: 'Abandoned Cart', desc: 'Recover lost sales with smart sequences' },
      { title: 'Post-Purchase', desc: 'Drive reviews, upsells, and repeat purchases' },
      { title: 'Win-Back Flows', desc: 'Re-engage lapsed customers automatically' },
      { title: 'Browse Abandonment', desc: 'Follow up with interested window shoppers' },
      { title: 'VIP Programs', desc: 'Reward your best customers for loyalty' }
    ],
    process: [
      { step: '01', title: 'Audit', desc: 'Review current email setup and opportunities' },
      { step: '02', title: 'Strategy', desc: 'Plan flow architecture and messaging' },
      { step: '03', title: 'Design', desc: 'Create on-brand email templates' },
      { step: '04', title: 'Build', desc: 'Set up flows with proper triggers and logic' },
      { step: '05', title: 'Test', desc: 'QA all flows and integrations' },
      { step: '06', title: 'Optimize', desc: 'A/B test and improve performance' }
    ],
    useCases: [
      'E-commerce Stores',
      'D2C Brands',
      'Subscription Businesses',
      'B2B Companies',
      'Course Creators',
      'Service Businesses'
    ],
    testimonial: {
      quote: 'Our Klaviyo flows now generate 30% of our revenue completely on autopilot. Best investment we\'ve made.',
      author: 'Marcus Williams',
      role: 'Founder, Luxe Lifestyle'
    },
    pricing: {
      starting: '$3,500',
      type: 'one-time setup',
      includes: ['5 core flows', 'Custom templates', 'Integration setup', '30-day optimization']
    }
  },

  'paid-ads-creative': {
    id: 'paid-ads-creative',
    category: 'growth-marketing',
    title: 'Paid Ads Creative System',
    subtitle: 'Scroll-Stopping Ads at Scale',
    heroTagline: 'Creative that converts, at any budget',
    description: 'High-performance ad creative designed to stop thumbs, capture attention, and drive measurable results.',
    longDescription: 'In paid advertising, creative is the biggest lever for performance. Our Paid Ads Creative System produces thumb-stopping ad creative that captures attention and drives conversions across Meta, TikTok, Google, and beyond. We combine data-driven insights with creative excellence to produce ads that perform—and a system for continuous testing and iteration that keeps improving results.',
    stats: [
      { value: '2.5x', label: 'ROAS Improvement', desc: 'Average return on ad spend lift' },
      { value: '40%', label: 'Lower CPA', desc: 'Reduction in cost per acquisition' },
      { value: '200+', label: 'Creatives Monthly', desc: 'For our managed clients' },
      { value: '85%', label: 'Beat Control', desc: 'New creatives outperform existing' }
    ],
    features: [
      { title: 'Static Ads', desc: 'Eye-catching images optimized for each platform' },
      { title: 'Video Ads', desc: 'Scroll-stopping video in various formats' },
      { title: 'UGC-Style', desc: 'Authentic creator-style content that converts' },
      { title: 'Testing Framework', desc: 'Systematic approach to creative testing' },
      { title: 'Platform Optimization', desc: 'Tailored for Meta, TikTok, Google, and more' },
      { title: 'Performance Analysis', desc: 'Data-driven iteration and improvement' }
    ],
    process: [
      { step: '01', title: 'Research', desc: 'Analyze competitors, audience, and top performers' },
      { step: '02', title: 'Strategy', desc: 'Develop creative angles and messaging' },
      { step: '03', title: 'Production', desc: 'Create diverse creative variations' },
      { step: '04', title: 'Launch', desc: 'Deploy in structured testing framework' },
      { step: '05', title: 'Analyze', desc: 'Review performance data and insights' },
      { step: '06', title: 'Iterate', desc: 'Double down on winners, test new concepts' }
    ],
    useCases: [
      'Meta Ads (FB/IG)',
      'TikTok Ads',
      'Google Display',
      'YouTube Ads',
      'Pinterest Ads',
      'LinkedIn Ads'
    ],
    testimonial: {
      quote: 'Our ROAS improved by 180% after switching to their creative system. The iterative testing approach is brilliant.',
      author: 'Alex Rivera',
      role: 'Founder, StartupXYZ'
    },
    pricing: {
      starting: '$4,000',
      type: 'per month',
      includes: ['20+ creatives', 'Video & static', 'Testing strategy', 'Performance reporting']
    }
  },

  'virtual-assistance': {
    id: 'virtual-assistance',
    category: 'growth-marketing',
    title: 'Virtual Assistance & Admin Support',
    subtitle: 'Your Back Office, Handled',
    heroTagline: 'Focus on growth, we\'ll handle the rest',
    description: 'Professional virtual assistance that handles your administrative tasks so you can focus on what moves the needle.',
    longDescription: 'As a business owner, your time is your most valuable asset—yet administrative tasks constantly pull you away from strategic work. Our Virtual Assistance & Administrative Support service provides dedicated, trained professionals who handle your day-to-day operations with excellence. From inbox management to scheduling, research to data entry, we free up your calendar so you can focus on growth.',
    stats: [
      { value: '20+', label: 'Hours Saved', desc: 'Per week for busy founders' },
      { value: '98%', label: 'Task Accuracy', desc: 'Reliable, detail-oriented work' },
      { value: '24hr', label: 'Response Time', desc: 'Maximum turnaround on requests' },
      { value: '4.9', label: 'Client Rating', desc: 'Average satisfaction score' }
    ],
    features: [
      { title: 'Email Management', desc: 'Inbox zero maintained with smart triage' },
      { title: 'Calendar Management', desc: 'Scheduling, reminders, and coordination' },
      { title: 'Research Tasks', desc: 'Market research, competitive analysis, data gathering' },
      { title: 'Data Entry', desc: 'CRM updates, spreadsheets, and documentation' },
      { title: 'Travel Planning', desc: 'Itineraries, bookings, and logistics' },
      { title: 'Project Coordination', desc: 'Follow-ups, task tracking, and team support' }
    ],
    process: [
      { step: '01', title: 'Onboarding', desc: 'Learn your systems, preferences, and workflows' },
      { step: '02', title: 'Setup', desc: 'Get access to necessary tools and accounts' },
      { step: '03', title: 'Task Delegation', desc: 'Start handling assigned responsibilities' },
      { step: '04', title: 'Communication', desc: 'Regular check-ins and updates' },
      { step: '05', title: 'Optimization', desc: 'Continuously improve processes' },
      { step: '06', title: 'Scaling', desc: 'Expand support as your needs grow' }
    ],
    useCases: [
      'Executive Support',
      'Operations Management',
      'Customer Service Backup',
      'Social Media Support',
      'Bookkeeping Assistance',
      'Event Coordination'
    ],
    testimonial: {
      quote: 'Having a VA freed up 25 hours a week for me. I finally have time to work ON my business instead of just IN it.',
      author: 'Sarah Chen',
      role: 'CEO, TechVenture AI'
    },
    pricing: {
      starting: '$1,500',
      type: 'per month',
      includes: ['Dedicated VA', '40 hours/month', 'Task management', 'Progress reporting']
    }
  }
};

// Navigation structure for dropdown menus
export const servicesNavigation = [
  {
    category: 'Brand Strategy',
    path: '/services#brand-strategy',
    items: [
      { name: 'Company Agent Builder', path: '/services/company-agent-builder' },
      { name: 'Partnership & Collaboration', path: '/services/partnership-collaboration' }
    ]
  },
  {
    category: 'AI Automations',
    path: '/services#ai-automations',
    items: [
      { name: 'AI Revenue Concierge', path: '/services/ai-revenue-concierge' }
    ]
  },
  {
    category: 'Brand Identity',
    path: '/services#brand-identity',
    items: [
      { name: 'Graphic Design & Brand Identity', path: '/services/graphic-design' }
    ]
  },
  {
    category: 'Digital Experience',
    path: '/services#digital-experience',
    items: [
      { name: 'Website & Web Development', path: '/services/web-development' },
      { name: 'Mobile & App Development', path: '/services/mobile-app-development' }
    ]
  },
  {
    category: 'Content Production',
    path: '/services#content-production',
    items: [
      { name: 'Monthly Content Calendar', path: '/services/monthly-content-calendar' },
      { name: 'Pinterest SEO Services', path: '/services/pinterest-seo' },
      { name: 'SEO Blog Services', path: '/services/seo-blog' }
    ]
  },
  {
    category: 'Growth Marketing',
    path: '/services#growth-marketing',
    items: [
      { name: 'Klaviyo Flows Services', path: '/services/klaviyo-flows' },
      { name: 'Paid Ads Creative System', path: '/services/paid-ads-creative' },
      { name: 'Virtual Assistance', path: '/services/virtual-assistance' }
    ]
  }
];
