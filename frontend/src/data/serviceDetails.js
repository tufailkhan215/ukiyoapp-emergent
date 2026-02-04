// Ukiyo Productions - Enhanced Service Details Data
// All 15 premium services with 3-tier pricing, FAQs, and expanded content

export const serviceCategories = {
  'brand-strategy': {
    name: 'Brand Strategy',
    tagline: 'Define your edge',
    description: 'Position your brand for category leadership with positioning, strategic narrative, and brand architecture.',
    services: ['company-agent-builder', 'partnership-collaboration', 'business-plan-creation']
  },
  'ai-automations': {
    name: 'AI Automations',
    tagline: 'Streamline operations',
    description: 'Intelligent AI solutions that automate tasks, enhance efficiency, and free up your time to focus on growth.',
    services: ['ai-revenue-concierge', 'ai-content-generator', 'ai-analytics-dashboard']
  },
  'brand-identity': {
    name: 'Brand Identity',
    tagline: 'Stand out visually',
    description: 'Distinctive, scalable design systems that connect strategy to visuals with clarity and impact.',
    services: ['graphic-design']
  },
  'digital-experience': {
    name: 'Digital Experience',
    tagline: 'Captivate audiences',
    description: 'Immersive digital experiences that embody your brand and captivate modern audiences.',
    services: ['web-development', 'mobile-app-development']
  },
  'content-production': {
    name: 'Content Production',
    tagline: 'Visual storytelling',
    description: 'High-quality content that tells your brand story and stands out in a crowded digital landscape.',
    services: ['monthly-content-calendar', 'pinterest-seo', 'seo-blog']
  },
  'growth-marketing': {
    name: 'Growth Marketing',
    tagline: 'Data-driven growth',
    description: 'Lead generation and marketing strategies that convert prospects into loyal customers.',
    services: ['klaviyo-flows', 'paid-ads-creative', 'virtual-assistance']
  }
};

