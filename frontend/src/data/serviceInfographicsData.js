// Service Infographics Data
// Educational content, pain points, solutions, and tools for each service

export const serviceInfographics = {
  'company-agent-builder': {
    painPoints: [
      { icon: 'Clock', title: 'Time Drain', stat: '40hrs/week', desc: 'Average time spent on repetitive customer inquiries' },
      { icon: 'Users', title: 'Inconsistent Voice', stat: '67%', desc: 'Of customers notice brand voice inconsistencies' },
      { icon: 'TrendingDown', title: 'Missed Opportunities', stat: '$50K+', desc: 'Lost annually from slow response times' }
    ],
    solutions: [
      { icon: 'Zap', title: '24/7 Availability', result: 'Never miss a customer' },
      { icon: 'MessageSquare', title: 'Consistent Messaging', result: 'Perfect brand voice every time' },
      { icon: 'TrendingUp', title: 'Scale Instantly', result: 'Handle 1000s of conversations' }
    ],
    tools: ['OpenAI', 'Claude', 'Langchain', 'Zapier', 'Make'],
    timeline: [
      { week: 'Week 1', milestone: 'Discovery & Brand Training' },
      { week: 'Week 2', milestone: 'Agent Development' },
      { week: 'Week 3', milestone: 'Testing & Refinement' },
      { week: 'Week 4', milestone: 'Launch & Monitor' }
    ]
  },
  
  'ai-revenue-concierge': {
    painPoints: [
      { icon: 'MessageCircle', title: 'Slow Response', stat: '90%', desc: 'Of leads expect response within 5 minutes' },
      { icon: 'ShoppingCart', title: 'Cart Abandonment', stat: '70%', desc: 'Average e-commerce cart abandonment rate' },
      { icon: 'UserX', title: 'Lead Leakage', stat: '50%', desc: 'Of website visitors leave without engaging' }
    ],
    solutions: [
      { icon: 'Zap', title: 'Instant Response', result: '<3 second response time' },
      { icon: 'Target', title: 'Cart Recovery', result: '35% recovery rate' },
      { icon: 'DollarSign', title: 'Revenue 24/7', result: 'Sales while you sleep' }
    ],
    tools: ['Manychat', 'Instagram API', 'Shopify', 'Gorgias', 'Klaviyo'],
    timeline: [
      { week: 'Week 1', milestone: 'Funnel Audit & Strategy' },
      { week: 'Week 2', milestone: 'Chatbot Development' },
      { week: 'Week 3', milestone: 'Integration & Testing' },
      { week: 'Week 4', milestone: 'Launch & Optimize' }
    ]
  },
  
  'partnership-collaboration': {
    painPoints: [
      { icon: 'Search', title: 'Finding Partners', stat: '80%', desc: 'Of brands struggle to find aligned partners' },
      { icon: 'Handshake', title: 'Negotiation', stat: '60%', desc: 'Of partnership deals fail in negotiation' },
      { icon: 'BarChart', title: 'ROI Tracking', stat: '45%', desc: 'Can\'t accurately measure partnership ROI' }
    ],
    solutions: [
      { icon: 'Target', title: 'AI-Powered Discovery', result: 'Perfect partner matches' },
      { icon: 'FileText', title: 'Expert Negotiation', result: 'Win-win deal structures' },
      { icon: 'TrendingUp', title: 'Performance Tracking', result: 'Clear ROI dashboards' }
    ],
    tools: ['Apollo.io', 'LinkedIn Sales Navigator', 'Notion', 'HubSpot', 'Airtable'],
    timeline: [
      { week: 'Weeks 1-2', milestone: 'Partner Research & Mapping' },
      { week: 'Weeks 3-4', milestone: 'Outreach & Conversations' },
      { week: 'Weeks 5-6', milestone: 'Negotiation & Contracts' },
      { week: 'Ongoing', milestone: 'Relationship Management' }
    ]
  },
  
  'web-development': {
    painPoints: [
      { icon: 'Gauge', title: 'Slow Loading', stat: '53%', desc: 'Abandon sites that take >3 seconds to load' },
      { icon: 'Smartphone', title: 'Not Mobile-First', stat: '60%', desc: 'Of web traffic comes from mobile devices' },
      { icon: 'TrendingDown', title: 'Poor Conversion', stat: '2.35%', desc: 'Average website conversion rate' }
    ],
    solutions: [
      { icon: 'Zap', title: 'Lightning Fast', result: '<2s load time guaranteed' },
      { icon: 'Laptop', title: 'Responsive Design', result: 'Perfect on all devices' },
      { icon: 'Target', title: 'Conversion Focused', result: '35% more leads' }
    ],
    tools: ['React', 'Next.js', 'Shopify', 'Webflow', 'Vercel'],
    timeline: [
      { week: 'Week 1-2', milestone: 'Strategy & Wireframes' },
      { week: 'Week 3-4', milestone: 'Design & Prototyping' },
      { week: 'Week 5-6', milestone: 'Development' },
      { week: 'Week 7-8', milestone: 'Testing & Launch' }
    ]
  },
  
  'mobile-app-development': {
    painPoints: [
      { icon: 'Clock', title: 'Long Development', stat: '6-12mo', desc: 'Average time to build and launch an app' },
      { icon: 'Bug', title: 'Quality Issues', stat: '40%', desc: 'Of apps get 1-star reviews for bugs' },
      { icon: 'DollarSign', title: 'Cost Overruns', stat: '66%', desc: 'Of app projects exceed budget' }
    ],
    solutions: [
      { icon: 'Zap', title: 'Rapid MVP', result: '8-12 week delivery' },
      { icon: 'CheckCircle', title: 'Quality First', result: '4.8★ avg app rating' },
      { icon: 'FileText', title: 'Fixed Pricing', result: 'No surprise costs' }
    ],
    tools: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
    timeline: [
      { week: 'Week 1-2', milestone: 'Discovery & Planning' },
      { week: 'Week 3-6', milestone: 'Design & Prototyping' },
      { week: 'Week 7-12', milestone: 'Development' },
      { week: 'Week 13-14', milestone: 'Testing & App Store' }
    ]
  },
  
  'graphic-design': {
    painPoints: [
      { icon: 'Palette', title: 'Inconsistent Brand', stat: '71%', desc: 'Of consumers confused by inconsistent branding' },
      { icon: 'Clock', title: 'Slow Turnaround', stat: '2-4 weeks', desc: 'Average design agency turnaround' },
      { icon: 'RefreshCw', title: 'Endless Revisions', stat: '5+', desc: 'Average revision rounds needed' }
    ],
    solutions: [
      { icon: 'Book', title: 'Brand Guidelines', result: 'Consistent everywhere' },
      { icon: 'Zap', title: 'Fast Delivery', result: '48-72 hour turnaround' },
      { icon: 'CheckCircle', title: 'First-Time Right', result: '2 revisions max' }
    ],
    tools: ['Figma', 'Adobe Creative Suite', 'Canva Pro', 'Lottie', 'Spline'],
    timeline: [
      { week: 'Week 1', milestone: 'Discovery & Research' },
      { week: 'Week 2-3', milestone: 'Concept Development' },
      { week: 'Week 4-5', milestone: 'Design Execution' },
      { week: 'Week 6', milestone: 'Delivery & Handoff' }
    ]
  },
  
  'monthly-content-calendar': {
    painPoints: [
      { icon: 'Calendar', title: 'No Strategy', stat: '63%', desc: 'Of businesses post without a content plan' },
      { icon: 'Clock', title: 'Time Consuming', stat: '6+ hrs', desc: 'Weekly time spent on content creation' },
      { icon: 'TrendingDown', title: 'Low Engagement', stat: '1-3%', desc: 'Average organic engagement rate' }
    ],
    solutions: [
      { icon: 'Target', title: 'Strategic Planning', result: 'Content that converts' },
      { icon: 'Zap', title: 'Done For You', result: 'Save 20+ hrs/month' },
      { icon: 'TrendingUp', title: 'Boost Engagement', result: '3x average engagement' }
    ],
    tools: ['Later', 'Canva', 'CapCut', 'Notion', 'ChatGPT'],
    timeline: [
      { week: 'Week 1', milestone: 'Strategy & Planning' },
      { week: 'Week 2', milestone: 'Content Creation' },
      { week: 'Week 3', milestone: 'Review & Schedule' },
      { week: 'Week 4', milestone: 'Publish & Analyze' }
    ]
  },
  
  'pinterest-seo': {
    painPoints: [
      { icon: 'Eye', title: 'Low Visibility', stat: '<1%', desc: 'Of pins get significant impressions' },
      { icon: 'Search', title: 'Poor SEO', stat: '80%', desc: 'Of Pinterest users use search to discover' },
      { icon: 'TrendingDown', title: 'Wasted Effort', stat: '90%', desc: 'Of pins never get meaningful traffic' }
    ],
    solutions: [
      { icon: 'TrendingUp', title: 'Viral Pins', result: '500% traffic increase' },
      { icon: 'Search', title: 'SEO Optimized', result: 'Rank in Pinterest search' },
      { icon: 'Clock', title: 'Long-Term Results', result: 'Pins work for years' }
    ],
    tools: ['Tailwind', 'Pinterest Analytics', 'Canva', 'SEMrush', 'Keyword Tool'],
    timeline: [
      { week: 'Week 1', milestone: 'Audit & Keyword Research' },
      { week: 'Week 2', milestone: 'Profile Optimization' },
      { week: 'Week 3-4', milestone: 'Pin Creation & Scheduling' },
      { week: 'Ongoing', milestone: 'Monitor & Optimize' }
    ]
  },
  
  'seo-blog': {
    painPoints: [
      { icon: 'Search', title: 'No Organic Traffic', stat: '75%', desc: 'Of searchers never scroll past page 1' },
      { icon: 'FileText', title: 'Poor Content', stat: '90%', desc: 'Of content gets zero organic traffic' },
      { icon: 'Clock', title: 'Slow Results', stat: '6-12mo', desc: 'Typical time to see SEO results' }
    ],
    solutions: [
      { icon: 'TrendingUp', title: 'Page 1 Rankings', result: 'Targeted keyword success' },
      { icon: 'FileText', title: 'Quality Content', result: 'Expert-written articles' },
      { icon: 'Zap', title: 'Faster Results', result: 'See traction in 90 days' }
    ],
    tools: ['Ahrefs', 'Surfer SEO', 'Clearscope', 'WordPress', 'Yoast'],
    timeline: [
      { week: 'Week 1', milestone: 'Keyword & Topic Research' },
      { week: 'Week 2', milestone: 'Content Outline & Strategy' },
      { week: 'Week 3', milestone: 'Writing & Optimization' },
      { week: 'Week 4', milestone: 'Publish & Promote' }
    ]
  },
  
  'klaviyo-flows': {
    painPoints: [
      { icon: 'Mail', title: 'Low Open Rates', stat: '15-20%', desc: 'Average e-commerce email open rate' },
      { icon: 'ShoppingCart', title: 'Lost Revenue', stat: '$260B', desc: 'Lost annually to cart abandonment' },
      { icon: 'Users', title: 'No Segmentation', stat: '77%', desc: 'Of ROI comes from segmented campaigns' }
    ],
    solutions: [
      { icon: 'TrendingUp', title: 'Higher Opens', result: '40%+ open rates' },
      { icon: 'DollarSign', title: 'Recover Revenue', result: '10-15% cart recovery' },
      { icon: 'Target', title: 'Smart Segments', result: 'Personalized at scale' }
    ],
    tools: ['Klaviyo', 'Shopify', 'Figma', 'Litmus', 'Customer.io'],
    timeline: [
      { week: 'Week 1', milestone: 'Audit & Strategy' },
      { week: 'Week 2', milestone: 'Flow Design & Copy' },
      { week: 'Week 3', milestone: 'Build & Test' },
      { week: 'Week 4', milestone: 'Launch & Monitor' }
    ]
  },
  
  'paid-ads-creative': {
    painPoints: [
      { icon: 'DollarSign', title: 'Wasted Ad Spend', stat: '25%', desc: 'Of ad budgets are wasted on poor creative' },
      { icon: 'Eye', title: 'Ad Fatigue', stat: '2-3 weeks', desc: 'Average creative lifespan before fatigue' },
      { icon: 'TrendingDown', title: 'Poor ROAS', stat: '<2x', desc: 'Average return on ad spend' }
    ],
    solutions: [
      { icon: 'Target', title: 'High-Converting Creative', result: 'Proven ad frameworks' },
      { icon: 'RefreshCw', title: 'Fresh Creative Pipeline', result: 'Never run out of ads' },
      { icon: 'TrendingUp', title: 'Better ROAS', result: '4-8x return on spend' }
    ],
    tools: ['Meta Ads Manager', 'TikTok Ads', 'Google Ads', 'CapCut', 'Figma'],
    timeline: [
      { week: 'Week 1', milestone: 'Account Audit & Strategy' },
      { week: 'Week 2', milestone: 'Creative Development' },
      { week: 'Week 3', milestone: 'Launch & Test' },
      { week: 'Week 4', milestone: 'Optimize & Scale' }
    ]
  },
  
  'virtual-assistance': {
    painPoints: [
      { icon: 'Clock', title: 'No Time', stat: '40%', desc: 'Of entrepreneurs work 50+ hours/week' },
      { icon: 'Brain', title: 'Mental Overload', stat: '73%', desc: 'Report feeling overwhelmed regularly' },
      { icon: 'TrendingDown', title: 'Missed Growth', stat: '60%', desc: 'Can\'t focus on revenue activities' }
    ],
    solutions: [
      { icon: 'CheckCircle', title: 'Task Delegation', result: 'Free up 20+ hrs/week' },
      { icon: 'Brain', title: 'Mental Clarity', result: 'Focus on what matters' },
      { icon: 'TrendingUp', title: 'Revenue Focus', result: 'Grow your business' }
    ],
    tools: ['Notion', 'Slack', 'Asana', 'Calendly', 'Loom'],
    timeline: [
      { week: 'Week 1', milestone: 'Onboarding & Systems Setup' },
      { week: 'Week 2', milestone: 'Task Training & Handoff' },
      { week: 'Week 3-4', milestone: 'Independent Operations' },
      { week: 'Ongoing', milestone: 'Continuous Support' }
    ]
  },
  
  'ai-content-generator': {
    painPoints: [
      { icon: 'Clock', title: 'Content Bottleneck', stat: '4-6 hrs', desc: 'Average time to create one quality post' },
      { icon: 'Calendar', title: 'Inconsistency', stat: '60%', desc: 'Of brands struggle with consistent posting' },
      { icon: 'DollarSign', title: 'High Costs', stat: '$500+', desc: 'Per piece for agency content' }
    ],
    solutions: [
      { icon: 'Zap', title: 'Rapid Creation', result: '10x content speed' },
      { icon: 'Calendar', title: 'Always On', result: 'Never miss a post' },
      { icon: 'DollarSign', title: 'Cost Effective', result: '80% cost reduction' }
    ],
    tools: ['GPT-4', 'Claude', 'Midjourney', 'Make.com', 'Notion AI'],
    timeline: [
      { week: 'Week 1', milestone: 'Brand Voice Training' },
      { week: 'Week 2', milestone: 'Workflow Setup' },
      { week: 'Week 3', milestone: 'Template Creation' },
      { week: 'Week 4', milestone: 'Launch & Optimize' }
    ]
  },
  
  'ai-analytics-dashboard': {
    painPoints: [
      { icon: 'BarChart', title: 'Data Overload', stat: '73%', desc: 'Can\'t make sense of their analytics' },
      { icon: 'Clock', title: 'Manual Reporting', stat: '8+ hrs', desc: 'Spent monthly on manual reports' },
      { icon: 'Target', title: 'Missed Insights', stat: '90%', desc: 'Of actionable insights go unnoticed' }
    ],
    solutions: [
      { icon: 'Brain', title: 'AI-Powered Insights', result: 'Automatic pattern detection' },
      { icon: 'Zap', title: 'Real-Time Dashboards', result: 'Live business intelligence' },
      { icon: 'Target', title: 'Action Recommendations', result: 'Know exactly what to do' }
    ],
    tools: ['Looker', 'Tableau', 'Power BI', 'BigQuery', 'Python'],
    timeline: [
      { week: 'Week 1-2', milestone: 'Data Audit & Mapping' },
      { week: 'Week 3-4', milestone: 'Dashboard Design' },
      { week: 'Week 5-6', milestone: 'Integration & Testing' },
      { week: 'Week 7-8', milestone: 'Launch & Training' }
    ]
  },
  
  'business-plan-creation': {
    painPoints: [
      { icon: 'FileText', title: 'No Clear Plan', stat: '70%', desc: 'Of startups fail due to poor planning' },
      { icon: 'DollarSign', title: 'Funding Rejected', stat: '90%', desc: 'Of funding applications are declined' },
      { icon: 'Target', title: 'Unclear Strategy', stat: '65%', desc: 'Of founders lack clear go-to-market' }
    ],
    solutions: [
      { icon: 'FileText', title: 'Comprehensive Plan', result: 'Investor-ready documents' },
      { icon: 'DollarSign', title: 'Funding Success', result: '3x higher approval rate' },
      { icon: 'Target', title: 'Clear Roadmap', result: 'Actionable 12-month plan' }
    ],
    tools: ['LivePlan', 'Notion', 'Figma', 'Excel', 'Canva'],
    timeline: [
      { week: 'Week 1', milestone: 'Discovery & Research' },
      { week: 'Week 2', milestone: 'Financial Modeling' },
      { week: 'Week 3', milestone: 'Strategy & Writing' },
      { week: 'Week 4', milestone: 'Review & Delivery' }
    ]
  }
};

export default serviceInfographics;
