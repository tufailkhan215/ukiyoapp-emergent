// Comprehensive Use Case Data for All Services
// Each use case has unique icon, illustration, description, benefits, stats, and CTA

export const useCaseDatabase = {
  // ============ AI & AUTOMATION USE CASES ============
  'Customer Support Automation': {
    icon: 'headset',
    title: 'Customer Support Automation',
    tagline: 'Never Miss a Customer Question Again',
    description: 'Deploy AI-powered support that handles inquiries instantly, 24/7. Reduce response times from hours to seconds while maintaining the personal touch customers expect.',
    illustration: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
    benefits: [
      { text: '95% Faster Response', stat: '2s avg' },
      { text: 'Handle 10x Volume', stat: '∞ capacity' },
      { text: '24/7 Availability', stat: 'Always on' },
      { text: 'Seamless Handoff', stat: '<30s escalate' }
    ],
    result: { stat: '40%', text: 'reduction in support costs within 60 days' },
    cta: 'Automate Your Support'
  },
  
  'Sales Lead Qualification': {
    icon: 'target',
    title: 'Sales Lead Qualification',
    tagline: 'Only Talk to Ready-to-Buy Prospects',
    description: 'AI qualifies every lead before they reach your sales team. Ask the right questions, score intent, and deliver hot prospects directly to your pipeline.',
    illustration: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    benefits: [
      { text: '3x Qualified Leads', stat: '+200%' },
      { text: 'Instant Scoring', stat: 'Real-time' },
      { text: 'Smart Questions', stat: 'AI-driven' },
      { text: 'CRM Integration', stat: 'Auto-sync' }
    ],
    result: { stat: '25%', text: 'increase in average deal size with pre-qualified leads' },
    cta: 'Qualify Leads Automatically'
  },
  
  'Product Recommendations': {
    icon: 'sparkles',
    title: 'Product Recommendations',
    tagline: 'Show Customers Exactly What They Want',
    description: 'AI analyzes browsing behavior, purchase history, and preferences to surface perfect product suggestions that convert browsers into buyers.',
    illustration: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    benefits: [
      { text: '35% Higher AOV', stat: '+$47 avg' },
      { text: 'Personalized UX', stat: '1:1 targeting' },
      { text: 'Cross-sell Engine', stat: '+18% attach' },
      { text: 'Behavior Tracking', stat: '50+ signals' }
    ],
    result: { stat: '28%', text: 'revenue lift from intelligent recommendations' },
    cta: 'Boost Your Revenue'
  },
  
  'Appointment Scheduling': {
    icon: 'calendar',
    title: 'Appointment Scheduling',
    tagline: 'Fill Your Calendar on Autopilot',
    description: 'Let AI handle booking, rescheduling, and reminders. Sync with your calendar, manage time zones, and eliminate no-shows with smart follow-ups.',
    illustration: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80',
    benefits: [
      { text: 'Zero Double-Books', stat: '100% accurate' },
      { text: 'Auto Reminders', stat: '3-touch system' },
      { text: 'Time Zone Smart', stat: 'Global ready' },
      { text: 'Calendar Sync', stat: 'All platforms' }
    ],
    result: { stat: '50%', text: 'reduction in no-shows with automated follow-ups' },
    cta: 'Automate Scheduling'
  },
  
  'FAQ & Knowledge Base': {
    icon: 'book',
    title: 'FAQ & Knowledge Base',
    tagline: 'Instant Answers, Zero Wait Time',
    description: 'Transform your knowledge base into an intelligent assistant. AI understands natural language queries and delivers accurate answers instantly.',
    illustration: 'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?w=600&q=80',
    benefits: [
      { text: '80% Deflection', stat: 'Self-serve' },
      { text: 'Always Accurate', stat: '99.2% precision' },
      { text: 'Learns Daily', stat: 'Auto-improve' },
      { text: 'Multi-Language', stat: '40+ languages' }
    ],
    result: { stat: '30+', text: 'hours reclaimed weekly for your support team' },
    cta: 'Build Smart FAQ'
  },
  
  'Onboarding Assistance': {
    icon: 'rocket',
    title: 'Onboarding Assistance',
    tagline: 'Guide Every Customer to Success',
    description: 'Personalized onboarding flows that adapt to each user. Increase activation, reduce churn, and help customers achieve value faster.',
    illustration: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    benefits: [
      { text: '2x Activation', stat: '+100% speed' },
      { text: 'Custom Journeys', stat: 'Per user' },
      { text: 'Progress Track', stat: 'Real-time' },
      { text: 'Proactive Help', stat: 'Before stuck' }
    ],
    result: { stat: '65%', text: 'improvement in time-to-value for new customers' },
    cta: 'Optimize Onboarding'
  },
  
  'Order Status Updates': {
    icon: 'truck',
    title: 'Order Status Updates',
    tagline: 'Proactive Communication, Happy Customers',
    description: 'Keep customers informed at every step—before they ask. Automatic tracking updates across SMS, email, and chat reduce support tickets by 90%.',
    illustration: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80',
    benefits: [
      { text: '90% Less "Where\'s My Order"', stat: 'Proactive' },
      { text: 'Real-Time Track', stat: 'Live updates' },
      { text: 'Multi-Channel', stat: 'SMS + Email' },
      { text: 'Delay Alerts', stat: 'Auto-notify' }
    ],
    result: { stat: '35%', text: 'increase in CSAT scores with proactive updates' },
    cta: 'Automate Order Updates'
  },
  
  'Feedback Collection': {
    icon: 'message-circle',
    title: 'Feedback Collection',
    tagline: 'Capture Insights at the Perfect Moment',
    description: 'AI-powered surveys that ask the right questions at the right time. Analyze sentiment, detect trends, and turn feedback into actionable insights.',
    illustration: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80',
    benefits: [
      { text: '4x Response Rate', stat: '+300% replies' },
      { text: 'Sentiment AI', stat: 'Emotion detect' },
      { text: 'Trend Alerts', stat: 'Auto-flag' },
      { text: 'Action Items', stat: 'Clear next steps' }
    ],
    result: { stat: '60%', text: 'faster product decisions with real-time insights' },
    cta: 'Start Collecting Feedback'
  },

  // ============ E-COMMERCE USE CASES ============
  'E-commerce Sales': {
    icon: 'shopping-cart',
    title: 'E-commerce Sales',
    tagline: 'Convert Browsers Into Buyers',
    description: 'AI sales assistant that engages visitors, answers product questions, and guides them to purchase—like having your best salesperson on every page.',
    illustration: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    benefits: [
      { text: '35% Conv. Lift', stat: '+$3.50/visitor' },
      { text: 'Product Expert', stat: 'Full catalog' },
      { text: 'Objection Handle', stat: 'AI trained' },
      { text: 'Cart Saver', stat: '22% recovery' }
    ],
    result: { stat: '$2.4M', text: 'additional revenue generated for e-commerce clients' },
    cta: 'Boost Your Sales'
  },

  'Service Booking': {
    icon: 'clock',
    title: 'Service Booking',
    tagline: 'Book Appointments 24/7',
    description: 'Never lose a booking to business hours again. AI handles scheduling requests any time, syncs with your staff calendar, and sends confirmations instantly.',
    illustration: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80',
    benefits: [
      { text: '24/7 Booking', stat: 'Never closed' },
      { text: 'Staff Match', stat: 'Right person' },
      { text: 'Instant Confirm', stat: '<3 seconds' },
      { text: 'Reschedule Easy', stat: 'Self-service' }
    ],
    result: { stat: '45%', text: 'more bookings with always-on scheduling' },
    cta: 'Enable 24/7 Booking'
  },

  'Lead Generation': {
    icon: 'users',
    title: 'Lead Generation',
    tagline: 'Turn Every Visitor Into a Lead',
    description: 'Engage website visitors with intelligent conversations that capture contact info, understand needs, and qualify interest—all automatically.',
    illustration: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    benefits: [
      { text: '5x More Leads', stat: '+400% capture' },
      { text: 'Smart Engage', stat: 'Right timing' },
      { text: 'Intent Signal', stat: 'Hot vs cold' },
      { text: 'Auto Nurture', stat: 'Follow-up' }
    ],
    result: { stat: '340%', text: 'increase in qualified leads for clients' },
    cta: 'Generate More Leads'
  },

  'Customer Support': {
    icon: 'life-buoy',
    title: 'Customer Support',
    tagline: 'Support That Scales With You',
    description: 'Handle thousands of support conversations simultaneously. AI resolves common issues, collects details for complex ones, and ensures no customer waits.',
    illustration: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80',
    benefits: [
      { text: 'Instant Response', stat: '<3s' },
      { text: '∞ Capacity', stat: 'No limits' },
      { text: 'Issue Triage', stat: 'Smart routing' },
      { text: 'Full History', stat: 'Context aware' }
    ],
    result: { stat: '85%', text: 'of inquiries resolved without human intervention' },
    cta: 'Scale Your Support'
  },

  'Product Discovery': {
    icon: 'search',
    title: 'Product Discovery',
    tagline: 'Help Customers Find What They Need',
    description: 'Conversational product finder that understands what customers are looking for—even when they don\'t know exactly. Like a personal shopping assistant.',
    illustration: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    benefits: [
      { text: 'Natural Language', stat: 'Ask anything' },
      { text: 'Smart Match', stat: '95% accuracy' },
      { text: 'Compare Easy', stat: 'Side-by-side' },
      { text: 'Stock Check', stat: 'Real-time' }
    ],
    result: { stat: '23%', text: 'improvement in product page conversions' },
    cta: 'Enable Smart Discovery'
  },

  'Upselling & Cross-selling': {
    icon: 'trending-up',
    title: 'Upselling & Cross-selling',
    tagline: 'Maximize Every Transaction',
    description: 'AI suggests complementary products and upgrades at the perfect moment. Increase order value without feeling pushy—just helpful.',
    illustration: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    benefits: [
      { text: '+28% AOV', stat: 'Per order' },
      { text: 'Context Aware', stat: 'Right timing' },
      { text: 'Bundle Smart', stat: 'Auto-pair' },
      { text: 'A/B Tested', stat: 'Optimized' }
    ],
    result: { stat: '3x', text: 'increase in customer lifetime value' },
    cta: 'Boost Order Values'
  },

  'Appointment Setting': {
    icon: 'calendar-check',
    title: 'Appointment Setting',
    tagline: 'Fill Your Team\'s Calendars',
    description: 'AI qualifies leads and books meetings directly into your team\'s calendars. Skip the back-and-forth emails and get straight to selling.',
    illustration: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=600&q=80',
    benefits: [
      { text: 'Auto-Qualify', stat: 'Before book' },
      { text: 'Calendar Sync', stat: 'Real-time' },
      { text: 'Prep Notes', stat: 'Auto-generated' },
      { text: 'No-Show Reduce', stat: '-50%' }
    ],
    result: { stat: '67%', text: 'more qualified meetings booked per month' },
    cta: 'Book More Meetings'
  },

  'Order Tracking': {
    icon: 'package',
    title: 'Order Tracking',
    tagline: 'Real-Time Visibility for Customers',
    description: 'Instant order status for any customer query. AI fetches tracking info, estimates delivery, and proactively alerts about delays.',
    illustration: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=600&q=80',
    benefits: [
      { text: 'Instant Lookup', stat: '<2s response' },
      { text: 'Carrier Agnostic', stat: 'All providers' },
      { text: 'Delay Predict', stat: 'AI forecast' },
      { text: 'Return Easy', stat: 'Self-service' }
    ],
    result: { stat: '70%', text: 'reduction in "where is my order" tickets' },
    cta: 'Enable Smart Tracking'
  },

  // ============ BRANDING USE CASES ============
  'Brand Launch': {
    icon: 'rocket',
    title: 'Brand Launch',
    tagline: 'Launch With Impact',
    description: 'Complete brand identity system for new ventures. From strategy to visual identity to launch campaign—everything you need to make a memorable entrance.',
    illustration: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    benefits: [
      { text: 'Full Identity', stat: 'Logo to launch' },
      { text: 'Market Position', stat: 'Stand out' },
      { text: 'Launch Ready', stat: '90-day sprint' },
      { text: 'Asset Library', stat: '50+ pieces' }
    ],
    result: { stat: '12x', text: 'average ROI on brand launch investments' },
    cta: 'Launch Your Brand'
  },

  'Rebranding': {
    icon: 'refresh-cw',
    title: 'Rebranding',
    tagline: 'Evolve Without Losing Equity',
    description: 'Strategic refresh that honors your history while positioning for the future. Careful evolution that retains recognition while gaining relevance.',
    illustration: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&q=80',
    benefits: [
      { text: 'Equity Retain', stat: '85% recognition' },
      { text: 'Modern Feel', stat: 'Fresh look' },
      { text: 'Smooth Rollout', stat: 'Phased plan' },
      { text: 'Stakeholder Buy-in', stat: 'Aligned' }
    ],
    result: { stat: '30%', text: 'increase in brand engagement post-rebrand' },
    cta: 'Evolve Your Brand'
  },

  // ============ CONTENT USE CASES ============
  'Social Media Content': {
    icon: 'instagram',
    title: 'Social Media Content',
    tagline: 'Never Run Out of Content Ideas',
    description: 'Strategic content calendar with scroll-stopping posts. Photography, graphics, copy, and scheduling—all handled so you can focus on business.',
    illustration: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&q=80',
    benefits: [
      { text: '30+ Posts/Mo', stat: 'Consistent' },
      { text: 'On-Brand', stat: 'Always aligned' },
      { text: 'Multi-Platform', stat: 'IG, TT, LI, FB' },
      { text: 'Engagement Up', stat: '+156% avg' }
    ],
    result: { stat: '156%', text: 'average increase in engagement rate' },
    cta: 'Get Content Created'
  },

  'Blog & SEO Content': {
    icon: 'file-text',
    title: 'Blog & SEO Content',
    tagline: 'Rank for the Terms That Matter',
    description: 'SEO-optimized long-form content that ranks and converts. Research-backed articles that establish authority and drive organic traffic.',
    illustration: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80',
    benefits: [
      { text: 'Keyword Target', stat: 'Data-driven' },
      { text: 'Authority Build', stat: 'E-E-A-T aligned' },
      { text: 'Traffic Growth', stat: '+200% organic' },
      { text: 'Lead Magnet', stat: 'Conversion ready' }
    ],
    result: { stat: '200%', text: 'increase in organic traffic within 6 months' },
    cta: 'Start Ranking Higher'
  },

  'Video Production': {
    icon: 'video',
    title: 'Video Production',
    tagline: 'Tell Your Story Visually',
    description: 'From concept to final cut. Brand videos, product demos, testimonials, and social content that captures attention and drives action.',
    illustration: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&q=80',
    benefits: [
      { text: 'Full Production', stat: 'End-to-end' },
      { text: 'Multi-Format', stat: 'All platforms' },
      { text: 'Fast Turnaround', stat: '2-week sprint' },
      { text: 'Engagement 10x', stat: 'vs static' }
    ],
    result: { stat: '10x', text: 'more engagement with video content' },
    cta: 'Create Video Content'
  },

  // ============ WEB & MOBILE USE CASES ============
  'E-commerce Website': {
    icon: 'shopping-bag',
    title: 'E-commerce Website',
    tagline: 'Built to Convert and Scale',
    description: 'High-converting e-commerce sites optimized for speed, SEO, and conversions. Shopify, custom builds, and everything in between.',
    illustration: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    benefits: [
      { text: '<2s Load', stat: 'Lightning fast' },
      { text: 'Mobile-First', stat: '70% of traffic' },
      { text: 'SEO Ready', stat: 'Built-in' },
      { text: 'Convert High', stat: '+35% rate' }
    ],
    result: { stat: '35%', text: 'average conversion rate improvement' },
    cta: 'Build Your Store'
  },

  'SaaS Platform': {
    icon: 'layers',
    title: 'SaaS Platform',
    tagline: 'Ship Your Product Faster',
    description: 'Custom web applications built for scale. From MVP to enterprise—we architect and build SaaS products that users love.',
    illustration: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80',
    benefits: [
      { text: 'Scalable Arch', stat: 'Built to grow' },
      { text: 'UX Excellence', stat: 'User-first' },
      { text: 'API-First', stat: 'Integrations' },
      { text: 'CI/CD Ready', stat: 'Ship fast' }
    ],
    result: { stat: '50%', text: 'faster time-to-market vs in-house' },
    cta: 'Build Your Platform'
  },

  'Mobile App': {
    icon: 'smartphone',
    title: 'Mobile App',
    tagline: 'Native Experience, Cross-Platform Code',
    description: 'iOS and Android apps that feel native. React Native development for efficient cross-platform delivery without sacrificing quality.',
    illustration: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80',
    benefits: [
      { text: 'iOS + Android', stat: 'One codebase' },
      { text: 'Native Feel', stat: '60fps smooth' },
      { text: 'Push Notify', stat: 'Engage users' },
      { text: 'Offline Mode', stat: 'Works anywhere' }
    ],
    result: { stat: '4.8', text: 'average app store rating for our builds' },
    cta: 'Build Your App'
  },

  // ============ MARKETING USE CASES ============
  'Email Marketing': {
    icon: 'mail',
    title: 'Email Marketing',
    tagline: 'Emails That Print Money',
    description: 'Automated email flows that nurture leads and drive sales. Welcome series, abandoned carts, win-backs—revenue on autopilot.',
    illustration: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=600&q=80',
    benefits: [
      { text: 'Auto Flows', stat: '7 sequences' },
      { text: '40% Open Rate', stat: 'Industry 2x' },
      { text: 'Revenue Track', stat: 'Clear ROI' },
      { text: 'A/B Tested', stat: 'Optimized' }
    ],
    result: { stat: '42x', text: 'average ROI on email marketing' },
    cta: 'Launch Email Flows'
  },

  'Paid Advertising': {
    icon: 'megaphone',
    title: 'Paid Advertising',
    tagline: 'Ads That Actually Convert',
    description: 'Strategic paid media across Meta, Google, TikTok. Creative that stops scrolls, targeting that finds buyers, and optimization that scales.',
    illustration: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&q=80',
    benefits: [
      { text: 'ROAS 4x+', stat: 'Profitable scale' },
      { text: 'Creative Tests', stat: 'Data-driven' },
      { text: 'Audience Build', stat: 'Lookalikes' },
      { text: 'Daily Optimize', stat: 'Active mgmt' }
    ],
    result: { stat: '4.2x', text: 'average ROAS across client accounts' },
    cta: 'Scale Your Ads'
  },

  'Conversion Optimization': {
    icon: 'trending-up',
    title: 'Conversion Optimization',
    tagline: 'Get More From Your Traffic',
    description: 'Data-driven CRO that finds and fixes conversion leaks. A/B testing, user research, and iterative improvements that compound.',
    illustration: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    benefits: [
      { text: 'A/B Testing', stat: 'Continuous' },
      { text: 'Heat Maps', stat: 'User insight' },
      { text: 'Funnel Fix', stat: 'Plug leaks' },
      { text: 'Revenue Up', stat: 'Guaranteed' }
    ],
    result: { stat: '35%', text: 'average lift in conversion rates' },
    cta: 'Optimize Conversions'
  }
};

// Helper function to get use case data with fallback
export const getUseCaseData = (useCaseName) => {
  return useCaseDatabase[useCaseName] || {
    icon: 'sparkles',
    title: useCaseName,
    tagline: 'Streamline Your Operations',
    description: 'Transform this aspect of your business with intelligent automation that works around the clock.',
    illustration: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
    benefits: [
      { text: 'Efficiency Boost', stat: '+40%' },
      { text: 'Cost Reduction', stat: '-30%' },
      { text: 'Better Experience', stat: '5-star' },
      { text: 'Scalable Solution', stat: 'Unlimited' }
    ],
    result: { stat: '30', text: 'days to see measurable results' },
    cta: 'Get Started Today'
  };
};