export const serviceDetails = {
  // ============================================
  // BRAND STRATEGY SERVICES
  // ============================================
  
  'company-agent-builder': {
    id: 'company-agent-builder',
    category: 'brand-strategy',
    title: 'Company Agent Builder',
    subtitle: 'Your Brand\'s AI-Powered Strategic Partner',
    heroTagline: 'Build intelligent agents that embody your brand values and work 24/7',
    description: 'Create custom AI agents that understand your company inside and out. From customer service to sales, your brand voice stays consistent across every interaction.',
    longDescription: 'In an era where customer expectations are at an all-time high, having a consistent brand voice across every touchpoint is crucial. Our Company Agent Builder service creates bespoke AI agents trained on your brand guidelines, tone of voice, product knowledge, and company values. These agents become extensions of your team, handling everything from customer inquiries to lead qualification with the precision and personality your brand deserves.',
    
    // Key Results & Impact
    impactStatement: 'We leverage AI-driven automation and data optimizations to help brands work smarter and faster. Say goodbye to tedious tasks and hello to real-time insights that fuel your growth.',
    
    stats: [
      { value: '24/7', label: 'Availability', desc: 'Always-on brand representation' },
      { value: '90%', label: 'Query Resolution', desc: 'First-contact resolution rate' },
      { value: '40%', label: 'Cost Reduction', desc: 'In customer service operations' },
      { value: '1000+', label: 'Hours Saved', desc: 'Monthly staff hours freed up' }
    ],
    
    features: [
      { title: 'Brand Voice Training', desc: 'AI agents trained on your unique tone, values, and messaging guidelines for consistent communication' },
      { title: 'Multi-Channel Deployment', desc: 'Deploy across website, email, social media, Instagram DMs, and messaging platforms seamlessly' },
      { title: 'Knowledge Base Integration', desc: 'Connected to your products, services, FAQs, and company information for accurate responses' },
      { title: 'Continuous Learning', desc: 'Agents improve over time based on interactions, feedback, and new information' },
      { title: 'Human Handoff', desc: 'Seamless escalation to human agents when complex situations require personal touch' },
      { title: 'Analytics Dashboard', desc: 'Real-time insights into agent performance, customer satisfaction, and conversation trends' }
    ],
    
    // What's Included Section
    whatsIncluded: {
      title: 'Everything You Need to Launch Your AI Agent',
      items: [
        'Custom AI agent development and training',
        'Brand voice and tone calibration',
        'Knowledge base setup and integration',
        'Multi-channel deployment (Website + Social)',
        'Real-time analytics dashboard',
        'Conversation flow optimization',
        'Monthly performance reports',
        'Dedicated support team'
      ]
    },
    
    // How It Works / Process
    process: [
      { step: '01', title: 'Discovery Workshop', desc: 'Deep dive into your brand voice, values, customer journey, and business objectives' },
      { step: '02', title: 'Knowledge Mapping', desc: 'Document all products, services, FAQs, policies, and brand guidelines comprehensively' },
      { step: '03', title: 'Agent Development', desc: 'Build and train your custom AI agent with your unique brand DNA and personality' },
      { step: '04', title: 'Testing & Refinement', desc: 'Rigorous testing across scenarios, edge cases, and real customer interactions' },
      { step: '05', title: 'Deployment & Integration', desc: 'Launch across your chosen channels with full monitoring and support' },
      { step: '06', title: 'Continuous Optimization', desc: 'Ongoing improvement based on real interactions, feedback, and performance data' }
    ],
    
    // Use Cases
    useCases: [
      'Customer Support Automation',
      'Sales Lead Qualification',
      'Product Recommendations',
      'Appointment Scheduling',
      'FAQ & Knowledge Base',
      'Onboarding Assistance',
      'Order Status Updates',
      'Feedback Collection'
    ],
    
    // Results/Outcomes Section
    results: {
      title: 'Real Results for Real Businesses',
      items: [
        { metric: '$100K+', desc: 'Monthly sales scaled from $2k using AI-driven funnels' },
        { metric: '1000hrs', desc: 'Monthly staff hours freed for high-value activities' },
        { metric: '35%', desc: 'Increase in lead capture and customer experience' },
        { metric: '3x', desc: 'Customer lifetime value through strategic automation' }
      ]
    },
    
    // 3-Tier Pricing
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$2,500',
          period: 'one-time setup',
          description: 'Perfect for small businesses getting started with AI automation',
          features: [
            'Single AI agent',
            'Website deployment',
            'Basic knowledge base (up to 50 FAQs)',
            'Standard response templates',
            'Email support',
            '30-day optimization period'
          ],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$5,000',
          period: 'one-time setup',
          description: 'Ideal for growing businesses ready to scale their customer experience',
          features: [
            'Advanced AI agent with personality',
            'Website + Instagram DM deployment',
            'Comprehensive knowledge base (unlimited)',
            'Custom conversation flows',
            'CRM integration',
            'Analytics dashboard',
            'Priority support',
            '90-day optimization period'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$12,000',
          period: 'one-time setup',
          description: 'For established brands requiring complete AI ecosystem',
          features: [
            'Multiple AI agents',
            'All channels (Web, IG, FB, Email, SMS)',
            'Advanced integrations (Shopify, HubSpot, etc.)',
            'Custom training & fine-tuning',
            'Dedicated account manager',
            'White-glove onboarding',
            '24/7 priority support',
            'Quarterly strategy reviews',
            '6-month optimization period'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$500/mo',
        description: 'Ongoing optimization, updates, and support'
      }
    },
    
    // FAQs
    faqs: [
      {
        question: 'How long does it take to build and deploy a company agent?',
        answer: 'Typically 2-4 weeks depending on complexity. Starter packages can be live in as little as 10 business days, while Enterprise solutions with multiple integrations may take 4-6 weeks.'
      },
      {
        question: 'Can the AI agent handle complex customer inquiries?',
        answer: 'Yes! Our agents are trained on your specific business context and can handle most inquiries. For complex situations, we implement seamless human handoff protocols to ensure customers always get the help they need.'
      },
      {
        question: 'What platforms can the agent be deployed on?',
        answer: 'We support website chat widgets, Instagram DMs, Facebook Messenger, WhatsApp, email, and SMS. Enterprise clients can also integrate with custom platforms via API.'
      },
      {
        question: 'How do you train the AI on our brand voice?',
        answer: 'We conduct a comprehensive discovery workshop to understand your brand personality, review existing communications, and create custom training data that reflects your unique voice and values.'
      },
      {
        question: 'What happens if the AI gives incorrect information?',
        answer: 'We implement multiple safeguards including confidence thresholds, human escalation protocols, and continuous monitoring. Our system learns from corrections to improve accuracy over time.'
      },
      {
        question: 'Can we update the agent\'s knowledge base ourselves?',
        answer: 'Yes! We provide a user-friendly dashboard where you can add, edit, or remove information. Changes are reflected in real-time without requiring technical expertise.'
      }
    ],
    
    // Testimonial
    testimonial: {
      quote: 'The Company Agent Builder transformed how we interact with customers. Our brand voice is now perfectly consistent 24/7, and we\'ve seen a 40% reduction in support costs while improving customer satisfaction.',
      author: 'Sarah Chen',
      role: 'CEO',
      company: 'TechVenture AI',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    },
    
    // Related Services
    relatedServices: ['ai-revenue-concierge', 'klaviyo-flows', 'virtual-assistance'],
    
    // CTA
    cta: {
      headline: 'Ready to Build Your AI-Powered Brand Agent?',
      subheadline: 'Book a free consultation to discuss how we can automate your customer interactions while maintaining your unique brand voice.',
      buttonText: 'Book Free Consultation',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  'partnership-collaboration': {
    id: 'partnership-collaboration',
    category: 'brand-strategy',
    title: 'Partnership & Collaboration Engine',
    subtitle: 'Strategic Alliances That Amplify Growth',
    heroTagline: 'Build powerful partnerships that multiply your reach and revenue',
    description: 'Identify, nurture, and manage strategic partnerships that align with your brand values and accelerate growth through collaborative opportunities.',
    longDescription: 'In today\'s interconnected business landscape, the right partnerships can be transformative. Our Partnership & Collaboration Engine is a comprehensive service that helps you identify potential partners, evaluate strategic fit, negotiate terms, and manage ongoing relationships. We leverage data-driven insights and relationship intelligence to build a partnership portfolio that amplifies your brand reach and creates mutual value.',
    
    impactStatement: 'Our team has successfully partnered with industry leaders across the globe, delivering impactful activations and collaborations. Through our work, we have built strong relationships that enhance brand visibility and drive results.',
    
    stats: [
      { value: '150+', label: 'Partnerships Built', desc: 'Successful collaborations launched' },
      { value: '3.5x', label: 'Average ROI', desc: 'Return on partnership investment' },
      { value: '60%', label: 'Reach Expansion', desc: 'Average audience growth' },
      { value: '45', label: 'Days to Launch', desc: 'Average partnership activation time' }
    ],
    
    features: [
      { title: 'Partner Discovery', desc: 'AI-powered identification of ideal partnership opportunities aligned with your brand' },
      { title: 'Strategic Fit Analysis', desc: 'Deep evaluation of brand alignment, audience overlap, and value potential' },
      { title: 'Negotiation Support', desc: 'Expert guidance through partnership terms, contracts, and agreements' },
      { title: 'Collaboration Framework', desc: 'Structured approach to joint initiatives, campaigns, and content creation' },
      { title: 'Relationship Management', desc: 'Ongoing nurturing and optimization of partnership portfolio' },
      { title: 'Performance Tracking', desc: 'Clear metrics and reporting on partnership outcomes and ROI' }
    ],
    
    whatsIncluded: {
      title: 'Complete Partnership Management',
      items: [
        'Partnership opportunity research & identification',
        'Brand alignment analysis',
        'Outreach strategy & templates',
        'Negotiation support & contract review',
        'Campaign co-creation assistance',
        'Performance tracking & reporting',
        'Quarterly partnership reviews',
        'Relationship nurturing playbooks'
      ]
    },
    
    process: [
      { step: '01', title: 'Opportunity Mapping', desc: 'Define your ideal partner profile, objectives, and success criteria' },
      { step: '02', title: 'Partner Research', desc: 'AI-driven discovery of potential partners in your space and adjacent markets' },
      { step: '03', title: 'Outreach Strategy', desc: 'Craft compelling partnership proposals that highlight mutual value' },
      { step: '04', title: 'Negotiation', desc: 'Structure win-win partnership terms with clear expectations' },
      { step: '05', title: 'Launch Planning', desc: 'Develop joint go-to-market strategy and activation timeline' },
      { step: '06', title: 'Ongoing Management', desc: 'Nurture relationships and optimize for long-term success' }
    ],
    
    useCases: [
      'Co-Marketing Campaigns',
      'Product Integrations',
      'Affiliate Programs',
      'Influencer Partnerships',
      'White-Label Arrangements',
      'Joint Ventures',
      'Brand Collaborations',
      'Event Sponsorships'
    ],
    
    results: {
      title: 'Partnership Success Stories',
      items: [
        { metric: 'Apple', desc: 'Facilitated brand collaboration campaigns' },
        { metric: 'SXSW', desc: 'Event activation partnerships' },
        { metric: 'Coachella', desc: 'Festival brand experiences' },
        { metric: 'Adidas', desc: 'Product launch collaborations' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Discovery',
          price: '$1,500',
          period: 'per month',
          description: 'For brands starting their partnership journey',
          features: [
            'Partner opportunity research',
            'Up to 10 partner prospects/month',
            'Basic outreach templates',
            'Monthly strategy call',
            'Performance tracking spreadsheet'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$3,500',
          period: 'per month',
          description: 'For brands ready to scale their partnership program',
          features: [
            'Comprehensive partner discovery',
            'Up to 25 partner prospects/month',
            'Custom outreach campaigns',
            'Negotiation support',
            'Campaign co-creation assistance',
            'Bi-weekly strategy calls',
            'Analytics dashboard',
            'Dedicated partnership manager'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Scale',
          price: '$7,500',
          period: 'per month',
          description: 'For brands building a partnership ecosystem',
          features: [
            'Full-service partnership management',
            'Unlimited partner prospects',
            'Contract negotiation & review',
            'Joint campaign management',
            'Influencer coordination',
            'Event partnership support',
            'Weekly strategy sessions',
            'Executive reporting',
            'Priority support'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'What types of partnerships do you help facilitate?',
        answer: 'We help with co-marketing campaigns, affiliate programs, influencer partnerships, brand collaborations, event sponsorships, product integrations, white-label arrangements, and strategic joint ventures.'
      },
      {
        question: 'How do you find the right partners for our brand?',
        answer: 'We use a combination of AI-powered research, industry databases, and our network to identify partners that align with your brand values, target audience, and business objectives.'
      },
      {
        question: 'Do you handle partnership negotiations?',
        answer: 'Yes! Our Growth and Scale tiers include negotiation support. We help structure terms, review contracts, and ensure agreements are mutually beneficial.'
      },
      {
        question: 'How long does it take to secure a partnership?',
        answer: 'Timeline varies by partnership complexity. Simple collaborations can be secured in 2-4 weeks, while larger strategic partnerships may take 2-3 months to finalize.'
      },
      {
        question: 'Can you help with influencer partnerships specifically?',
        answer: 'Absolutely! Influencer partnerships are a key specialty. We handle discovery, vetting, outreach, negotiation, and campaign management.'
      },
      {
        question: 'What industries do you work with?',
        answer: 'We work across industries including tech, fashion, lifestyle, food & beverage, health & wellness, entertainment, and B2B services.'
      }
    ],
    
    testimonial: {
      quote: 'They identified partnership opportunities we never would have found on our own. The Coachella collaboration alone 10x\'d our brand awareness.',
      author: 'Marcus Williams',
      role: 'Founder',
      company: 'Luxe Lifestyle',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    
    relatedServices: ['company-agent-builder', 'paid-ads-creative', 'monthly-content-calendar'],
    
    cta: {
      headline: 'Ready to Build Strategic Partnerships?',
      subheadline: 'Let\'s discuss how we can help you identify and secure partnerships that amplify your brand reach.',
      buttonText: 'Book Free Consultation',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // AI AUTOMATIONS SERVICES
  // ============================================
  
  'ai-revenue-concierge': {
    id: 'ai-revenue-concierge',
    category: 'ai-automations',
    title: 'AI Revenue Concierge Chatbot',
    subtitle: 'Website + Instagram DM Automation',
    heroTagline: 'Turn conversations into conversions, 24/7',
    description: 'An intelligent AI chatbot that engages visitors on your website and Instagram DMs, qualifying leads and driving revenue while you sleep.',
    longDescription: 'The AI Revenue Concierge is your always-on sales assistant that lives on your website and Instagram. It doesn\'t just answer questions—it understands buying intent, qualifies leads, recommends products, handles objections, and guides prospects through to purchase. With natural language processing that feels genuinely human, your visitors get instant, helpful responses that move them closer to becoming customers.',
    
    impactStatement: 'We leverage AI-driven funnels and automated follow-up sequences that rapidly scale monthly sales. Our technology adapts to the market, keeping you ahead of the competition with tools to make informed decisions that drive results.',
    
    stats: [
      { value: '35%', label: 'Conversion Lift', desc: 'Increase in visitor-to-customer rate' },
      { value: '<3s', label: 'Response Time', desc: 'Average time to first response' },
      { value: '78%', label: 'Lead Capture', desc: 'Of engaged visitors provide contact info' },
      { value: '$2.4M', label: 'Revenue Driven', desc: 'For clients in past 12 months' }
    ],
    
    features: [
      { title: 'Dual-Platform Deployment', desc: 'Seamless presence on website chat and Instagram DMs with unified conversation history' },
      { title: 'Intent Recognition', desc: 'AI understands what visitors really want and guides them to the right solution' },
      { title: 'Product Recommendations', desc: 'Smart suggestions based on conversation context, browsing history, and preferences' },
      { title: 'Lead Qualification', desc: 'Automatically scores and routes high-value leads to your sales team' },
      { title: 'Cart Recovery', desc: 'Re-engage visitors who abandoned checkout with personalized follow-ups' },
      { title: 'Appointment Booking', desc: 'Integrated scheduling for calls, demos, and consultations' }
    ],
    
    whatsIncluded: {
      title: 'Complete Revenue Automation System',
      items: [
        'Custom AI chatbot development',
        'Website widget + Instagram integration',
        'Product catalog integration',
        'Lead scoring system',
        'Automated follow-up sequences',
        'Cart abandonment recovery',
        'Appointment scheduling integration',
        'Real-time analytics dashboard',
        'CRM synchronization',
        'Monthly optimization reports'
      ]
    },
    
    process: [
      { step: '01', title: 'Revenue Audit', desc: 'Analyze your current conversion funnel, identify leaks, and map opportunities' },
      { step: '02', title: 'Conversation Design', desc: 'Map out optimal conversation flows for different visitor intents and journeys' },
      { step: '03', title: 'AI Training', desc: 'Train the chatbot on your products, services, FAQs, and sales process' },
      { step: '04', title: 'Integration', desc: 'Connect to your website, Instagram, CRM, and e-commerce platform' },
      { step: '05', title: 'Launch & Test', desc: 'Go live with A/B testing and real-time optimization' },
      { step: '06', title: 'Scale & Optimize', desc: 'Continuous improvement for maximum ROI based on performance data' }
    ],
    
    useCases: [
      'E-commerce Sales',
      'Service Booking',
      'Lead Generation',
      'Customer Support',
      'Product Discovery',
      'Upselling & Cross-selling',
      'Appointment Setting',
      'Order Tracking'
    ],
    
    results: {
      title: 'AI-Powered Results',
      items: [
        { metric: '$2k→$100k', desc: 'Monthly sales scaled using AI funnels' },
        { metric: '35%', desc: 'Increase in lead capture rate' },
        { metric: '24/7', desc: 'Revenue generation while you sleep' },
        { metric: '3x', desc: 'Customer lifetime value increase' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Essential',
          price: '$1,500',
          period: 'per month',
          description: 'Perfect for small businesses and startups',
          features: [
            'AI chatbot for website OR Instagram',
            'Up to 1,000 conversations/month',
            'Basic lead capture',
            'Standard response templates',
            'Email notifications',
            'Monthly reporting'
          ],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$2,500',
          period: 'per month',
          description: 'Ideal for growing e-commerce and service businesses',
          features: [
            'AI chatbot for Website + Instagram',
            'Up to 5,000 conversations/month',
            'Advanced lead scoring',
            'Product recommendations',
            'Cart abandonment recovery',
            'CRM integration',
            'Appointment booking',
            'Weekly optimization',
            'Priority support'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$5,000',
          period: 'per month',
          description: 'For high-volume businesses requiring advanced features',
          features: [
            'All platforms (Web, IG, FB, SMS)',
            'Unlimited conversations',
            'Custom AI training',
            'Advanced analytics & reporting',
            'Multi-language support',
            'API access',
            'Dedicated success manager',
            'Custom integrations',
            '24/7 priority support'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'How is this different from a regular chatbot?',
        answer: 'Our AI Revenue Concierge uses advanced natural language processing to understand context, intent, and sentiment. It doesn\'t just answer questions—it actively guides visitors toward conversion with personalized recommendations and strategic follow-ups.'
      },
      {
        question: 'Will the chatbot sound robotic?',
        answer: 'No! We train the AI on your brand voice and customize responses to sound natural and on-brand. Most visitors can\'t tell they\'re talking to AI.'
      },
      {
        question: 'Can it integrate with my existing tools?',
        answer: 'Yes! We integrate with popular CRMs (HubSpot, Salesforce), e-commerce platforms (Shopify, WooCommerce), and scheduling tools (Calendly, TidyCal).'
      },
      {
        question: 'What happens when the AI can\'t answer a question?',
        answer: 'The system gracefully escalates to a human agent, collecting context so your team can pick up seamlessly. You can set escalation rules based on topic, sentiment, or customer value.'
      },
      {
        question: 'How quickly can we see results?',
        answer: 'Most clients see measurable improvements within the first 30 days. Full optimization typically takes 60-90 days as the AI learns from real interactions.'
      },
      {
        question: 'Do you offer Instagram DM automation specifically?',
        answer: 'Absolutely! Instagram DM automation is a core feature. We can automate responses to story replies, DM inquiries, and comment responses.'
      }
    ],
    
    testimonial: {
      quote: 'Our Instagram DMs went from a time-sink to our highest-converting channel. The AI handles 80% of inquiries perfectly and our sales have tripled.',
      author: 'Emily Rodriguez',
      role: 'CMO',
      company: 'GreenTech Solutions',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80'
    },
    
    relatedServices: ['company-agent-builder', 'klaviyo-flows', 'virtual-assistance'],
    
    cta: {
      headline: 'Ready to Turn Conversations into Revenue?',
      subheadline: 'Book a free demo to see how our AI Revenue Concierge can transform your website and Instagram into 24/7 sales machines.',
      buttonText: 'Book Free Demo',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // BRAND IDENTITY SERVICES
  // ============================================
  
  'graphic-design': {
    id: 'graphic-design',
    category: 'brand-identity',
    title: 'Graphic Design & Brand Identity',
    subtitle: 'Visual Systems That Command Attention',
    heroTagline: 'Design that tells your story at a glance',
    description: 'Comprehensive brand identity design that creates cohesive, memorable visual systems across all touchpoints.',
    longDescription: 'Your brand identity is more than a logo—it\'s the complete visual language that communicates who you are before you say a word. Our Graphic Design & Brand Identity service creates comprehensive visual systems that work seamlessly across digital and print, ensuring every touchpoint reinforces your brand story. From strategic logo design to complete brand guidelines, we build identities that are distinctive, scalable, and built to last.',
    
    impactStatement: 'We create impactful content that drives real results. Our team blends storytelling with strategy to capture attention and drive growth. We focus on design that converts, not vanity metrics.',
    
    stats: [
      { value: '500+', label: 'Brands Created', desc: 'Complete identity systems delivered' },
      { value: '94%', label: 'Client Retention', desc: 'Return for additional design work' },
      { value: '30%', label: 'Engagement Lift', desc: 'Average brand engagement increase' },
      { value: '15', label: 'Design Awards', desc: 'Industry recognition for our work' }
    ],
    
    features: [
      { title: 'Logo Design System', desc: 'Primary, secondary, and responsive logo variations for all applications' },
      { title: 'Color Architecture', desc: 'Strategic palette with primary, secondary, and accent colors with usage guidelines' },
      { title: 'Typography System', desc: 'Curated fonts with hierarchy, pairing rules, and web/print specifications' },
      { title: 'Visual Elements', desc: 'Patterns, icons, illustrations, and photography style guidelines' },
      { title: 'Brand Guidelines', desc: 'Comprehensive documentation ensuring consistent brand application' },
      { title: 'Asset Library', desc: 'Complete set of production-ready files in all formats' }
    ],
    
    whatsIncluded: {
      title: 'Complete Brand Identity Package',
      items: [
        'Discovery & strategy workshop',
        'Competitive analysis & positioning',
        'Logo design (3 concepts, unlimited revisions)',
        'Color palette development',
        'Typography system',
        'Visual element library',
        'Brand guidelines document',
        'Social media templates',
        'Business card & letterhead design',
        'All source files & assets'
      ]
    },
    
    process: [
      { step: '01', title: 'Brand Discovery', desc: 'Deep dive into your vision, values, audience, and competitive landscape' },
      { step: '02', title: 'Competitive Analysis', desc: 'Research the visual landscape in your space to find differentiation opportunities' },
      { step: '03', title: 'Concept Development', desc: 'Explore multiple creative directions with mood boards and initial concepts' },
      { step: '04', title: 'Design Refinement', desc: 'Iterate on the chosen direction to achieve perfection in every detail' },
      { step: '05', title: 'System Extension', desc: 'Build out the complete visual system across all touchpoints' },
      { step: '06', title: 'Guidelines & Handoff', desc: 'Document everything and deliver production-ready assets' }
    ],
    
    useCases: [
      'New Brand Launch',
      'Brand Refresh',
      'Merger Rebrand',
      'Product Line Branding',
      'Event Branding',
      'Personal Branding',
      'Startup Identity',
      'Corporate Rebrand'
    ],
    
    results: {
      title: 'Brand Transformation Results',
      items: [
        { metric: '30%', desc: 'Rise in brand engagement' },
        { metric: '50+', desc: 'Custom brand systems delivered' },
        { metric: '3x', desc: 'Improved brand recognition' },
        { metric: '100%', desc: 'Client satisfaction rate' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Essentials',
          price: '$3,500',
          period: 'one-time',
          description: 'Perfect for startups and small businesses',
          features: [
            'Logo design (2 concepts)',
            'Color palette (5 colors)',
            'Typography selection',
            'Basic brand guidelines (PDF)',
            'Social media profile graphics',
            'Business card design',
            '2 rounds of revisions'
          ],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$8,000',
          period: 'one-time',
          description: 'Complete identity for growing brands',
          features: [
            'Logo design system (3 concepts)',
            'Comprehensive color architecture',
            'Custom typography system',
            'Icon set (20 custom icons)',
            'Pattern & texture library',
            'Full brand guidelines (50+ pages)',
            'Social media kit (all platforms)',
            'Stationery suite',
            'Presentation template',
            'Unlimited revisions'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$18,000',
          period: 'one-time',
          description: 'Full-scale identity transformation',
          features: [
            'Everything in Professional',
            'Brand strategy & positioning',
            'Competitive audit report',
            'Brand voice & messaging guide',
            'Motion graphics guidelines',
            'Environmental design concepts',
            'Packaging design templates',
            'Brand launch strategy',
            'Team training session',
            '6 months of design support'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$1,500/mo',
        description: 'Ongoing design support and asset creation'
      }
    },
    
    faqs: [
      {
        question: 'How long does a complete brand identity project take?',
        answer: 'Essentials packages take 2-3 weeks, Professional packages 4-6 weeks, and Enterprise projects 8-12 weeks depending on complexity and feedback cycles.'
      },
      {
        question: 'What if I don\'t like the initial concepts?',
        answer: 'We offer multiple concepts and revision rounds. If the initial direction doesn\'t resonate, we\'ll explore new approaches until we find the perfect fit for your brand.'
      },
      {
        question: 'Do I own the final designs?',
        answer: 'Yes! Upon final payment, you receive full ownership of all designs, source files, and assets. We retain the right to showcase the work in our portfolio.'
      },
      {
        question: 'Can you work with our existing brand elements?',
        answer: 'Absolutely! We can refresh and build upon existing elements or start completely fresh—whatever serves your brand best.'
      },
      {
        question: 'What file formats do you deliver?',
        answer: 'We provide all standard formats including AI, EPS, PDF, PNG, JPG, and SVG. We also include web-optimized versions and favicon files.'
      },
      {
        question: 'Do you offer ongoing design support?',
        answer: 'Yes! We offer monthly retainer packages for ongoing design needs including social graphics, marketing materials, and asset creation.'
      }
    ],
    
    testimonial: {
      quote: 'The brand identity they created elevated our entire business. We\'re now seen as the premium option in our market and our customer engagement has increased 30%.',
      author: 'David Park',
      role: 'Director of Marketing',
      company: 'Urban Eats',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
    },
    
    relatedServices: ['web-development', 'monthly-content-calendar', 'paid-ads-creative'],
    
    cta: {
      headline: 'Ready to Transform Your Brand?',
      subheadline: 'Let\'s create a visual identity that captures your essence and commands attention in your market.',
      buttonText: 'Start Your Brand Project',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // DIGITAL EXPERIENCE SERVICES
  // ============================================
  
  'web-development': {
    id: 'web-development',
    category: 'digital-experience',
    title: 'Website & Web Development',
    subtitle: 'Digital Experiences That Convert',
    heroTagline: 'Websites that work as hard as you do',
    description: 'Custom website design and development that combines stunning visuals with performance-driven architecture.',
    longDescription: 'Your website is your most important digital asset—it\'s where first impressions are made and business happens. Our Website & Web Development service creates custom digital experiences that look stunning, load fast, and convert visitors into customers. We combine award-winning design with modern development practices to build websites that are as beautiful as they are functional.',
    
    impactStatement: 'We build effective online ecosystems that boost credibility and drive growth. Our websites integrate with AI-driven analytics and CRM platforms—leading to increased lead capture and a seamless customer experience.',
    
    stats: [
      { value: '200+', label: 'Sites Launched', desc: 'Custom websites delivered' },
      { value: '<2s', label: 'Load Time', desc: 'Average page speed' },
      { value: '35%', label: 'Lead Increase', desc: 'Average improvement in lead capture' },
      { value: '99.9%', label: 'Uptime', desc: 'Reliability across all projects' }
    ],
    
    features: [
      { title: 'Custom Design', desc: 'Unique designs that reflect your brand perfectly—no templates' },
      { title: 'Responsive Development', desc: 'Flawless experience across all devices and screen sizes' },
      { title: 'Performance Optimization', desc: 'Lightning-fast load times and smooth interactions' },
      { title: 'SEO Foundation', desc: 'Built for search engine visibility from day one' },
      { title: 'CMS Integration', desc: 'Easy content management with Shopify, WordPress, or custom solutions' },
      { title: 'Analytics Setup', desc: 'Track what matters with proper instrumentation and dashboards' }
    ],
    
    whatsIncluded: {
      title: 'Complete Website Solution',
      items: [
        'Custom UI/UX design',
        'Mobile-responsive development',
        'Content management system',
        'SEO optimization',
        'Speed optimization',
        'Contact forms & lead capture',
        'Analytics integration',
        'SSL security certificate',
        'Hosting setup assistance',
        '30-day post-launch support'
      ]
    },
    
    process: [
      { step: '01', title: 'Strategy & Planning', desc: 'Define goals, audience, sitemap, and success metrics' },
      { step: '02', title: 'Wireframing', desc: 'Plan the structure, user flows, and experience architecture' },
      { step: '03', title: 'Design', desc: 'Create the visual design, interactions, and brand application' },
      { step: '04', title: 'Development', desc: 'Build with clean, scalable code and modern frameworks' },
      { step: '05', title: 'Testing & QA', desc: 'Rigorous testing across devices, browsers, and scenarios' },
      { step: '06', title: 'Launch & Support', desc: 'Deploy with monitoring and provide ongoing maintenance' }
    ],
    
    useCases: [
      'Corporate Websites',
      'E-commerce Stores',
      'Landing Pages',
      'Web Applications',
      'Portfolio Sites',
      'Marketing Microsites',
      'Membership Platforms',
      'Booking Systems'
    ],
    
    results: {
      title: 'Website Success Metrics',
      items: [
        { metric: '50+', desc: 'Custom websites with AI-driven analytics' },
        { metric: '35%', desc: 'Increase in lead capture' },
        { metric: '<2s', desc: 'Average page load time' },
        { metric: '100%', desc: 'Mobile-responsive designs' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$5,000',
          period: 'one-time',
          description: 'Perfect for small businesses and portfolios',
          features: [
            'Up to 5 pages',
            'Mobile-responsive design',
            'Basic CMS (WordPress/Shopify)',
            'Contact form',
            'Basic SEO setup',
            'Google Analytics',
            '2 rounds of revisions',
            '30-day support'
          ],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$15,000',
          period: 'one-time',
          description: 'Ideal for growing businesses',
          features: [
            'Up to 15 pages',
            'Custom UI/UX design',
            'Advanced CMS customization',
            'Blog functionality',
            'Lead capture forms',
            'Advanced SEO optimization',
            'CRM integration',
            'Performance optimization',
            'Unlimited revisions',
            '90-day support'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$35,000+',
          period: 'one-time',
          description: 'For complex web applications',
          features: [
            'Unlimited pages',
            'Custom web application',
            'E-commerce functionality',
            'Custom integrations',
            'User authentication',
            'Database development',
            'API development',
            'Advanced analytics dashboard',
            'Dedicated project manager',
            '6-month support',
            'Staff training'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$500/mo',
        description: 'Hosting, maintenance, and updates'
      }
    },
    
    faqs: [
      {
        question: 'How long does it take to build a website?',
        answer: 'Starter sites take 3-4 weeks, Professional sites 6-8 weeks, and Enterprise projects 12-16 weeks. Timeline depends on content readiness and feedback cycles.'
      },
      {
        question: 'Do you work with Shopify?',
        answer: 'Yes! We\'re Shopify experts. We can build custom Shopify themes, migrate existing stores, and integrate advanced e-commerce functionality.'
      },
      {
        question: 'Will I be able to update the website myself?',
        answer: 'Absolutely! We build on user-friendly CMS platforms and provide training so you can easily update content, add pages, and manage your site.'
      },
      {
        question: 'Do you provide hosting?',
        answer: 'We can set up and manage hosting for you, or work with your existing hosting provider. We recommend high-performance options like Vercel, Shopify, or managed WordPress.'
      },
      {
        question: 'Is SEO included?',
        answer: 'Yes! Every website includes foundational SEO including meta tags, schema markup, sitemap, and speed optimization. Advanced SEO services are available as an add-on.'
      },
      {
        question: 'What about ongoing maintenance?',
        answer: 'We offer monthly maintenance packages that include security updates, backups, performance monitoring, and content updates.'
      }
    ],
    
    testimonial: {
      quote: 'Our new website generated more leads in the first month than our old site did in a year. The design perfectly captures our brand and the performance is incredible.',
      author: 'Jennifer Liu',
      role: 'VP of Growth',
      company: 'Fintech Pro',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80'
    },
    
    relatedServices: ['mobile-app-development', 'graphic-design', 'seo-blog'],
    
    cta: {
      headline: 'Ready for a Website That Converts?',
      subheadline: 'Let\'s build a digital experience that captures your brand and drives real business results.',
      buttonText: 'Start Your Website Project',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  'mobile-app-development': {
    id: 'mobile-app-development',
    category: 'digital-experience',
    title: 'Mobile & App Development',
    subtitle: 'Apps That Users Love',
    heroTagline: 'Pocket-sized experiences, enterprise-grade quality',
    description: 'Native and cross-platform mobile app development that delivers seamless user experiences and business results.',
    longDescription: 'Mobile is where your customers are. Our Mobile & App Development service creates native and cross-platform applications that users love to use. From concept to App Store, we handle every aspect of mobile development with a focus on user experience, performance, and business outcomes.',
    
    impactStatement: 'We create digital product innovations that delight users and unlock business potential. Our responsive app development combines rapid prototyping with comprehensive technology development for continuous optimization.',
    
    stats: [
      { value: '50+', label: 'Apps Launched', desc: 'iOS and Android apps delivered' },
      { value: '4.8', label: 'Average Rating', desc: 'Across App Store & Play Store' },
      { value: '2M+', label: 'Downloads', desc: 'Total downloads across all apps' },
      { value: '65%', label: 'DAU Rate', desc: 'Average daily active user rate' }
    ],
    
    features: [
      { title: 'Native Development', desc: 'iOS (Swift) and Android (Kotlin) for optimal performance' },
      { title: 'Cross-Platform', desc: 'React Native and Flutter for cost-efficient development' },
      { title: 'UI/UX Design', desc: 'Intuitive interfaces that delight users and drive engagement' },
      { title: 'Backend Integration', desc: 'Robust APIs and cloud infrastructure for scalability' },
      { title: 'Push Notifications', desc: 'Engage users with timely, relevant messages' },
      { title: 'Analytics & Tracking', desc: 'Understand user behavior and optimize continuously' }
    ],
    
    whatsIncluded: {
      title: 'Complete Mobile Solution',
      items: [
        'Product strategy & roadmap',
        'UI/UX design & prototyping',
        'Native or cross-platform development',
        'Backend API development',
        'User authentication system',
        'Push notification setup',
        'Analytics integration',
        'App Store optimization',
        'Submission & approval support',
        'Post-launch bug fixes'
      ]
    },
    
    process: [
      { step: '01', title: 'Discovery', desc: 'Define app goals, user needs, and technical requirements' },
      { step: '02', title: 'Prototyping', desc: 'Create interactive prototypes for validation and feedback' },
      { step: '03', title: 'Design', desc: 'Craft beautiful, intuitive interfaces following platform guidelines' },
      { step: '04', title: 'Development', desc: 'Build with modern frameworks and best practices' },
      { step: '05', title: 'Testing', desc: 'Comprehensive QA, beta testing, and performance optimization' },
      { step: '06', title: 'Launch', desc: 'App Store submission, launch strategy, and marketing support' }
    ],
    
    useCases: [
      'Consumer Apps',
      'Enterprise Solutions',
      'E-commerce Mobile',
      'Social Platforms',
      'Fitness & Health',
      'On-Demand Services',
      'Booking Apps',
      'Loyalty Programs'
    ],
    
    results: {
      title: 'App Development Results',
      items: [
        { metric: '4.8★', desc: 'Average app store rating' },
        { metric: '2M+', desc: 'Total app downloads' },
        { metric: '65%', desc: 'Daily active user rate' },
        { metric: '50+', desc: 'Apps launched successfully' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'MVP',
          price: '$15,000',
          period: 'one-time',
          description: 'Launch your minimum viable product',
          features: [
            'Single platform (iOS or Android)',
            'Up to 10 screens',
            'Basic UI/UX design',
            'User authentication',
            'Basic backend integration',
            'Push notifications',
            'Analytics setup',
            'App Store submission'
          ],
          highlighted: false
        },
        {
          name: 'Professional',
          price: '$35,000',
          period: 'one-time',
          description: 'Full-featured app for both platforms',
          features: [
            'iOS + Android (cross-platform)',
            'Up to 25 screens',
            'Custom UI/UX design',
            'Advanced user features',
            'Custom backend & API',
            'Third-party integrations',
            'Admin dashboard',
            'Beta testing program',
            '90-day support'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$75,000+',
          period: 'one-time',
          description: 'Complex apps with advanced features',
          features: [
            'Native iOS + Android',
            'Unlimited screens',
            'Premium UI/UX design',
            'Complex business logic',
            'Scalable cloud infrastructure',
            'Payment processing',
            'Real-time features',
            'Machine learning integration',
            'Dedicated team',
            '12-month support'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$2,000/mo',
        description: 'Ongoing development, updates, and support'
      }
    },
    
    faqs: [
      {
        question: 'Should I build native or cross-platform?',
        answer: 'It depends on your needs. Cross-platform (React Native/Flutter) is cost-effective for most apps. Native development is best for performance-intensive apps or when you need deep platform integration.'
      },
      {
        question: 'How long does app development take?',
        answer: 'MVP apps take 2-3 months, Professional apps 4-6 months, and Enterprise apps 6-12 months depending on complexity and features.'
      },
      {
        question: 'Do you handle App Store submission?',
        answer: 'Yes! We handle the entire submission process including screenshots, descriptions, and responding to any Apple or Google feedback.'
      },
      {
        question: 'Can you integrate with our existing systems?',
        answer: 'Absolutely. We can integrate with any existing backend, CRM, payment processor, or third-party service via API.'
      },
      {
        question: 'What about app updates and maintenance?',
        answer: 'We offer ongoing support packages for updates, bug fixes, new features, and adapting to OS updates.'
      },
      {
        question: 'Do you provide app marketing support?',
        answer: 'We offer App Store Optimization (ASO) and can coordinate with our marketing team for launch campaigns.'
      }
    ],
    
    testimonial: {
      quote: 'They turned our idea into an app that our users can\'t put down. The engagement metrics exceeded all expectations—65% daily active users!',
      author: 'Alex Rivera',
      role: 'Founder',
      company: 'FitLife App',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    },
    
    relatedServices: ['web-development', 'ai-revenue-concierge', 'graphic-design'],
    
    cta: {
      headline: 'Ready to Build Your App?',
      subheadline: 'Let\'s create a mobile experience that users will love and that drives real business results.',
      buttonText: 'Start Your App Project',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // CONTENT PRODUCTION SERVICES
  // ============================================
  
  'monthly-content-calendar': {
    id: 'monthly-content-calendar',
    category: 'content-production',
    title: 'Monthly Content Calendar',
    subtitle: 'Strategic Content, Consistently Delivered',
    heroTagline: 'Never wonder what to post again',
    description: 'Done-for-you monthly content planning and creation that keeps your brand visible and engaging across all platforms.',
    longDescription: 'Consistent, high-quality content is the lifeblood of modern marketing—but it\'s also incredibly time-consuming. Our Monthly Content Calendar service takes the burden off your shoulders with strategic planning and professional content creation delivered every month. We research trending topics, align with your marketing goals, and create a mix of content that engages, educates, and converts your audience.',
    
    impactStatement: 'We deploy AI-enhanced content strategies, pumping out blogs, videos, and social assets at scale—fueling exponential growth in both leads and audience engagement.',
    
    stats: [
      { value: '30+', label: 'Posts per Month', desc: 'Across all your platforms' },
      { value: '156%', label: 'Engagement Lift', desc: 'Average increase in engagement' },
      { value: '4x', label: 'Time Saved', desc: 'Hours reclaimed for your team' },
      { value: '100%', label: 'On-Time Delivery', desc: 'Never miss a posting window' }
    ],
    
    features: [
      { title: 'Strategic Planning', desc: 'Content aligned with marketing goals, seasons, and trends' },
      { title: 'Multi-Platform', desc: 'Optimized for Instagram, TikTok, LinkedIn, Twitter, and more' },
      { title: 'Content Creation', desc: 'Graphics, videos, captions, and hashtags ready to post' },
      { title: 'Trend Integration', desc: 'Stay relevant with trending topics, sounds, and formats' },
      { title: 'Brand Consistency', desc: 'Every piece reinforces your visual identity and voice' },
      { title: 'Performance Reporting', desc: 'Monthly insights on what\'s working and optimization recommendations' }
    ],
    
    whatsIncluded: {
      title: 'Complete Content Management',
      items: [
        'Monthly strategy session',
        'Content calendar planning',
        'Graphic design (posts, stories, reels covers)',
        'Caption writing with hashtags',
        'Video editing (reels, TikToks)',
        'Content scheduling',
        'Trend monitoring & integration',
        'Engagement prompts',
        'Monthly performance report',
        'Revision rounds included'
      ]
    },
    
    process: [
      { step: '01', title: 'Strategy Session', desc: 'Align on goals, themes, content pillars, and brand voice' },
      { step: '02', title: 'Calendar Planning', desc: 'Map out the month with strategic timing and platform mix' },
      { step: '03', title: 'Content Creation', desc: 'Produce all graphics, videos, captions, and hashtags' },
      { step: '04', title: 'Review & Approval', desc: 'You review everything and request any changes needed' },
      { step: '05', title: 'Scheduling', desc: 'Load content into your scheduling tool or post directly' },
      { step: '06', title: 'Reporting', desc: 'Monthly performance review with optimization insights' }
    ],
    
    useCases: [
      'Instagram Marketing',
      'TikTok Growth',
      'LinkedIn Thought Leadership',
      'Twitter/X Presence',
      'Facebook Engagement',
      'Pinterest Traffic',
      'YouTube Shorts',
      'Multi-Platform Strategy'
    ],
    
    results: {
      title: 'Content Marketing Results',
      items: [
        { metric: '156%', desc: 'Average engagement increase' },
        { metric: '30+', desc: 'Pieces of content monthly' },
        { metric: '4x', desc: 'Time saved vs. DIY' },
        { metric: '100%', desc: 'On-time delivery rate' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$1,200',
          period: 'per month',
          description: 'Perfect for small businesses',
          features: [
            '12 posts per month',
            'Single platform focus',
            'Static graphics only',
            'Caption writing',
            'Hashtag research',
            'Basic scheduling',
            'Monthly report'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$2,500',
          period: 'per month',
          description: 'Ideal for growing brands',
          features: [
            '24 posts per month',
            '2 platforms',
            'Static + Story graphics',
            '4 video reels',
            'Caption + hashtags',
            'Trend integration',
            'Content scheduling',
            'Bi-weekly strategy calls',
            'Detailed monthly report'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Scale',
          price: '$5,000',
          period: 'per month',
          description: 'Full content management',
          features: [
            '40+ posts per month',
            'All platforms',
            'Full graphic suite',
            '8+ video reels',
            'Blog content (2 posts)',
            'Community management',
            'Influencer coordination',
            'Weekly strategy calls',
            'Advanced analytics',
            'Priority support'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'How far in advance do you plan content?',
        answer: 'We plan one month at a time, delivering your complete content calendar and assets by the 25th of the prior month. This allows time for review and revisions.'
      },
      {
        question: 'Can you match our existing brand style?',
        answer: 'Absolutely! We start with your brand guidelines and create content that seamlessly matches your visual identity and voice.'
      },
      {
        question: 'Do you post the content or just create it?',
        answer: 'Both options are available. We can deliver content for your team to post, or manage posting entirely through scheduling tools.'
      },
      {
        question: 'What if I need last-minute content?',
        answer: 'We include a flexible content slot each month for timely topics. Additional rush content can be added for an extra fee.'
      },
      {
        question: 'Do you create video content?',
        answer: 'Yes! Growth and Scale packages include video reels. We handle editing, captions, trending sounds, and formatting for each platform.'
      },
      {
        question: 'Can you handle engagement and comments?',
        answer: 'Community management is included in our Scale package. We monitor comments, respond on your behalf, and flag important conversations.'
      }
    ],
    
    testimonial: {
      quote: 'We went from struggling to post twice a week to having a month of premium content ready to go. Our engagement tripled and we finally have consistent brand presence.',
      author: 'Sarah Chen',
      role: 'CEO',
      company: 'Bloom Wellness',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    },
    
    relatedServices: ['pinterest-seo', 'seo-blog', 'paid-ads-creative'],
    
    cta: {
      headline: 'Ready for Consistent, Quality Content?',
      subheadline: 'Let us handle your content creation so you can focus on running your business.',
      buttonText: 'Get Your Content Calendar',
      buttonLink: 'https://tidycal.com/salesautomateiq'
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
    
    impactStatement: 'We handle your brand\'s entire online presence—crafting killer strategies and engaging content—so you don\'t have to. Pinterest drives long-term, compounding traffic unlike any other platform.',
    
    stats: [
      { value: '500%', label: 'Traffic Increase', desc: 'Average growth in Pinterest referrals' },
      { value: '10M+', label: 'Monthly Impressions', desc: 'Generated for clients' },
      { value: '25K', label: 'Avg Monthly Clicks', desc: 'To client websites' },
      { value: '12mo', label: 'Compound Growth', desc: 'Content works for years' }
    ],
    
    features: [
      { title: 'Profile Optimization', desc: 'SEO-optimized profile, boards, and sections for maximum discoverability' },
      { title: 'Keyword Research', desc: 'Pinterest-specific keyword strategy using platform search data' },
      { title: 'Pin Design', desc: 'Click-worthy graphics optimized for Pinterest\'s visual algorithm' },
      { title: 'Fresh Pin Strategy', desc: 'Consistent new content to fuel the algorithm and grow reach' },
      { title: 'Rich Pins Setup', desc: 'Enhanced pins with real-time data from your website' },
      { title: 'Analytics & Reporting', desc: 'Track growth, clicks, and optimize continuously' }
    ],
    
    whatsIncluded: {
      title: 'Complete Pinterest Management',
      items: [
        'Pinterest audit & strategy',
        'Profile & board optimization',
        'Keyword research & mapping',
        'Pin design (30-100 pins/month)',
        'Pin description writing',
        'Strategic scheduling',
        'Rich pins setup',
        'Competitor analysis',
        'Monthly analytics report',
        'Ongoing optimization'
      ]
    },
    
    process: [
      { step: '01', title: 'Pinterest Audit', desc: 'Analyze current presence, competitors, and opportunities' },
      { step: '02', title: 'Keyword Strategy', desc: 'Research high-volume, relevant Pinterest keywords' },
      { step: '03', title: 'Profile Optimization', desc: 'Restructure profile, boards, and sections for SEO' },
      { step: '04', title: 'Content Creation', desc: 'Design fresh pins with optimized titles and descriptions' },
      { step: '05', title: 'Publishing Strategy', desc: 'Implement consistent pinning schedule for algorithm favor' },
      { step: '06', title: 'Optimization', desc: 'Analyze data and refine strategy monthly' }
    ],
    
    useCases: [
      'E-commerce Traffic',
      'Blog Promotion',
      'Lead Generation',
      'Recipe & Food Sites',
      'Home & DIY Brands',
      'Fashion & Beauty',
      'Travel & Lifestyle',
      'B2B Services'
    ],
    
    results: {
      title: 'Pinterest Marketing Results',
      items: [
        { metric: '500%', desc: 'Average traffic increase' },
        { metric: '10M+', desc: 'Monthly impressions generated' },
        { metric: '25K', desc: 'Average monthly clicks' },
        { metric: '12+ mo', desc: 'Content longevity' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Foundation',
          price: '$800',
          period: 'per month',
          description: 'Get started with Pinterest SEO',
          features: [
            'Profile optimization',
            'Board restructuring',
            '30 fresh pins/month',
            'Basic keyword optimization',
            'Monthly reporting',
            'Email support'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$1,500',
          period: 'per month',
          description: 'Scale your Pinterest traffic',
          features: [
            'Everything in Foundation',
            '60 fresh pins/month',
            'Advanced keyword strategy',
            'Idea pins (video)',
            'Rich pins setup',
            'Competitor monitoring',
            'Bi-weekly optimization',
            'Priority support'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Dominate',
          price: '$3,000',
          period: 'per month',
          description: 'Full Pinterest domination',
          features: [
            'Everything in Growth',
            '100+ fresh pins/month',
            'Multiple pin designs per URL',
            'Pinterest ads management',
            'Influencer outreach',
            'Weekly strategy calls',
            'Advanced analytics',
            'Dedicated manager'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'How long before I see results?',
        answer: 'Pinterest is a long-term strategy. Most clients see noticeable traffic increases within 3-4 months, with significant growth at 6+ months. The beauty is that pins continue driving traffic for years.'
      },
      {
        question: 'Do I need a business account?',
        answer: 'Yes, a Pinterest Business account is required. We\'ll help you set one up or convert your personal account if needed.'
      },
      {
        question: 'What makes Pinterest different from other social platforms?',
        answer: 'Pinterest is a search engine, not just social media. Content has a much longer lifespan—pins can drive traffic for 2+ years compared to hours on Instagram or Twitter.'
      },
      {
        question: 'Do you create the pin images?',
        answer: 'Yes! Our design team creates scroll-stopping pin graphics optimized for Pinterest\'s visual algorithm and user behavior.'
      },
      {
        question: 'Can Pinterest work for B2B businesses?',
        answer: 'Absolutely! B2B brands in design, marketing, coaching, SaaS, and professional services see great results on Pinterest.'
      },
      {
        question: 'Do you manage Pinterest ads?',
        answer: 'Yes, our Dominate tier includes Pinterest advertising management for accelerated growth.'
      }
    ],
    
    testimonial: {
      quote: 'Pinterest went from our smallest traffic source to our largest in 6 months. The ROI is incredible—organic traffic that keeps growing month after month.',
      author: 'Emily Rodriguez',
      role: 'CMO',
      company: 'Home & Garden Co.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80'
    },
    
    relatedServices: ['seo-blog', 'monthly-content-calendar', 'graphic-design'],
    
    cta: {
      headline: 'Ready to Dominate Pinterest?',
      subheadline: 'Let\'s turn Pinterest into your biggest source of organic traffic.',
      buttonText: 'Start Pinterest Growth',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  'seo-blog': {
    id: 'seo-blog',
    category: 'content-production',
    title: 'SEO Blog Services',
    subtitle: 'Content That Ranks and Converts',
    heroTagline: 'Dominate search results with strategic content',
    description: 'Data-driven SEO blog content that ranks on Google and drives qualified organic traffic to your business.',
    longDescription: 'Organic search traffic is the gift that keeps on giving—but only if you have the right content strategy. Our SEO Blog Services combine data-driven keyword research with expert content creation to publish articles that rank on page one and drive qualified traffic. We handle everything from topic ideation to writing, optimization, and performance tracking.',
    
    impactStatement: 'We deploy AI-enhanced content strategies at scale—fueling exponential growth in both leads and audience engagement. Content updates with fresh visuals and engaging copy keep your site current and ranking.',
    
    stats: [
      { value: '85%', label: 'First Page', desc: 'Of articles reach page 1 within 6mo' },
      { value: '300%', label: 'Traffic Growth', desc: 'Average organic traffic increase' },
      { value: '2,500', label: 'Avg Word Count', desc: 'Comprehensive, valuable content' },
      { value: '$0.03', label: 'Cost per Click', desc: 'Compared to $2-5 for PPC' }
    ],
    
    features: [
      { title: 'Keyword Research', desc: 'Find high-value, rankable opportunities with traffic potential' },
      { title: 'Content Strategy', desc: 'Topic clusters and pillar page planning for topical authority' },
      { title: 'Expert Writing', desc: 'Engaging, well-researched articles that readers love' },
      { title: 'On-Page SEO', desc: 'Optimized titles, headers, meta descriptions, and schema' },
      { title: 'Internal Linking', desc: 'Strategic link architecture for SEO power distribution' },
      { title: 'Performance Tracking', desc: 'Monitor rankings, traffic, and conversions' }
    ],
    
    whatsIncluded: {
      title: 'Complete SEO Content Service',
      items: [
        'Keyword research & strategy',
        'Content calendar planning',
        'Expert article writing',
        'On-page SEO optimization',
        'Custom graphics & images',
        'Internal linking strategy',
        'Meta descriptions & titles',
        'Schema markup',
        'CMS publishing',
        'Monthly ranking reports'
      ]
    },
    
    process: [
      { step: '01', title: 'SEO Audit', desc: 'Analyze current rankings, content gaps, and opportunities' },
      { step: '02', title: 'Keyword Research', desc: 'Identify high-value target keywords with ranking potential' },
      { step: '03', title: 'Content Planning', desc: 'Create strategic content calendar with topic clusters' },
      { step: '04', title: 'Writing', desc: 'Produce high-quality, comprehensive, optimized articles' },
      { step: '05', title: 'Publishing', desc: 'Format, optimize, and publish with proper SEO elements' },
      { step: '06', title: 'Monitoring', desc: 'Track rankings, iterate strategy, and optimize existing content' }
    ],
    
    useCases: [
      'B2B Lead Generation',
      'E-commerce SEO',
      'SaaS Content Marketing',
      'Local SEO',
      'Thought Leadership',
      'Product Education',
      'Service Pages',
      'Industry Guides'
    ],
    
    results: {
      title: 'SEO Blog Results',
      items: [
        { metric: '85%', desc: 'Articles on page 1 in 6 months' },
        { metric: '300%', desc: 'Average traffic growth' },
        { metric: '$0.03', desc: 'Cost per organic click' },
        { metric: '2,500+', desc: 'Words per article' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$1,500',
          period: 'per month',
          description: 'Begin your SEO content journey',
          features: [
            '2 SEO articles/month',
            '1,500+ words each',
            'Keyword research included',
            'On-page optimization',
            'Basic images',
            'Monthly ranking report'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$3,000',
          period: 'per month',
          description: 'Build momentum with consistent content',
          features: [
            '4 SEO articles/month',
            '2,000+ words each',
            'Advanced keyword strategy',
            'Custom graphics',
            'Internal linking strategy',
            'Content refresh (1 article)',
            'Bi-weekly strategy calls',
            'Detailed ranking reports'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Authority',
          price: '$6,000',
          period: 'per month',
          description: 'Dominate your niche',
          features: [
            '8 SEO articles/month',
            '2,500+ words each',
            'Pillar content strategy',
            'Topic cluster development',
            'Premium custom graphics',
            'Content refresh (3 articles)',
            'Link building outreach',
            'Weekly strategy calls',
            'Competitor tracking',
            'Priority support'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'How long until articles start ranking?',
        answer: 'New articles typically start showing ranking signals within 2-4 weeks. Competitive keywords may take 3-6 months to reach page one. We focus on a mix of quick wins and long-term targets.'
      },
      {
        question: 'Do you write for any industry?',
        answer: 'We have experience across many industries. For highly technical topics, we work with subject matter experts to ensure accuracy and depth.'
      },
      {
        question: 'What if an article doesn\'t rank?',
        answer: 'We monitor all articles and continuously optimize. If an article underperforms, we\'ll update and improve it as part of our content refresh process.'
      },
      {
        question: 'Do you handle publishing?',
        answer: 'Yes! We can publish directly to your CMS (WordPress, Shopify, etc.) or deliver finished articles for your team to publish.'
      },
      {
        question: 'How do you choose keywords?',
        answer: 'We analyze search volume, keyword difficulty, business relevance, and conversion potential. We target a mix of high-volume and long-tail keywords for balanced growth.'
      },
      {
        question: 'Is link building included?',
        answer: 'Our Authority package includes outreach for link building. Starter and Growth packages focus on on-page SEO and internal linking.'
      }
    ],
    
    testimonial: {
      quote: 'Our organic traffic 4x\'d in 8 months. These articles are now our #1 source of qualified leads—better quality than paid ads at a fraction of the cost.',
      author: 'Jennifer Liu',
      role: 'VP of Growth',
      company: 'SaaS Startup',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80'
    },
    
    relatedServices: ['pinterest-seo', 'web-development', 'monthly-content-calendar'],
    
    cta: {
      headline: 'Ready to Rank on Google?',
      subheadline: 'Let\'s create SEO content that drives qualified organic traffic to your business.',
      buttonText: 'Start SEO Content',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // GROWTH MARKETING SERVICES
  // ============================================
  
  'klaviyo-flows': {
    id: 'klaviyo-flows',
    category: 'growth-marketing',
    title: 'Klaviyo Flows Services',
    subtitle: 'Email Automation That Prints Money',
    heroTagline: 'Turn your email list into a revenue engine',
    description: 'Expert Klaviyo flow setup and optimization that converts subscribers into customers on autopilot.',
    longDescription: 'Email marketing has the highest ROI of any marketing channel—but only when done right. Our Klaviyo Flows Services set up sophisticated email automation that nurtures leads, recovers abandoned carts, and maximizes customer lifetime value. We build flows that feel personal and timely, delivering the right message at the right moment to drive conversions.',
    
    impactStatement: 'Targeted campaigns with personalized messages resonate with your audience for higher open rates. Automated workflows with timely follow-ups and reminders nurture leads without manual effort. Detailed analytics refine strategies and increase campaign effectiveness.',
    
    stats: [
      { value: '42x', label: 'Average ROI', desc: 'Return on Klaviyo investment' },
      { value: '15%', label: 'Revenue Lift', desc: 'From automated flows alone' },
      { value: '25%', label: 'Cart Recovery', desc: 'Abandoned carts recovered' },
      { value: '3x', label: 'LTV Increase', desc: 'Customer lifetime value growth' }
    ],
    
    features: [
      { title: 'Welcome Series', desc: 'Convert new subscribers into first-time buyers with strategic onboarding' },
      { title: 'Abandoned Cart', desc: 'Recover lost sales with smart, personalized sequences' },
      { title: 'Post-Purchase', desc: 'Drive reviews, upsells, and repeat purchases automatically' },
      { title: 'Win-Back Flows', desc: 'Re-engage lapsed customers with targeted reactivation campaigns' },
      { title: 'Browse Abandonment', desc: 'Follow up with interested window shoppers who didn\'t add to cart' },
      { title: 'VIP Programs', desc: 'Reward your best customers and increase loyalty' }
    ],
    
    whatsIncluded: {
      title: 'Complete Klaviyo Setup',
      items: [
        'Klaviyo account audit/setup',
        'Email template design',
        'Flow strategy & mapping',
        'Welcome series (5-7 emails)',
        'Abandoned cart flow',
        'Browse abandonment flow',
        'Post-purchase flow',
        'Win-back flow',
        'Segmentation setup',
        'A/B testing framework',
        'Analytics dashboard',
        '30-day optimization'
      ]
    },
    
    process: [
      { step: '01', title: 'Audit', desc: 'Review current email setup, flows, and performance metrics' },
      { step: '02', title: 'Strategy', desc: 'Plan flow architecture, triggers, and messaging strategy' },
      { step: '03', title: 'Design', desc: 'Create on-brand email templates that convert' },
      { step: '04', title: 'Build', desc: 'Set up flows with proper triggers, logic, and personalization' },
      { step: '05', title: 'Test', desc: 'QA all flows, integrations, and edge cases' },
      { step: '06', title: 'Optimize', desc: 'A/B test and improve performance continuously' }
    ],
    
    useCases: [
      'E-commerce Stores',
      'D2C Brands',
      'Subscription Businesses',
      'B2B Companies',
      'Course Creators',
      'Service Businesses',
      'Retail Brands',
      'SaaS Companies'
    ],
    
    results: {
      title: 'Email Marketing Results',
      items: [
        { metric: '42x', desc: 'Average ROI on email' },
        { metric: '15%', desc: 'Revenue from automations' },
        { metric: '25%', desc: 'Cart recovery rate' },
        { metric: '3x', desc: 'Customer LTV increase' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Foundation',
          price: '$2,000',
          period: 'one-time setup',
          description: 'Essential flows to start generating revenue',
          features: [
            'Klaviyo setup/migration',
            'Welcome series (5 emails)',
            'Abandoned cart flow',
            '2 email templates',
            'Basic segmentation',
            '30-day support'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$4,500',
          period: 'one-time setup',
          description: 'Complete automation system',
          features: [
            'Everything in Foundation',
            'Browse abandonment flow',
            'Post-purchase flow',
            'Win-back flow',
            '5 email templates',
            'Advanced segmentation',
            'A/B testing setup',
            '60-day optimization'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Scale',
          price: '$8,000',
          period: 'one-time setup',
          description: 'Advanced automation ecosystem',
          features: [
            'Everything in Growth',
            'VIP/loyalty flows',
            'Sunset flow',
            'Review request flow',
            'Birthday/anniversary flows',
            'Custom template library',
            'SMS integration',
            'Custom reporting',
            '90-day optimization',
            'Strategy consultation'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$750/mo',
        description: 'Ongoing campaign management and optimization'
      }
    },
    
    faqs: [
      {
        question: 'Do you only work with Klaviyo?',
        answer: 'While Klaviyo is our specialty, we also work with Mailchimp, ActiveCampaign, and other ESP platforms. Klaviyo is our recommendation for e-commerce due to its powerful segmentation and integrations.'
      },
      {
        question: 'Can you migrate from another email platform?',
        answer: 'Yes! We handle full migrations from any platform, including list import, flow recreation, and template conversion.'
      },
      {
        question: 'How long does setup take?',
        answer: 'Foundation setup takes 2-3 weeks, Growth takes 3-4 weeks, and Scale takes 4-6 weeks depending on complexity.'
      },
      {
        question: 'Will flows work with my Shopify store?',
        answer: 'Absolutely! Klaviyo integrates seamlessly with Shopify, WooCommerce, BigCommerce, and other platforms. We\'ll set up all necessary integrations.'
      },
      {
        question: 'Do you write the email copy?',
        answer: 'Yes! We write all email copy, design templates, and set up automation logic. Everything is custom to your brand.'
      },
      {
        question: 'What results can I expect?',
        answer: 'Most clients see 15-30% of total revenue coming from email within 90 days of implementing our flows. Cart recovery alone typically generates 5-10% of monthly revenue.'
      }
    ],
    
    testimonial: {
      quote: 'Our Klaviyo flows now generate 30% of our revenue completely on autopilot. The abandoned cart flow alone pays for the entire service every month.',
      author: 'Marcus Williams',
      role: 'Founder',
      company: 'Luxe Lifestyle',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    
    relatedServices: ['ai-revenue-concierge', 'paid-ads-creative', 'monthly-content-calendar'],
    
    cta: {
      headline: 'Ready to Turn Email into Revenue?',
      subheadline: 'Let\'s build an email automation system that generates sales while you sleep.',
      buttonText: 'Start Email Automation',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  'paid-ads-creative': {
    id: 'paid-ads-creative',
    category: 'growth-marketing',
    title: 'Paid Ads Creative System',
    subtitle: 'Scroll-Stopping Ads at Scale',
    heroTagline: 'Creative that converts, at any budget',
    description: 'High-performance ad creative designed to stop thumbs, capture attention, and drive measurable results.',
    longDescription: 'In paid advertising, creative is the biggest lever for performance. Our Paid Ads Creative System produces thumb-stopping ad creative that captures attention and drives conversions across Meta, TikTok, Google, and beyond. We combine data-driven insights with creative excellence to produce ads that perform—and a system for continuous testing and iteration.',
    
    impactStatement: 'Strategic campaign planning with launch and activation strategies that work. Multichannel marketing ecosystems with performance and conversion marketing that drives real results, not vanity metrics.',
    
    stats: [
      { value: '2.5x', label: 'ROAS Improvement', desc: 'Average return on ad spend lift' },
      { value: '40%', label: 'Lower CPA', desc: 'Reduction in cost per acquisition' },
      { value: '200+', label: 'Creatives Monthly', desc: 'For our managed clients' },
      { value: '85%', label: 'Beat Control', desc: 'New creatives outperform existing' }
    ],
    
    features: [
      { title: 'Static Ads', desc: 'Eye-catching images optimized for each platform\'s best practices' },
      { title: 'Video Ads', desc: 'Scroll-stopping video in various formats (6s, 15s, 30s, 60s)' },
      { title: 'UGC-Style', desc: 'Authentic creator-style content that converts better than polished ads' },
      { title: 'Testing Framework', desc: 'Systematic approach to creative testing for continuous improvement' },
      { title: 'Platform Optimization', desc: 'Tailored creative for Meta, TikTok, Google, YouTube, and more' },
      { title: 'Performance Analysis', desc: 'Data-driven iteration based on actual results' }
    ],
    
    whatsIncluded: {
      title: 'Complete Creative Solution',
      items: [
        'Creative strategy & brief',
        'Competitor analysis',
        'Static ad designs',
        'Video ad production',
        'UGC-style content',
        'Platform-specific sizing',
        'Copy variations',
        'A/B testing framework',
        'Performance tracking',
        'Monthly creative refresh',
        'Iteration recommendations'
      ]
    },
    
    process: [
      { step: '01', title: 'Research', desc: 'Analyze competitors, audience, and top-performing ads in your space' },
      { step: '02', title: 'Strategy', desc: 'Develop creative angles, hooks, and messaging framework' },
      { step: '03', title: 'Production', desc: 'Create diverse creative variations for testing' },
      { step: '04', title: 'Launch', desc: 'Deploy in structured testing framework' },
      { step: '05', title: 'Analyze', desc: 'Review performance data and identify winners' },
      { step: '06', title: 'Iterate', desc: 'Double down on winners, test new concepts' }
    ],
    
    useCases: [
      'Meta Ads (Facebook/Instagram)',
      'TikTok Ads',
      'Google Display',
      'YouTube Ads',
      'Pinterest Ads',
      'LinkedIn Ads',
      'Snapchat Ads',
      'Programmatic Display'
    ],
    
    results: {
      title: 'Ad Creative Results',
      items: [
        { metric: '2.5x', desc: 'Average ROAS improvement' },
        { metric: '40%', desc: 'Reduction in CPA' },
        { metric: '85%', desc: 'Beat rate vs. control' },
        { metric: '200+', desc: 'Creatives produced monthly' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$2,000',
          period: 'per month',
          description: 'Essential creative for testing',
          features: [
            '10 static ad designs',
            '3 video ads (15s)',
            'Single platform focus',
            'Basic copy variations',
            'Monthly creative call',
            'Performance reporting'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$4,000',
          period: 'per month',
          description: 'Full creative system',
          features: [
            '20 static ad designs',
            '6 video ads (mixed lengths)',
            '2 UGC-style videos',
            'Multi-platform optimization',
            'Copy testing framework',
            'Bi-weekly strategy calls',
            'Competitor monitoring',
            'Creative testing roadmap'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Scale',
          price: '$8,000',
          period: 'per month',
          description: 'High-volume creative machine',
          features: [
            '40+ static ad designs',
            '12+ video ads',
            '6+ UGC videos',
            'All platforms',
            'Custom creative concepts',
            'Influencer coordination',
            'Weekly strategy calls',
            'Advanced analytics',
            'Priority production',
            'Dedicated creative lead'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'Do you manage the ad campaigns too?',
        answer: 'This service focuses on creative production. We partner with media buyers or can work with your existing team. Full campaign management is available as an add-on.'
      },
      {
        question: 'What platforms do you create for?',
        answer: 'We create for all major platforms including Meta (Facebook/Instagram), TikTok, Google/YouTube, Pinterest, LinkedIn, and Snapchat.'
      },
      {
        question: 'How do you know what creative will work?',
        answer: 'We combine competitor research, platform best practices, and our testing framework. We create multiple variations and let data tell us what resonates with your audience.'
      },
      {
        question: 'Can you work with our existing footage?',
        answer: 'Absolutely! We can edit and repurpose your existing assets, or create new content from scratch.'
      },
      {
        question: 'Do you create UGC content?',
        answer: 'Yes! We produce UGC-style videos in-house or coordinate with creator networks for authentic testimonial and review-style content.'
      },
      {
        question: 'How often should creative be refreshed?',
        answer: 'We recommend new creative batches monthly to combat ad fatigue. Our testing framework identifies winners to scale while continuously introducing new concepts.'
      }
    ],
    
    testimonial: {
      quote: 'Our ROAS improved by 180% after switching to their creative system. The iterative testing approach is brilliant—we\'re always learning what works.',
      author: 'Alex Rivera',
      role: 'Founder',
      company: 'D2C Brand',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80'
    },
    
    relatedServices: ['klaviyo-flows', 'monthly-content-calendar', 'graphic-design'],
    
    cta: {
      headline: 'Ready for Creative That Converts?',
      subheadline: 'Let\'s build a creative system that drives consistent, profitable ad performance.',
      buttonText: 'Start Creative System',
      buttonLink: 'https://tidycal.com/salesautomateiq'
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
    
    impactStatement: 'Streamlining your operations with intelligent solutions that automate tasks, enhance efficiency, and free up your time to focus on what matters most—growing your business. We designed automated workflows that freed an average of 1000 monthly staff hours for key clients.',
    
    stats: [
      { value: '20+', label: 'Hours Saved', desc: 'Per week for busy founders' },
      { value: '98%', label: 'Task Accuracy', desc: 'Reliable, detail-oriented work' },
      { value: '24hr', label: 'Response Time', desc: 'Maximum turnaround on requests' },
      { value: '4.9', label: 'Client Rating', desc: 'Average satisfaction score' }
    ],
    
    features: [
      { title: 'Email Management', desc: 'Inbox zero maintained with smart triage and response drafts' },
      { title: 'Calendar Management', desc: 'Scheduling, reminders, coordination, and buffer time protection' },
      { title: 'Research Tasks', desc: 'Market research, competitive analysis, data gathering, and summaries' },
      { title: 'Data Entry', desc: 'CRM updates, spreadsheets, documentation, and database management' },
      { title: 'Travel Planning', desc: 'Itineraries, bookings, logistics, and travel coordination' },
      { title: 'Project Coordination', desc: 'Follow-ups, task tracking, team communication, and meeting notes' }
    ],
    
    whatsIncluded: {
      title: 'Complete Administrative Support',
      items: [
        'Dedicated virtual assistant',
        'Email & inbox management',
        'Calendar coordination',
        'Meeting scheduling',
        'Travel arrangements',
        'Data entry & CRM updates',
        'Research & reporting',
        'Document preparation',
        'Expense tracking',
        'Basic customer service',
        'Task management system',
        'Weekly status reports'
      ]
    },
    
    process: [
      { step: '01', title: 'Onboarding', desc: 'Learn your systems, preferences, workflows, and priorities' },
      { step: '02', title: 'Setup', desc: 'Get access to necessary tools, accounts, and communication channels' },
      { step: '03', title: 'Task Delegation', desc: 'Start handling assigned responsibilities with clear SOPs' },
      { step: '04', title: 'Communication', desc: 'Regular check-ins and updates on task status' },
      { step: '05', title: 'Optimization', desc: 'Continuously improve processes and efficiency' },
      { step: '06', title: 'Scaling', desc: 'Expand support as your needs grow' }
    ],
    
    useCases: [
      'Executive Support',
      'Operations Management',
      'Customer Service Backup',
      'Social Media Support',
      'Bookkeeping Assistance',
      'Event Coordination',
      'Recruitment Support',
      'Personal Tasks'
    ],
    
    results: {
      title: 'VA Support Results',
      items: [
        { metric: '20+', desc: 'Hours saved per week' },
        { metric: '1000', desc: 'Monthly staff hours freed' },
        { metric: '98%', desc: 'Task accuracy rate' },
        { metric: '24hr', desc: 'Max turnaround time' }
      ]
    },
    
    pricing: {
      tiers: [
        {
          name: 'Part-Time',
          price: '$1,000',
          period: 'per month',
          description: 'Perfect for solopreneurs',
          features: [
            '20 hours/month',
            'Dedicated VA',
            'Email management',
            'Calendar coordination',
            'Basic research tasks',
            'Email support',
            'Next-day response'
          ],
          highlighted: false
        },
        {
          name: 'Standard',
          price: '$2,000',
          period: 'per month',
          description: 'Ideal for growing businesses',
          features: [
            '40 hours/month',
            'Dedicated VA',
            'All Part-Time services',
            'CRM management',
            'Travel planning',
            'Document preparation',
            'Expense tracking',
            'Same-day response',
            'Weekly check-ins'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Full-Time',
          price: '$3,500',
          period: 'per month',
          description: 'Complete back-office support',
          features: [
            '80+ hours/month',
            'Dedicated VA',
            'All Standard services',
            'Project coordination',
            'Team communication',
            'Process documentation',
            'Basic bookkeeping',
            'Priority response',
            'Daily check-ins',
            'Backup VA coverage'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$35/hr',
        description: 'Additional hours beyond package'
      }
    },
    
    faqs: [
      {
        question: 'Where are your VAs located?',
        answer: 'We have VAs across multiple time zones including US, Philippines, and Latin America. We\'ll match you with a VA whose hours align with your needs.'
      },
      {
        question: 'How do we communicate?',
        answer: 'We adapt to your preferred tools—Slack, email, WhatsApp, or project management platforms like Asana or Monday.com.'
      },
      {
        question: 'What if I\'m not happy with my VA?',
        answer: 'We offer a 14-day trial period and will reassign you to a better match if the fit isn\'t right. Client satisfaction is our priority.'
      },
      {
        question: 'Can the VA access my accounts securely?',
        answer: 'Yes, we use password managers and follow strict security protocols. All VAs sign NDAs and undergo background checks.'
      },
      {
        question: 'What tasks are outside scope?',
        answer: 'We don\'t handle tasks requiring professional licenses (legal, accounting, medical) or highly specialized technical work. We can refer you to specialists if needed.'
      },
      {
        question: 'Can I increase hours during busy periods?',
        answer: 'Absolutely! Additional hours can be added at $35/hour with 24-48 hours notice, subject to VA availability.'
      }
    ],
    
    testimonial: {
      quote: 'Having a VA freed up 25 hours a week for me. I finally have time to work ON my business instead of just IN it. Game-changing for my productivity.',
      author: 'Sarah Chen',
      role: 'CEO',
      company: 'Growth Startup',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80'
    },
    
    relatedServices: ['company-agent-builder', 'ai-revenue-concierge', 'monthly-content-calendar'],
    
    cta: {
      headline: 'Ready to Reclaim Your Time?',
      subheadline: 'Let\'s match you with a dedicated VA who can handle your back office so you can focus on growth.',
      buttonText: 'Get VA Support',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // NEW: AI CONTENT GENERATOR
  // ============================================
  
  'ai-content-generator': {
    id: 'ai-content-generator',
    category: 'ai-automations',
    title: 'AI Content Generator',
    subtitle: 'Scale Content Production 10x Without Hiring',
    heroTagline: 'Generate brand-consistent content at scale with AI that learns your voice',
    description: 'An AI-powered content engine that creates social posts, blog articles, email copy, and ad creative that sounds exactly like your brand—at a fraction of the cost and time.',
    longDescription: 'Content is king, but creating quality content consistently is exhausting and expensive. Our AI Content Generator is trained on your brand voice, messaging framework, and content guidelines to produce on-brand content across all channels. From Instagram captions to long-form blog posts, generate months of content in hours.',
    
    impactStatement: 'Stop the content hamster wheel. Our AI creates consistent, high-quality content that maintains your brand voice across every platform—so you can focus on strategy, not production.',
    
    heroAnimation: 'pulse',
    
    stats: [
      { value: '100+', label: 'Posts/Month', desc: 'Content pieces generated' },
      { value: '90%', label: 'Time Saved', desc: 'On content creation' },
      { value: '85%', label: 'Engagement Match', desc: 'Compared to human content' },
      { value: '$50K+', label: 'Annual Savings', desc: 'In content production costs' }
    ],
    
    features: [
      { title: 'Brand Voice Training', desc: 'AI learns your unique tone, vocabulary, and messaging framework from existing content' },
      { title: 'Multi-Format Output', desc: 'Generate social posts, blogs, emails, ads, product descriptions, and more' },
      { title: 'Platform Optimization', desc: 'Content automatically optimized for each platform\'s best practices and character limits' },
      { title: 'Bulk Generation', desc: 'Create weeks or months of content in a single session' },
      { title: 'Content Calendar Integration', desc: 'Export directly to your scheduling tools with one click' },
      { title: 'Human Review Workflow', desc: 'Built-in approval process before anything goes live' }
    ],
    
    whatsIncluded: {
      title: 'Your Complete AI Content System',
      items: [
        'Brand voice training and calibration',
        'Custom content templates',
        'Multi-platform content generation',
        'Bulk export capabilities',
        'Content calendar integration',
        'Revision and editing tools',
        'Performance analytics',
        'Monthly strategy calls',
        'Unlimited generations (Pro+)',
        'Priority support'
      ]
    },
    
    process: [
      { step: '01', title: 'Voice Capture', desc: 'Analyze your existing content and brand guidelines to train the AI' },
      { step: '02', title: 'Template Creation', desc: 'Build custom templates for each content type you need' },
      { step: '03', title: 'System Setup', desc: 'Configure generation settings, approval workflows, and integrations' },
      { step: '04', title: 'Training & Calibration', desc: 'Fine-tune outputs with your feedback until quality matches expectations' },
      { step: '05', title: 'Launch & Generate', desc: 'Start producing content at scale with human-in-the-loop quality control' },
      { step: '06', title: 'Optimize & Scale', desc: 'Continuously improve based on performance data and evolving needs' }
    ],
    
    useCases: [
      'Social Media Content',
      'Blog Articles',
      'Email Campaigns',
      'Ad Creative',
      'Product Descriptions',
      'Website Copy',
      'Newsletter Content',
      'Video Scripts'
    ],
    
    pricing: {
      tiers: [
        {
          name: 'Starter',
          price: '$799',
          period: 'per month',
          description: 'For brands starting with AI content',
          features: [
            'Up to 50 content pieces/month',
            'Social media content',
            '1 brand voice profile',
            'Basic templates',
            'Email support',
            'Monthly strategy call'
          ],
          highlighted: false
        },
        {
          name: 'Pro',
          price: '$1,499',
          period: 'per month',
          description: 'For brands scaling content production',
          features: [
            'Up to 200 content pieces/month',
            'All content types (social, blog, email, ads)',
            '3 brand voice profiles',
            'Custom templates',
            'Content calendar integration',
            'Analytics dashboard',
            'Bi-weekly strategy calls',
            'Priority support'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$2,999',
          period: 'per month',
          description: 'For agencies and high-volume brands',
          features: [
            'Unlimited content generation',
            'All content types + custom formats',
            'Unlimited voice profiles',
            'White-label option',
            'API access',
            'Dedicated account manager',
            'Weekly strategy sessions',
            'Custom integrations',
            'Team training included'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'Will the AI content sound robotic?',
        answer: 'No! We spend significant time training the AI on your unique brand voice. The content is indistinguishable from human-written content—many clients say it captures their voice better than previous writers.'
      },
      {
        question: 'What types of content can it generate?',
        answer: 'Social media posts, blog articles, email campaigns, ad copy, product descriptions, website copy, newsletter content, video scripts, and more. If it\'s text-based, we can train for it.'
      },
      {
        question: 'How long does setup take?',
        answer: 'Initial setup takes 1-2 weeks including voice training. You\'ll be generating content within the first week, with quality improving through the calibration period.'
      },
      {
        question: 'Do I still need human review?',
        answer: 'We recommend human review before publishing, especially initially. Our system includes approval workflows to make this efficient. Most clients review ~20% of content once the system is calibrated.'
      },
      {
        question: 'Can it handle multiple brands or products?',
        answer: 'Yes! Pro tier includes 3 voice profiles, and Enterprise offers unlimited. Perfect for agencies or multi-brand companies.'
      },
      {
        question: 'What if the content isn\'t good enough?',
        answer: 'We offer a 30-day satisfaction guarantee. If the AI can\'t match your quality standards after calibration, we\'ll refund your first month.'
      }
    ],
    
    testimonial: {
      quote: 'We went from struggling to post 3x a week to having 2 months of content ready. The AI captured our quirky brand voice perfectly. Our engagement actually increased.',
      author: 'Alex Thompson',
      role: 'Marketing Director',
      company: 'Lifestyle Brand',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
    },
    
    relatedServices: ['ai-revenue-concierge', 'monthly-content-calendar', 'paid-ads-creative'],
    
    cta: {
      headline: 'Ready to Scale Your Content?',
      subheadline: 'See how AI can 10x your content output while maintaining your unique brand voice.',
      buttonText: 'Get Started',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // NEW: AI ANALYTICS DASHBOARD
  // ============================================
  
  'ai-analytics-dashboard': {
    id: 'ai-analytics-dashboard',
    category: 'ai-automations',
    title: 'AI Analytics Dashboard',
    subtitle: 'Turn Data Chaos Into Clear Decisions',
    heroTagline: 'AI-powered insights that tell you exactly what to do next',
    description: 'A custom analytics dashboard that consolidates all your data sources, identifies trends, and provides actionable recommendations—not just charts and numbers.',
    longDescription: 'Most businesses are drowning in data but starving for insights. Our AI Analytics Dashboard connects to all your platforms (ads, social, email, sales, website), analyzes patterns humans would miss, and delivers plain-English recommendations on what to do next. Stop guessing, start knowing.',
    
    impactStatement: 'Data is worthless without action. Our AI doesn\'t just show you numbers—it tells you what they mean and exactly what to do about them.',
    
    heroAnimation: 'grid',
    
    stats: [
      { value: '50+', label: 'Data Sources', desc: 'Integrations supported' },
      { value: '3x', label: 'Faster Decisions', desc: 'From data to action' },
      { value: '85%', label: 'Accuracy', desc: 'On trend predictions' },
      { value: '$200K+', label: 'Avg Savings', desc: 'From optimized spending' }
    ],
    
    features: [
      { title: 'Universal Data Connection', desc: 'Connect all your platforms—ads, social, email, sales, website—in one unified view' },
      { title: 'AI-Powered Insights', desc: 'Machine learning identifies trends, anomalies, and opportunities humans would miss' },
      { title: 'Plain-English Recommendations', desc: 'Not just "conversions dropped 15%"—but "here\'s why and what to do"' },
      { title: 'Predictive Analytics', desc: 'Forecast trends before they happen so you can act proactively' },
      { title: 'Custom Alerts', desc: 'Get notified when metrics hit thresholds or anomalies are detected' },
      { title: 'Automated Reporting', desc: 'Beautiful reports generated and delivered automatically to stakeholders' }
    ],
    
    whatsIncluded: {
      title: 'Your AI-Powered Analytics System',
      items: [
        'Custom dashboard design',
        'Unlimited data source connections',
        'AI insight engine',
        'Predictive trend analysis',
        'Automated weekly reports',
        'Custom alert configuration',
        'Monthly strategy reviews',
        'Slack/email notifications',
        'Executive summary emails',
        'Team training included'
      ]
    },
    
    process: [
      { step: '01', title: 'Data Audit', desc: 'Map all your data sources and identify key metrics that matter' },
      { step: '02', title: 'Dashboard Design', desc: 'Create custom visualizations tailored to your decision-making needs' },
      { step: '03', title: 'Integration Setup', desc: 'Connect all platforms and configure data pipelines' },
      { step: '04', title: 'AI Training', desc: 'Train the AI on your specific business context and goals' },
      { step: '05', title: 'Alert Configuration', desc: 'Set up smart alerts for metrics that need immediate attention' },
      { step: '06', title: 'Launch & Optimize', desc: 'Go live with ongoing refinement based on your feedback' }
    ],
    
    useCases: [
      'Marketing Performance',
      'Sales Analytics',
      'Customer Behavior',
      'Revenue Forecasting',
      'Ad Spend Optimization',
      'Content Performance',
      'Email Analytics',
      'Conversion Tracking'
    ],
    
    pricing: {
      tiers: [
        {
          name: 'Essential',
          price: '$1,500',
          period: 'one-time + $299/mo',
          description: 'For small businesses needing clarity',
          features: [
            'Up to 5 data sources',
            'Standard dashboard',
            'Basic AI insights',
            'Weekly automated reports',
            'Email alerts',
            'Monthly check-in call'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$4,000',
          period: 'one-time + $599/mo',
          description: 'For scaling businesses',
          features: [
            'Up to 15 data sources',
            'Custom dashboard design',
            'Advanced AI insights',
            'Predictive analytics',
            'Daily automated reports',
            'Slack integration',
            'Custom alerts',
            'Bi-weekly strategy calls',
            'Team access (5 users)'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$10,000',
          period: 'one-time + $1,499/mo',
          description: 'For data-driven organizations',
          features: [
            'Unlimited data sources',
            'Fully custom solution',
            'Enterprise AI engine',
            'Real-time insights',
            'Custom integrations',
            'White-label option',
            'Dedicated analyst',
            'Weekly strategy sessions',
            'Unlimited users',
            'SLA guarantee'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: false
      }
    },
    
    faqs: [
      {
        question: 'What platforms can you connect to?',
        answer: 'We support 50+ platforms including Google Analytics, Meta Ads, Google Ads, Shopify, HubSpot, Klaviyo, Stripe, and many more. If it has an API, we can likely connect it.'
      },
      {
        question: 'How is this different from just using Google Analytics?',
        answer: 'Google Analytics shows you what happened. Our AI tells you why it happened, what it means, and what to do about it—in plain English, not data-speak.'
      },
      {
        question: 'How accurate are the AI predictions?',
        answer: 'Our trend predictions average 85% accuracy based on historical performance. The AI continuously learns and improves from your specific data patterns.'
      },
      {
        question: 'Will my team need training to use it?',
        answer: 'We design for simplicity—if you can read an email, you can use the dashboard. But yes, we include team training to ensure everyone gets maximum value.'
      },
      {
        question: 'How quickly can I see insights?',
        answer: 'Basic dashboards can be live within 1-2 weeks. Full AI insight capabilities typically take 4-6 weeks as the system learns your patterns.'
      },
      {
        question: 'Is my data secure?',
        answer: 'Absolutely. We use enterprise-grade encryption, don\'t store raw data, and comply with GDPR/CCPA. Your data is yours—we just help you understand it.'
      }
    ],
    
    testimonial: {
      quote: 'We used to spend 10 hours a week building reports. Now the dashboard tells us exactly what\'s working and what to fix. It paid for itself in the first month.',
      author: 'Jennifer Lee',
      role: 'VP of Marketing',
      company: 'E-commerce Brand',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80'
    },
    
    relatedServices: ['ai-revenue-concierge', 'ai-content-generator', 'klaviyo-flows'],
    
    cta: {
      headline: 'Ready to Make Data-Driven Decisions?',
      subheadline: 'See how AI analytics can turn your data chaos into competitive advantage.',
      buttonText: 'Get Your Dashboard',
      buttonLink: 'https://tidycal.com/salesautomateiq'
    }
  },

  // ============================================
  // NEW: BUSINESS PLAN CREATION
  // ============================================
  
  'business-plan-creation': {
    id: 'business-plan-creation',
    category: 'brand-strategy',
    title: 'Business Plan Creation',
    subtitle: 'Investor-Ready Plans That Get Funded',
    heroTagline: 'Strategic business plans that turn vision into fundable reality',
    description: 'Comprehensive business plan development that combines market research, financial modeling, and strategic positioning to create plans that win investors, secure loans, and guide growth.',
    longDescription: 'Whether you\'re seeking VC funding, bank loans, or just need a roadmap for growth, a compelling business plan is essential. Our team combines deep strategic thinking with financial expertise to create plans that don\'t just look professional—they\'re built to withstand scrutiny and win support.',
    
    impactStatement: 'Your vision deserves more than a template. We craft business plans that are strategic documents first, pitch tools second—because the best plans work whether anyone else reads them or not.',
    
    heroAnimation: 'lines',
    
    stats: [
      { value: '85%', label: 'Funding Success', desc: 'Of plans that go to investors' },
      { value: '150+', label: 'Plans Created', desc: 'Across industries' },
      { value: '$50M+', label: 'Capital Raised', desc: 'By our clients' },
      { value: '2-4wks', label: 'Delivery Time', desc: 'For complete plans' }
    ],
    
    features: [
      { title: 'Market Research', desc: 'Deep industry analysis, competitor mapping, and market sizing with real data' },
      { title: 'Financial Modeling', desc: 'Professional 3-5 year projections with realistic assumptions' },
      { title: 'Strategic Narrative', desc: 'Compelling storytelling that connects your vision to market opportunity' },
      { title: 'Competitive Analysis', desc: 'Clear positioning against alternatives and competitive advantages' },
      { title: 'Go-To-Market Strategy', desc: 'Actionable plans for customer acquisition and growth' },
      { title: 'Risk Assessment', desc: 'Honest evaluation of challenges with mitigation strategies' }
    ],
    
    whatsIncluded: {
      title: 'Complete Business Plan Package',
      items: [
        'Executive summary',
        'Company overview',
        'Market analysis & research',
        'Competitive landscape',
        'Products/services description',
        'Marketing & sales strategy',
        'Operations plan',
        '3-5 year financial projections',
        'Funding requirements & use of funds',
        'Appendix with supporting data'
      ]
    },
    
    process: [
      { step: '01', title: 'Discovery Session', desc: 'Deep dive into your business, vision, goals, and what you need the plan for' },
      { step: '02', title: 'Market Research', desc: 'Comprehensive industry analysis, market sizing, and competitive mapping' },
      { step: '03', title: 'Strategy Development', desc: 'Define positioning, go-to-market, and growth strategy' },
      { step: '04', title: 'Financial Modeling', desc: 'Build detailed projections with realistic, defensible assumptions' },
      { step: '05', title: 'Plan Writing', desc: 'Craft compelling narrative that tells your story and supports your ask' },
      { step: '06', title: 'Review & Refinement', desc: 'Multiple rounds of feedback to ensure the plan is pitch-perfect' }
    ],
    
    useCases: [
      'Startup Fundraising',
      'Bank Loan Applications',
      'SBA Loan Applications',
      'Internal Strategic Planning',
      'Investor Pitch Decks',
      'Franchise Applications',
      'Business Expansion',
      'Partnership Proposals'
    ],
    
    pricing: {
      tiers: [
        {
          name: 'Foundation',
          price: '$3,500',
          period: 'one-time',
          description: 'For early-stage startups and small businesses',
          features: [
            'Full business plan (15-25 pages)',
            'Basic market research',
            '3-year financial projections',
            'Executive summary',
            '2 revision rounds',
            'PDF + Word delivery',
            'Investor-ready formatting'
          ],
          highlighted: false
        },
        {
          name: 'Growth',
          price: '$7,500',
          period: 'one-time',
          description: 'For businesses seeking significant funding',
          features: [
            'Comprehensive plan (30-45 pages)',
            'Deep market research',
            '5-year financial projections',
            'Competitive analysis deep-dive',
            'Customer persona development',
            'Go-to-market strategy',
            '3 revision rounds',
            'Pitch deck outline',
            'Strategy call support'
          ],
          highlighted: true,
          badge: 'Most Popular'
        },
        {
          name: 'Enterprise',
          price: '$15,000',
          period: 'one-time',
          description: 'For major funding rounds or complex businesses',
          features: [
            'Full plan + pitch deck (50+ pages)',
            'Primary market research',
            'Custom financial model',
            'Investor meeting prep',
            'Multiple scenario modeling',
            'Due diligence support',
            'Unlimited revisions',
            'Pitch coaching session',
            'Ongoing advisory (30 days)',
            'Data room setup assistance'
          ],
          highlighted: false
        }
      ],
      monthlyAddon: {
        available: true,
        price: '$1,500/mo',
        description: 'Ongoing updates and investor meeting support'
      }
    },
    
    faqs: [
      {
        question: 'How long does it take to complete a business plan?',
        answer: 'Foundation plans take 2-3 weeks, Growth plans 3-4 weeks, and Enterprise plans 4-6 weeks. Timelines can be expedited for additional rush fees.'
      },
      {
        question: 'Will the plan help me get funded?',
        answer: 'Our plans have an 85% success rate when presented to investors. But we\'re honest: funding depends on many factors beyond the plan. We optimize for what we can control.'
      },
      {
        question: 'Do you help with the actual pitch?',
        answer: 'Enterprise tier includes pitch coaching. For other tiers, we offer pitch prep as an add-on service.'
      },
      {
        question: 'What industries do you work with?',
        answer: 'We\'ve created plans across tech, e-commerce, food & beverage, professional services, healthcare, and more. Industry expertise is matched to each project.'
      },
      {
        question: 'How are the financial projections created?',
        answer: 'We use your business model, market data, and industry benchmarks to build bottom-up projections with clearly documented assumptions that hold up to investor scrutiny.'
      },
      {
        question: 'Can you update an existing plan?',
        answer: 'Yes! We offer plan refresh services starting at $1,500 depending on scope of updates needed.'
      }
    ],
    
    testimonial: {
      quote: 'The plan was so thorough that investors commented on it specifically. We closed our $1.2M seed round in 6 weeks—much faster than expected.',
      author: 'Michael Chen',
      role: 'Founder',
      company: 'Tech Startup',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80'
    },
    
    relatedServices: ['company-agent-builder', 'partnership-collaboration', 'web-development'],
    
    cta: {
      headline: 'Ready to Build Your Roadmap?',
      subheadline: 'Let\'s create a business plan that opens doors and drives growth.',
      buttonText: 'Start Your Plan',
      buttonLink: 'https://tidycal.com/salesautomateiq'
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
      { name: 'Partnership & Collaboration', path: '/services/partnership-collaboration' },
      { name: 'Business Plan Creation', path: '/services/business-plan-creation' }
    ]
  },
  {
    category: 'AI Automations',
    path: '/services#ai-automations',
    items: [
      { name: 'AI Revenue Concierge', path: '/services/ai-revenue-concierge' },
      { name: 'AI Content Generator', path: '/services/ai-content-generator' },
      { name: 'AI Analytics Dashboard', path: '/services/ai-analytics-dashboard' }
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
