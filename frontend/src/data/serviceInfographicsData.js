// Service Infographics Data
// Enhanced data for interactive infographics on service pages

export const serviceInfographicsData = {
  // ============================================
  // COMPANY AGENT BUILDER
  // ============================================
  'company-agent-builder': {
    painPoints: {
      title: 'Common Challenges Without AI Agents',
      items: [
        'Missed leads outside business hours (68% of leads go cold)',
        'Inconsistent brand voice across team members',
        'High customer service costs eating into margins',
        'Long response times frustrating customers',
        'Repetitive questions consuming staff time',
        'No 24/7 availability for global customers'
      ]
    },
    solutions: {
      title: 'How AI Agents Transform Your Business',
      items: [
        '24/7 instant response capturing every lead',
        'Consistent brand voice trained on your guidelines',
        'Up to 80% reduction in support ticket volume',
        'Sub-second response times delighting customers',
        'Staff freed for high-value strategic work',
        'Global reach with multi-language support'
      ]
    },
    beforeAfter: {
      before: [
        'Average 4-hour response time',
        'Missing 40% of after-hours inquiries',
        '$15-25 cost per customer interaction',
        'Inconsistent messaging across channels',
        'Manual lead qualification taking hours'
      ],
      after: [
        'Instant responses 24/7/365',
        '100% inquiry capture rate',
        '$0.50 cost per interaction',
        'Unified brand voice everywhere',
        'Automated qualification in seconds'
      ]
    },
    roiMetrics: [
      { value: 340, suffix: '%', label: 'Avg. ROI in Year 1' },
      { value: 40, suffix: '%', label: 'Cost Reduction' },
      { value: 90, suffix: '%', label: 'Query Resolution' },
      { value: 24, suffix: '/7', label: 'Availability' }
    ],
    industryStats: [
      { value: 67, suffix: '%', label: 'of consumers prefer chatbots' },
      { value: 80, suffix: '%', label: 'of queries handled by AI' },
      { value: 30, suffix: '%', label: 'increase in conversions' },
      { value: 5, prefix: '', suffix: 'x', label: 'faster response time' }
    ],
    milestones: [
      { week: 'W1', title: 'Discovery & Planning', description: 'Deep dive into your brand, goals, and customer journey', deliverables: ['Brand audit', 'Flow mapping', 'Tech assessment'] },
      { week: 'W2', title: 'Knowledge Base Setup', description: 'Build comprehensive knowledge repository', deliverables: ['FAQs', 'Product info', 'Policies'] },
      { week: 'W3', title: 'Agent Development', description: 'Train and customize your AI agent', deliverables: ['Agent training', 'Voice calibration', 'Testing'] },
      { week: 'W4', title: 'Deployment & Launch', description: 'Go live with full monitoring', deliverables: ['Live deployment', 'Analytics setup', 'Support'] }
    ],
    tools: [
      { icon: '🤖', name: 'OpenAI GPT-4', description: 'Advanced language model' },
      { icon: '📊', name: 'Analytics Dashboard', description: 'Real-time insights' },
      { icon: '🔗', name: 'API Integration', description: 'Seamless connections' },
      { icon: '💬', name: 'Multi-Channel', description: 'Web, IG, FB, Email' }
    ],
    testimonial: {
      quote: 'Our AI agent handles 85% of customer inquiries automatically. We went from 4-hour response times to instant responses, and our CSAT score jumped from 72% to 94%.',
      author: 'Sarah Chen',
      role: 'VP of Customer Success',
      company: 'TechScale Inc.',
      result: { value: '+31% CSAT', label: 'Customer satisfaction' }
    }
  },

  // ============================================
  // PARTNERSHIP & COLLABORATION
  // ============================================
  'partnership-collaboration': {
    painPoints: {
      title: 'Partnership Challenges Brands Face',
      items: [
        'No clear partnership strategy or target list',
        'Cold outreach with low response rates',
        'Missing collaboration opportunities',
        'Inability to track partnership ROI',
        'Wasted time on wrong-fit partners',
        'No systems for managing relationships'
      ]
    },
    solutions: {
      title: 'Strategic Partnership Engine',
      items: [
        'Data-driven partner identification',
        'Warm introduction strategies',
        'Automated opportunity tracking',
        'Clear ROI measurement framework',
        'Partner scoring and prioritization',
        'CRM-integrated relationship management'
      ]
    },
    beforeAfter: {
      before: [
        'Random partnership attempts',
        '5% cold outreach response rate',
        'Partnerships as afterthought',
        'No partnership pipeline',
        'Manual relationship tracking'
      ],
      after: [
        'Strategic partner targeting',
        '35% warm intro response rate',
        'Partnerships as growth driver',
        'Full pipeline visibility',
        'Automated relationship nurturing'
      ]
    },
    roiMetrics: [
      { value: 7, suffix: 'x', label: 'Avg. Partnership ROI' },
      { value: 35, suffix: '%', label: 'Response Rate' },
      { value: 12, suffix: '+', label: 'Partnerships/Year' },
      { value: 250, prefix: '$', suffix: 'K', label: 'Avg. Revenue Impact' }
    ],
    industryStats: [
      { value: 65, suffix: '%', label: 'revenue from partnerships' },
      { value: 3, suffix: 'x', label: 'reach through collabs' },
      { value: 45, suffix: '%', label: 'lower CAC via partners' },
      { value: 2, suffix: 'x', label: 'faster growth rate' }
    ],
    milestones: [
      { week: 'W1-2', title: 'Strategy Development', description: 'Define partnership goals and ideal partner profiles', deliverables: ['Partner criteria', 'Target list', 'Outreach plan'] },
      { week: 'W3-4', title: 'Outreach Campaign', description: 'Execute warm introduction strategy', deliverables: ['Intro emails', 'LinkedIn outreach', 'Referral asks'] },
      { week: 'W5-6', title: 'Negotiation Support', description: 'Help structure win-win deals', deliverables: ['Term sheets', 'Contract templates', 'Deal support'] },
      { week: 'W7-8', title: 'Launch & Track', description: 'Execute partnership and measure results', deliverables: ['Launch plan', 'KPI tracking', 'Optimization'] }
    ],
    tools: [
      { icon: '🎯', name: 'Partner Scoring', description: 'AI-powered matching' },
      { icon: '📧', name: 'Outreach Automation', description: 'Smart sequences' },
      { icon: '📈', name: 'ROI Tracking', description: 'Revenue attribution' },
      { icon: '🤝', name: 'Deal Flow CRM', description: 'Pipeline management' }
    ],
    testimonial: {
      quote: 'Ukiyo helped us land partnerships with 3 major brands in 6 months. Each partnership generated over $100K in incremental revenue.',
      author: 'Michael Torres',
      role: 'Head of Business Development',
      company: 'GrowthLabs',
      result: { value: '$300K+', label: 'Partnership revenue' }
    }
  },

  // ============================================
  // AI REVENUE CONCIERGE
  // ============================================
  'ai-revenue-concierge': {
    painPoints: {
      title: 'Revenue Leaks in Most Businesses',
      items: [
        'Leads slipping through the cracks',
        'No automated follow-up sequences',
        'Cart abandonment without recovery',
        'Generic messaging killing conversions',
        'Manual upsell/cross-sell attempts',
        'Disconnected sales and support'
      ]
    },
    solutions: {
      title: 'AI-Powered Revenue Engine',
      items: [
        'Intelligent lead scoring and routing',
        'Automated personalized follow-ups',
        'Smart cart recovery sequences',
        'Dynamic product recommendations',
        'Automated upsell/cross-sell flows',
        'Unified customer journey management'
      ]
    },
    beforeAfter: {
      before: [
        '2% cart recovery rate',
        'Generic email blasts',
        'Manual lead follow-up',
        'Lost upsell opportunities',
        '3-5% conversion rate'
      ],
      after: [
        '35% cart recovery rate',
        'Personalized sequences',
        'Instant AI follow-up',
        'Automated upsells (+40% AOV)',
        '12-18% conversion rate'
      ]
    },
    roiMetrics: [
      { value: 340, suffix: '%', label: 'Revenue Increase' },
      { value: 35, suffix: '%', label: 'Cart Recovery' },
      { value: 40, suffix: '%', label: 'Higher AOV' },
      { value: 12, suffix: 'x', label: 'Email ROI' }
    ],
    industryStats: [
      { value: 70, suffix: '%', label: 'carts abandoned' },
      { value: 45, suffix: '%', label: 'open rate (personalized)' },
      { value: 6, suffix: 'x', label: 'revenue from automation' },
      { value: 80, suffix: '%', label: 'prefer personalization' }
    ],
    milestones: [
      { week: 'W1', title: 'Revenue Audit', description: 'Identify leaks and opportunities', deliverables: ['Funnel analysis', 'Drop-off points', 'Quick wins'] },
      { week: 'W2', title: 'Flow Design', description: 'Create automated revenue flows', deliverables: ['Email sequences', 'SMS flows', 'Chat triggers'] },
      { week: 'W3', title: 'Implementation', description: 'Deploy and connect systems', deliverables: ['Platform setup', 'Integrations', 'Testing'] },
      { week: 'W4+', title: 'Optimize & Scale', description: 'Continuous improvement', deliverables: ['A/B testing', 'Scaling', 'Reporting'] }
    ],
    tools: [
      { icon: '🛒', name: 'Cart Recovery', description: 'Smart abandonment flows' },
      { icon: '💰', name: 'Upsell Engine', description: 'AI recommendations' },
      { icon: '📱', name: 'SMS Marketing', description: 'High-open sequences' },
      { icon: '🎯', name: 'Lead Scoring', description: 'Prioritize hot leads' }
    ],
    testimonial: {
      quote: 'We recovered $47K in abandoned cart revenue in the first month alone. The AI-powered recommendations increased our AOV by 38%.',
      author: 'Jennifer Liu',
      role: 'E-commerce Director',
      company: 'StyleHouse',
      result: { value: '+$47K/mo', label: 'Recovered revenue' }
    }
  },

  // ============================================
  // BUSINESS PLAN CREATION
  // ============================================
  'business-plan-creation': {
    painPoints: {
      title: 'Why Most Business Plans Fail',
      items: [
        'Generic templates that don\'t impress investors',
        'Unrealistic financial projections',
        'Missing competitive analysis',
        'No clear go-to-market strategy',
        'Weak value proposition',
        'Poor presentation and formatting'
      ]
    },
    solutions: {
      title: 'Investor-Ready Business Plans',
      items: [
        'Custom plans tailored to your business',
        'Realistic, defensible financials',
        'Deep competitive landscape analysis',
        'Clear GTM strategy and milestones',
        'Compelling value proposition',
        'Professional pitch-deck quality'
      ]
    },
    beforeAfter: {
      before: [
        'Template-based plans',
        'Guesswork financials',
        'Overlooked competition',
        'Vague strategy',
        'Low investor interest'
      ],
      after: [
        'Tailored, compelling narrative',
        'Data-backed projections',
        'Complete market analysis',
        'Clear milestones and KPIs',
        'Investor meeting requests'
      ]
    },
    roiMetrics: [
      { value: 85, suffix: '%', label: 'Get Investor Meetings' },
      { value: 3, suffix: 'x', label: 'Funding Success Rate' },
      { value: 5, suffix: '+', label: 'Investor Meetings Avg.' },
      { value: 2, suffix: 'M', prefix: '$', label: 'Avg. Raise Amount' }
    ],
    industryStats: [
      { value: 42, suffix: '%', label: 'fail without a plan' },
      { value: 71, suffix: '%', label: 'grow faster with plans' },
      { value: 2, suffix: 'x', label: 'more likely to get funded' },
      { value: 36, suffix: '%', label: 'higher revenue growth' }
    ],
    milestones: [
      { week: 'W1', title: 'Discovery & Research', description: 'Deep dive into your business and market', deliverables: ['Interviews', 'Market research', 'Comp analysis'] },
      { week: 'W2', title: 'Financial Modeling', description: 'Build realistic, defensible projections', deliverables: ['Revenue model', '3-year forecast', 'Unit economics'] },
      { week: 'W3', title: 'Strategy & Narrative', description: 'Craft compelling business story', deliverables: ['GTM strategy', 'Value prop', 'Milestones'] },
      { week: 'W4', title: 'Finalization', description: 'Polish and prepare for investors', deliverables: ['Final plan', 'Pitch deck', 'Practice Q&A'] }
    ],
    tools: [
      { icon: '📊', name: 'Financial Models', description: 'Excel + projection tools' },
      { icon: '🔍', name: 'Market Research', description: 'Industry databases' },
      { icon: '📈', name: 'TAM Analysis', description: 'Market sizing tools' },
      { icon: '🎯', name: 'Pitch Design', description: 'Professional templates' }
    ],
    testimonial: {
      quote: 'Our Ukiyo business plan helped us secure $1.5M in seed funding. Investors specifically praised the financial model and market analysis.',
      author: 'David Park',
      role: 'Founder & CEO',
      company: 'Finova AI',
      result: { value: '$1.5M', label: 'Seed round raised' }
    }
  },

  // ============================================
  // AI CONTENT GENERATOR
  // ============================================
  'ai-content-generator': {
    painPoints: {
      title: 'Content Creation Bottlenecks',
      items: [
        'Writer\'s block and creative fatigue',
        'Inconsistent posting schedule',
        'High cost of content creation',
        'Time-consuming research and writing',
        'Difficulty maintaining brand voice',
        'SEO optimization challenges'
      ]
    },
    solutions: {
      title: 'AI-Powered Content Machine',
      items: [
        'Unlimited content ideas and outlines',
        'Consistent, scheduled content pipeline',
        '10x content at fraction of cost',
        'Research and first drafts in minutes',
        'Brand voice training and consistency',
        'Built-in SEO optimization'
      ]
    },
    beforeAfter: {
      before: [
        '4-6 hours per blog post',
        '2-3 posts per week max',
        '$200-500 per article',
        'Inconsistent voice',
        'Manual SEO research'
      ],
      after: [
        '30-60 minutes per post',
        '15-20 posts per week',
        '$15-30 per article',
        'Trained brand voice',
        'Auto SEO optimization'
      ]
    },
    roiMetrics: [
      { value: 10, suffix: 'x', label: 'Content Output' },
      { value: 80, suffix: '%', label: 'Cost Reduction' },
      { value: 5, suffix: 'hrs', label: 'Saved per Post' },
      { value: 150, suffix: '%', label: 'Traffic Increase' }
    ],
    industryStats: [
      { value: 73, suffix: '%', label: 'marketers use AI content' },
      { value: 47, suffix: '%', label: 'faster content creation' },
      { value: 3, suffix: 'x', label: 'more content produced' },
      { value: 68, suffix: '%', label: 'improved SEO rankings' }
    ],
    milestones: [
      { week: 'W1', title: 'Voice Training', description: 'Train AI on your brand voice and style', deliverables: ['Voice guide', 'Style examples', 'Tone calibration'] },
      { week: 'W2', title: 'Workflow Setup', description: 'Build content creation workflows', deliverables: ['Templates', 'Prompts', 'SOPs'] },
      { week: 'W3', title: 'Team Training', description: 'Teach your team to use the tools', deliverables: ['Training sessions', 'Documentation', 'Support'] },
      { week: 'W4+', title: 'Scale & Optimize', description: 'Ramp up content production', deliverables: ['Content calendar', 'Quality checks', 'Iteration'] }
    ],
    tools: [
      { icon: '✍️', name: 'AI Writer', description: 'GPT-4 powered drafts' },
      { icon: '🎨', name: 'Image Gen', description: 'AI visuals included' },
      { icon: '🔍', name: 'SEO Tools', description: 'Keyword optimization' },
      { icon: '📅', name: 'Scheduler', description: 'Auto-publishing' }
    ],
    testimonial: {
      quote: 'We went from 4 blog posts per month to 20+ with the same team. Our organic traffic increased 185% in 6 months.',
      author: 'Amanda Foster',
      role: 'Content Marketing Manager',
      company: 'SaaS Growth Co.',
      result: { value: '+185%', label: 'Organic traffic' }
    }
  },

  // ============================================
  // AI ANALYTICS DASHBOARD
  // ============================================
  'ai-analytics-dashboard': {
    painPoints: {
      title: 'Data Challenges Holding You Back',
      items: [
        'Data scattered across multiple tools',
        'Hours spent creating manual reports',
        'Delayed insights causing missed opportunities',
        'No predictive capabilities',
        'Confusion about what metrics matter',
        'Unable to track true attribution'
      ]
    },
    solutions: {
      title: 'AI-Powered Analytics Suite',
      items: [
        'Unified dashboard pulling all data sources',
        'Automated real-time reporting',
        'Instant insights and anomaly detection',
        'Predictive analytics and forecasting',
        'Custom KPI tracking and alerts',
        'Multi-touch attribution modeling'
      ]
    },
    beforeAfter: {
      before: [
        'Data in 10+ different tools',
        '8+ hours weekly on reports',
        'Week-old insights',
        'Reactive decision making',
        'Guessing what works'
      ],
      after: [
        'Single source of truth',
        'Auto-generated reports',
        'Real-time dashboards',
        'Proactive recommendations',
        'Data-driven decisions'
      ]
    },
    roiMetrics: [
      { value: 8, suffix: 'hrs', label: 'Saved Weekly' },
      { value: 95, suffix: '%', label: 'Faster Insights' },
      { value: 35, suffix: '%', label: 'Better Decisions' },
      { value: 150, suffix: '%', label: 'ROI Visibility' }
    ],
    industryStats: [
      { value: 67, suffix: '%', label: 'data never analyzed' },
      { value: 5, suffix: 'x', label: 'faster with AI' },
      { value: 23, suffix: '%', label: 'profit increase' },
      { value: 89, suffix: '%', label: 'want real-time data' }
    ],
    milestones: [
      { week: 'W1', title: 'Data Audit', description: 'Map all data sources and needs', deliverables: ['Source inventory', 'KPI definition', 'Requirements'] },
      { week: 'W2', title: 'Integration', description: 'Connect all platforms', deliverables: ['API connections', 'Data flows', 'Testing'] },
      { week: 'W3', title: 'Dashboard Build', description: 'Create custom dashboards', deliverables: ['Main dashboard', 'Department views', 'Mobile'] },
      { week: 'W4', title: 'AI Layer', description: 'Add predictive analytics', deliverables: ['Forecasting', 'Anomaly detection', 'Recommendations'] }
    ],
    tools: [
      { icon: '📊', name: 'Unified Dashboard', description: 'All data in one place' },
      { icon: '🤖', name: 'AI Insights', description: 'Auto recommendations' },
      { icon: '🔔', name: 'Smart Alerts', description: 'Anomaly detection' },
      { icon: '📈', name: 'Forecasting', description: 'Predictive models' }
    ],
    testimonial: {
      quote: 'We cut our reporting time from 8 hours to 30 minutes weekly. The AI-powered insights helped us catch a conversion issue before it cost us $50K.',
      author: 'Robert Chen',
      role: 'VP of Operations',
      company: 'DataFlow Inc.',
      result: { value: '-94%', label: 'Reporting time' }
    }
  },

  // ============================================
  // GRAPHIC DESIGN & BRAND IDENTITY
  // ============================================
  'graphic-design': {
    painPoints: {
      title: 'Brand Identity Problems',
      items: [
        'Inconsistent visuals across touchpoints',
        'Outdated logo that doesn\'t scale',
        'No clear brand guidelines',
        'Generic templates and stock imagery',
        'Confusion about brand colors/fonts',
        'Assets scattered and unorganized'
      ]
    },
    solutions: {
      title: 'Complete Brand Identity System',
      items: [
        'Cohesive visual system across all platforms',
        'Modern, scalable logo design',
        'Comprehensive brand guidelines',
        'Custom illustrations and graphics',
        'Clear typography and color systems',
        'Organized asset library with templates'
      ]
    },
    beforeAfter: {
      before: [
        'Inconsistent brand appearance',
        'Outdated, unprofessional look',
        'No design system',
        'Slow creative process',
        'Generic visuals'
      ],
      after: [
        'Unified brand presence',
        'Modern, memorable identity',
        'Complete brand guidelines',
        'Rapid content creation',
        'Custom branded assets'
      ]
    },
    roiMetrics: [
      { value: 33, suffix: '%', label: 'Revenue Increase' },
      { value: 80, suffix: '%', label: 'Brand Recognition' },
      { value: 50, suffix: '%', label: 'Faster Design' },
      { value: 3, suffix: 'x', label: 'Perceived Value' }
    ],
    industryStats: [
      { value: 94, suffix: '%', label: 'first impression is design' },
      { value: 23, suffix: '%', label: 'revenue from branding' },
      { value: 60, suffix: '%', label: 'avoid poor design brands' },
      { value: 3, suffix: 'sec', label: 'to form brand opinion' }
    ],
    milestones: [
      { week: 'W1-2', title: 'Discovery & Strategy', description: 'Understand your brand essence', deliverables: ['Brand audit', 'Competitor analysis', 'Strategy deck'] },
      { week: 'W3-4', title: 'Logo & Identity', description: 'Design core visual elements', deliverables: ['Logo concepts', 'Color palette', 'Typography'] },
      { week: 'W5-6', title: 'Brand System', description: 'Build complete visual system', deliverables: ['Guidelines doc', 'Templates', 'Asset library'] },
      { week: 'W7-8', title: 'Rollout Support', description: 'Help implement new brand', deliverables: ['Implementation guide', 'Team training', 'Ongoing support'] }
    ],
    tools: [
      { icon: '🎨', name: 'Adobe Creative', description: 'Professional design suite' },
      { icon: '📐', name: 'Figma', description: 'Collaborative design' },
      { icon: '📚', name: 'Brand.ai', description: 'Asset management' },
      { icon: '✨', name: 'AI Enhancement', description: 'Smart design tools' }
    ],
    testimonial: {
      quote: 'Our rebrand with Ukiyo increased our perceived value so much that we were able to raise prices 25% with no pushback. The ROI was immediate.',
      author: 'Lisa Wang',
      role: 'Founder',
      company: 'Luxe Wellness',
      result: { value: '+25%', label: 'Price increase enabled' }
    }
  },

  // ============================================
  // WEB DEVELOPMENT
  // ============================================
  'web-development': {
    painPoints: {
      title: 'Website Struggles',
      items: [
        'Slow, outdated website killing conversions',
        'Poor mobile experience losing customers',
        'No SEO visibility on search engines',
        'Complex edits requiring developer help',
        'Security vulnerabilities and downtime',
        'Generic template that looks like competitors'
      ]
    },
    solutions: {
      title: 'High-Performance Web Solutions',
      items: [
        'Lightning-fast, conversion-optimized design',
        'Mobile-first responsive experience',
        'Built-in SEO best practices',
        'Easy content management system',
        'Enterprise-grade security and uptime',
        'Custom design that stands out'
      ]
    },
    beforeAfter: {
      before: [
        '5+ second load times',
        '45% mobile bounce rate',
        'Page 3+ on Google',
        'Dev required for changes',
        '2% conversion rate'
      ],
      after: [
        '<2 second load times',
        '15% mobile bounce rate',
        'Page 1 Google rankings',
        'Self-service CMS',
        '5%+ conversion rate'
      ]
    },
    roiMetrics: [
      { value: 150, suffix: '%', label: 'Conversion Lift' },
      { value: 3, suffix: 'x', label: 'Faster Load Time' },
      { value: 70, suffix: '%', label: 'Lower Bounce Rate' },
      { value: 200, suffix: '%', label: 'SEO Traffic Increase' }
    ],
    industryStats: [
      { value: 53, suffix: '%', label: 'leave after 3 sec' },
      { value: 94, suffix: '%', label: 'judge by design' },
      { value: 75, suffix: '%', label: 'judge credibility by site' },
      { value: 200, suffix: 'ms', label: 'ideal load time' }
    ],
    milestones: [
      { week: 'W1-2', title: 'Discovery & Design', description: 'Strategy, wireframes, and mockups', deliverables: ['Site map', 'Wireframes', 'Design mockups'] },
      { week: 'W3-6', title: 'Development', description: 'Build and iterate', deliverables: ['Frontend', 'Backend', 'CMS setup'] },
      { week: 'W7-8', title: 'Testing & Optimization', description: 'QA and performance tuning', deliverables: ['Testing', 'Speed optimization', 'SEO'] },
      { week: 'W9-10', title: 'Launch & Training', description: 'Go live and handoff', deliverables: ['Launch', 'Training', 'Documentation'] }
    ],
    tools: [
      { icon: '⚡', name: 'Next.js / React', description: 'Modern frameworks' },
      { icon: '🎨', name: 'Figma', description: 'Design to code' },
      { icon: '🔧', name: 'Headless CMS', description: 'Easy content management' },
      { icon: '🚀', name: 'Vercel/AWS', description: 'Enterprise hosting' }
    ],
    testimonial: {
      quote: 'Our new site loads in under 2 seconds and converts at 3x our old rate. We\'ve generated over $500K in additional revenue since launch.',
      author: 'James Miller',
      role: 'Director of Marketing',
      company: 'TechVentures',
      result: { value: '+$500K', label: 'Additional revenue' }
    }
  },

  // ============================================
  // MOBILE APP DEVELOPMENT
  // ============================================
  'mobile-app-development': {
    painPoints: {
      title: 'Mobile App Challenges',
      items: [
        'No mobile presence while competitors thrive',
        'Past app projects failed or went over budget',
        'Complex development process is overwhelming',
        'Uncertainty about iOS vs Android priority',
        'App store approval and updates confusion',
        'High ongoing maintenance costs'
      ]
    },
    solutions: {
      title: 'End-to-End App Development',
      items: [
        'Native iOS and Android apps from one codebase',
        'Fixed scope projects with clear deliverables',
        'Agile process with regular demos',
        'Cross-platform for maximum reach',
        'Full app store submission support',
        'Affordable maintenance packages'
      ]
    },
    beforeAfter: {
      before: [
        'No mobile presence',
        '60% mobile visitors bouncing',
        'Missing push notification revenue',
        'No customer engagement tool',
        'Competitors stealing mobile traffic'
      ],
      after: [
        'iOS + Android apps live',
        '25% of revenue from app',
        '40% push notification CTR',
        '3x higher customer LTV',
        'Mobile-first advantage'
      ]
    },
    roiMetrics: [
      { value: 25, suffix: '%', label: 'Revenue from App' },
      { value: 3, suffix: 'x', label: 'Customer LTV' },
      { value: 40, suffix: '%', label: 'Push Notification CTR' },
      { value: 85, suffix: '%', label: 'User Retention' }
    ],
    industryStats: [
      { value: 90, suffix: '%', label: 'mobile internet time in apps' },
      { value: 85, suffix: '%', label: 'prefer apps over web' },
      { value: 3, suffix: 'x', label: 'higher conversion in apps' },
      { value: 157, suffix: 'B', prefix: '$', label: 'app store revenue' }
    ],
    milestones: [
      { week: 'W1-2', title: 'Strategy & Design', description: 'Define features and UI/UX', deliverables: ['Feature spec', 'Wireframes', 'UI design'] },
      { week: 'W3-8', title: 'Development Sprint', description: 'Build core app functionality', deliverables: ['MVP build', 'API integration', 'Testing'] },
      { week: 'W9-10', title: 'Testing & Polish', description: 'QA and performance optimization', deliverables: ['Bug fixes', 'Performance', 'Beta testing'] },
      { week: 'W11-12', title: 'Launch & Submit', description: 'App store submission and launch', deliverables: ['Store submission', 'Launch marketing', 'Support'] }
    ],
    tools: [
      { icon: '📱', name: 'React Native', description: 'Cross-platform development' },
      { icon: '🍎', name: 'iOS Native', description: 'Swift for Apple' },
      { icon: '🤖', name: 'Android Native', description: 'Kotlin for Google' },
      { icon: '🔥', name: 'Firebase', description: 'Backend services' }
    ],
    testimonial: {
      quote: 'Our app hit 50,000 downloads in 3 months. Push notifications alone drive 30% of our daily sales.',
      author: 'Emily Rodriguez',
      role: 'CEO',
      company: 'FitLife Pro',
      result: { value: '50K', label: 'Downloads in 3 months' }
    }
  },

  // ============================================
  // MONTHLY CONTENT CALENDAR
  // ============================================
  'monthly-content-calendar': {
    painPoints: {
      title: 'Content Planning Chaos',
      items: [
        'No content strategy or editorial calendar',
        'Posting randomly without consistency',
        'Missing trending topics and opportunities',
        'Team confusion about who posts what',
        'No content repurposing strategy',
        'Unable to track content performance'
      ]
    },
    solutions: {
      title: 'Strategic Content Calendar',
      items: [
        'Monthly themed content strategy',
        'Consistent posting schedule across platforms',
        'Trend monitoring and timely content',
        'Clear team roles and deadlines',
        'Repurposing plan for max ROI',
        'Performance tracking and reporting'
      ]
    },
    beforeAfter: {
      before: [
        'Random, inconsistent posting',
        'No content themes or strategy',
        'Last-minute scrambling',
        '10% engagement rate',
        'No performance tracking'
      ],
      after: [
        '30-day planned calendar',
        'Strategic content themes',
        'Batch-created in advance',
        '35% engagement rate',
        'Monthly performance reports'
      ]
    },
    roiMetrics: [
      { value: 250, suffix: '%', label: 'Engagement Increase' },
      { value: 30, suffix: '+', label: 'Posts per Month' },
      { value: 5, suffix: 'hrs', label: 'Saved Weekly' },
      { value: 3, suffix: 'x', label: 'Content Output' }
    ],
    industryStats: [
      { value: 72, suffix: '%', label: 'marketers with calendars succeed' },
      { value: 60, suffix: '%', label: 'more engagement with consistency' },
      { value: 47, suffix: '%', label: 'higher ROI from planning' },
      { value: 3, suffix: 'x', label: 'reach from repurposing' }
    ],
    milestones: [
      { week: 'W1', title: 'Audit & Strategy', description: 'Review current content and define strategy', deliverables: ['Content audit', 'Platform strategy', 'Theme planning'] },
      { week: 'W2', title: 'Calendar Creation', description: 'Build 30-day content calendar', deliverables: ['Calendar', 'Content briefs', 'Asset needs'] },
      { week: 'W3', title: 'Content Production', description: 'Create and schedule content', deliverables: ['Written content', 'Visuals', 'Scheduling'] },
      { week: 'W4', title: 'Launch & Monitor', description: 'Execute and track performance', deliverables: ['Publishing', 'Engagement', 'Reporting'] }
    ],
    tools: [
      { icon: '📅', name: 'Content Calendar', description: 'Planning spreadsheet' },
      { icon: '📝', name: 'Content Briefs', description: 'Clear guidelines' },
      { icon: '🎨', name: 'Asset Templates', description: 'Brand-consistent visuals' },
      { icon: '📊', name: 'Analytics', description: 'Performance tracking' }
    ],
    testimonial: {
      quote: 'Going from random posting to a strategic calendar increased our engagement by 285%. We now have content planned 6 weeks out.',
      author: 'Nicole Thompson',
      role: 'Social Media Manager',
      company: 'Bloom Beauty',
      result: { value: '+285%', label: 'Engagement rate' }
    }
  },

  // ============================================
  // PINTEREST SEO SERVICES
  // ============================================
  'pinterest-seo': {
    painPoints: {
      title: 'Pinterest Struggles',
      items: [
        'Pinterest account exists but gets no traffic',
        'Pins not ranking in search results',
        'No understanding of Pinterest algorithm',
        'Inconsistent pinning killing reach',
        'Generic pins that don\'t stand out',
        'No strategy for driving website traffic'
      ]
    },
    solutions: {
      title: 'Pinterest Growth System',
      items: [
        'SEO-optimized profile and boards',
        'Keyword-rich pin descriptions',
        'Algorithm-friendly posting schedule',
        'Consistent daily fresh pins',
        'Custom pin templates that convert',
        'Traffic-driving pin strategy'
      ]
    },
    beforeAfter: {
      before: [
        '500 monthly impressions',
        '0 outbound clicks',
        'Pins buried in search',
        'Sporadic posting',
        'No traffic from Pinterest'
      ],
      after: [
        '500K+ monthly impressions',
        '10K+ outbound clicks',
        'Page 1 Pinterest search',
        'Daily fresh pins',
        '20%+ traffic from Pinterest'
      ]
    },
    roiMetrics: [
      { value: 1000, suffix: 'x', label: 'Impression Growth' },
      { value: 10, suffix: 'K+', label: 'Monthly Clicks' },
      { value: 20, suffix: '%', label: 'Traffic Share' },
      { value: 5, suffix: 'x', label: 'Website Traffic' }
    ],
    industryStats: [
      { value: 97, suffix: '%', label: 'searches are unbranded' },
      { value: 89, suffix: '%', label: 'use Pinterest for purchase decisions' },
      { value: 4, suffix: 'mo', label: 'lifespan of a pin' },
      { value: 85, suffix: '%', label: 'discover new brands on Pinterest' }
    ],
    milestones: [
      { week: 'W1', title: 'Account Optimization', description: 'SEO-optimize entire profile', deliverables: ['Profile audit', 'Board optimization', 'Keyword research'] },
      { week: 'W2', title: 'Pin Strategy', description: 'Design pin templates and strategy', deliverables: ['Pin templates', 'Content plan', 'Scheduling'] },
      { week: 'W3-4', title: 'Content Rollout', description: 'Launch optimized pin campaign', deliverables: ['Fresh pins', 'Scheduling', 'Engagement'] },
      { week: 'Monthly', title: 'Ongoing Management', description: 'Continuous optimization and growth', deliverables: ['New pins', 'Analytics', 'Strategy updates'] }
    ],
    tools: [
      { icon: '📌', name: 'Tailwind', description: 'Pinterest scheduling' },
      { icon: '🔍', name: 'Pinterest Trends', description: 'Keyword research' },
      { icon: '🎨', name: 'Canva Pro', description: 'Pin design' },
      { icon: '📊', name: 'Pinterest Analytics', description: 'Performance tracking' }
    ],
    testimonial: {
      quote: 'We went from 500 monthly impressions to over 500K. Pinterest now drives 25% of our website traffic and converts at 2x our average.',
      author: 'Hannah Lee',
      role: 'Marketing Director',
      company: 'HomeDecor Pro',
      result: { value: '1000x', label: 'Impression growth' }
    }
  },

  // Add more services...
  // (Continuing with SEO Blog, Klaviyo, Paid Ads, Virtual Assistance)

  // ============================================
  // SEO BLOG SERVICES
  // ============================================
  'seo-blog': {
    painPoints: {
      title: 'SEO Blog Challenges',
      items: [
        'No organic traffic from search engines',
        'Blog posts not ranking on Google',
        'Inconsistent publishing schedule',
        'No keyword strategy or research',
        'Content not converting readers',
        'High cost of quality content creation'
      ]
    },
    solutions: {
      title: 'SEO-Driven Blog Strategy',
      items: [
        'Keyword-targeted content that ranks',
        'Page 1 Google positions for target terms',
        'Consistent weekly publishing',
        'Data-driven keyword strategy',
        'Conversion-optimized CTAs',
        'Scalable content production'
      ]
    },
    beforeAfter: {
      before: [
        '500 monthly organic visitors',
        'Page 5+ Google rankings',
        '1 post per month',
        'Random topic selection',
        '0.5% blog conversion rate'
      ],
      after: [
        '50K+ monthly organic visitors',
        'Page 1 rankings for 20+ keywords',
        '8 posts per month',
        'Keyword-driven strategy',
        '3% blog conversion rate'
      ]
    },
    roiMetrics: [
      { value: 100, suffix: 'x', label: 'Traffic Growth' },
      { value: 20, suffix: '+', label: 'Page 1 Rankings' },
      { value: 8, suffix: '/mo', label: 'Posts Published' },
      { value: 6, suffix: 'x', label: 'Conversion Rate' }
    ],
    industryStats: [
      { value: 53, suffix: '%', label: 'traffic from organic search' },
      { value: 70, suffix: '%', label: 'marketers invest in SEO' },
      { value: 14, suffix: 'x', label: 'ROI of SEO vs paid ads' },
      { value: 0.78, suffix: '%', label: 'avg. Page 2 CTR' }
    ],
    milestones: [
      { week: 'W1', title: 'Keyword Research', description: 'Identify high-value target keywords', deliverables: ['Keyword map', 'Content gaps', 'Priority list'] },
      { week: 'W2-4', title: 'Content Creation', description: 'Write optimized blog posts', deliverables: ['Blog posts', 'Internal linking', 'Images'] },
      { week: 'Ongoing', title: 'Publication & Promotion', description: 'Publish and build backlinks', deliverables: ['Publishing', 'Outreach', 'Link building'] },
      { week: 'Monthly', title: 'Reporting', description: 'Track rankings and traffic', deliverables: ['Rank tracking', 'Traffic reports', 'Optimization'] }
    ],
    tools: [
      { icon: '🔍', name: 'Ahrefs/SEMrush', description: 'Keyword research' },
      { icon: '✍️', name: 'AI Writers', description: 'Content assistance' },
      { icon: '📈', name: 'Search Console', description: 'Performance tracking' },
      { icon: '🔗', name: 'Link Building', description: 'Authority building' }
    ],
    testimonial: {
      quote: 'We went from 500 to 75,000 monthly organic visitors in 12 months. Our blog now generates 40% of our leads.',
      author: 'Mark Stevens',
      role: 'Head of Marketing',
      company: 'CloudTech Solutions',
      result: { value: '150x', label: 'Traffic growth' }
    }
  },

  // ============================================
  // KLAVIYO FLOWS
  // ============================================
  'klaviyo-flows': {
    painPoints: {
      title: 'Email Marketing Problems',
      items: [
        'Basic email blasts with low engagement',
        'No automated sequences or flows',
        'Missing abandoned cart recovery',
        'Generic messaging to all subscribers',
        'No post-purchase nurturing',
        'Unable to track email revenue'
      ]
    },
    solutions: {
      title: 'Automated Email Revenue Engine',
      items: [
        'Personalized automated flows',
        'Multi-step conversion sequences',
        'Smart abandoned cart recovery',
        'Segmented, targeted messaging',
        'Post-purchase loyalty flows',
        'Full revenue attribution'
      ]
    },
    beforeAfter: {
      before: [
        '15% open rate',
        '1% click rate',
        '5% email revenue share',
        'No automated flows',
        '$0 recovered carts'
      ],
      after: [
        '45% open rate',
        '8% click rate',
        '30% email revenue share',
        '7+ automated flows',
        '$20K+/mo recovered carts'
      ]
    },
    roiMetrics: [
      { value: 30, suffix: '%', label: 'Revenue from Email' },
      { value: 45, suffix: '%', label: 'Open Rate' },
      { value: 20, suffix: 'K', prefix: '$', label: 'Monthly Cart Recovery' },
      { value: 42, suffix: 'x', label: 'Email ROI' }
    ],
    industryStats: [
      { value: 42, suffix: 'x', label: 'avg email ROI' },
      { value: 70, suffix: '%', label: 'carts abandoned' },
      { value: 320, suffix: '%', label: 'more revenue from segments' },
      { value: 6, suffix: 'x', label: 'higher transaction rate' }
    ],
    milestones: [
      { week: 'W1', title: 'Audit & Strategy', description: 'Review current email performance', deliverables: ['Email audit', 'Segment strategy', 'Flow roadmap'] },
      { week: 'W2', title: 'Flow Setup', description: 'Build core automated flows', deliverables: ['Welcome series', 'Abandoned cart', 'Post-purchase'] },
      { week: 'W3', title: 'Advanced Flows', description: 'Add secondary flows', deliverables: ['Browse abandon', 'Winback', 'VIP flows'] },
      { week: 'W4+', title: 'Optimization', description: 'Test and optimize', deliverables: ['A/B testing', 'Segmentation', 'Reporting'] }
    ],
    tools: [
      { icon: '📧', name: 'Klaviyo', description: 'Email platform' },
      { icon: '🔄', name: 'Flow Builder', description: 'Automation design' },
      { icon: '📊', name: 'Analytics', description: 'Revenue tracking' },
      { icon: '🎯', name: 'Segments', description: 'Advanced targeting' }
    ],
    testimonial: {
      quote: 'Email went from 5% to 32% of our total revenue after implementing Klaviyo flows. The abandoned cart flow alone recovers $25K monthly.',
      author: 'Ashley Kim',
      role: 'E-commerce Manager',
      company: 'Urban Threads',
      result: { value: '6x', label: 'Email revenue increase' }
    }
  },

  // ============================================
  // PAID ADS CREATIVE SYSTEM
  // ============================================
  'paid-ads-creative': {
    painPoints: {
      title: 'Paid Ads Struggles',
      items: [
        'High CPAs eating into margins',
        'Ad fatigue killing performance',
        'No creative testing system',
        'Generic ads that blend in',
        'Inconsistent brand presence',
        'Slow creative production'
      ]
    },
    solutions: {
      title: 'High-Performance Ad System',
      items: [
        'Systematic creative testing framework',
        'Fresh ad rotation preventing fatigue',
        'Data-driven creative iteration',
        'Scroll-stopping unique ads',
        'On-brand performance creative',
        'Rapid creative production at scale'
      ]
    },
    beforeAfter: {
      before: [
        '$50+ CPA',
        '0.5% CTR',
        '1.5x ROAS',
        'Same ads for months',
        '1-2 new creatives/month'
      ],
      after: [
        '$18 CPA',
        '2.5% CTR',
        '4.5x ROAS',
        'Weekly fresh creative',
        '20+ new creatives/month'
      ]
    },
    roiMetrics: [
      { value: 64, suffix: '%', label: 'CPA Reduction' },
      { value: 5, suffix: 'x', label: 'CTR Improvement' },
      { value: 3, suffix: 'x', label: 'ROAS Increase' },
      { value: 20, suffix: '+', label: 'Creatives/Month' }
    ],
    industryStats: [
      { value: 80, suffix: '%', label: 'ad spend on creative' },
      { value: 47, suffix: '%', label: 'performance from creative' },
      { value: 2, suffix: 'wk', label: 'avg. creative lifespan' },
      { value: 11, suffix: 'x', label: 'more impact than targeting' }
    ],
    milestones: [
      { week: 'W1', title: 'Creative Audit', description: 'Analyze current ad performance', deliverables: ['Performance review', 'Competitor analysis', 'Creative gaps'] },
      { week: 'W2', title: 'System Setup', description: 'Build creative testing framework', deliverables: ['Testing matrix', 'Templates', 'SOP'] },
      { week: 'W3-4', title: 'Creative Production', description: 'Produce first batch of creatives', deliverables: ['20+ creatives', 'Ad copy', 'Landing pages'] },
      { week: 'Ongoing', title: 'Test & Scale', description: 'Continuous testing and iteration', deliverables: ['Weekly creatives', 'Testing', 'Reporting'] }
    ],
    tools: [
      { icon: '🎬', name: 'Video Production', description: 'UGC and polished' },
      { icon: '📸', name: 'Static Creative', description: 'High-converting images' },
      { icon: '🧪', name: 'Testing Framework', description: 'Systematic iteration' },
      { icon: '📊', name: 'Analytics', description: 'Performance tracking' }
    ],
    testimonial: {
      quote: 'Our CPA dropped from $52 to $17 after implementing the creative system. We now test 30+ creatives monthly and scale winners fast.',
      author: 'Ryan Mitchell',
      role: 'Performance Marketing Lead',
      company: 'DTC Brands Co.',
      result: { value: '-67%', label: 'CPA reduction' }
    }
  },

  // ============================================
  // VIRTUAL ASSISTANCE
  // ============================================
  'virtual-assistance': {
    painPoints: {
      title: 'Admin Overload Problems',
      items: [
        'Founder spending 40% time on admin',
        'Inbox chaos with missed emails',
        'Calendar conflicts and double-bookings',
        'Projects falling through cracks',
        'No systems or documentation',
        'High-cost full-time hire not justified'
      ]
    },
    solutions: {
      title: 'Dedicated Virtual Support',
      items: [
        'Free up founder time for strategy',
        'Zero-inbox email management',
        'Proactive calendar management',
        'Project tracking and follow-up',
        'SOPs and documentation',
        'Flexible hours at fraction of cost'
      ]
    },
    beforeAfter: {
      before: [
        '20+ hrs/week on admin',
        '100+ unread emails',
        '3 missed meetings/month',
        'No project tracking',
        '40% time on low-value tasks'
      ],
      after: [
        '2 hrs/week on admin',
        'Zero-inbox maintained',
        '0 missed meetings',
        'Full project visibility',
        '90% time on high-value work'
      ]
    },
    roiMetrics: [
      { value: 20, suffix: 'hrs', label: 'Saved Weekly' },
      { value: 90, suffix: '%', label: 'Admin Reduction' },
      { value: 0, suffix: '', label: 'Missed Meetings' },
      { value: 3, suffix: 'x', label: 'Productivity Increase' }
    ],
    industryStats: [
      { value: 78, suffix: '%', label: 'executives overwhelmed' },
      { value: 40, suffix: '%', label: 'time on admin tasks' },
      { value: 2, suffix: 'hrs/day', label: 'email time average' },
      { value: 77, suffix: '%', label: 'productivity increase with VA' }
    ],
    milestones: [
      { week: 'W1', title: 'Onboarding', description: 'Learn your systems and preferences', deliverables: ['Access setup', 'Preference doc', 'Priority list'] },
      { week: 'W2', title: 'System Takeover', description: 'Begin managing core tasks', deliverables: ['Email management', 'Calendar', 'Task tracking'] },
      { week: 'W3-4', title: 'Process Building', description: 'Create SOPs and systems', deliverables: ['SOPs', 'Templates', 'Documentation'] },
      { week: 'Ongoing', title: 'Continuous Support', description: 'Daily operational support', deliverables: ['Daily check-ins', 'Weekly reports', 'Proactive support'] }
    ],
    tools: [
      { icon: '📧', name: 'Email Management', description: 'Zero-inbox system' },
      { icon: '📅', name: 'Calendar', description: 'Meeting coordination' },
      { icon: '✅', name: 'Task Management', description: 'Project tracking' },
      { icon: '📝', name: 'Documentation', description: 'SOPs and guides' }
    ],
    testimonial: {
      quote: 'I got 20 hours back every week. My VA handles everything from email to travel to research. Best investment I\'ve made for productivity.',
      author: 'Tom Anderson',
      role: 'Founder & CEO',
      company: 'Venture Studios',
      result: { value: '+20 hrs', label: 'Reclaimed weekly' }
    }
  }
};

// Helper function to get infographics for a service
export const getServiceInfographics = (serviceId) => {
  return serviceInfographicsData[serviceId] || null;
};
