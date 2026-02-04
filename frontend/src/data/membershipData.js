// Ukiyo Productions - Membership & Shop Data
// Digital assets library with pricing

export const membershipPlans = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 100,
    period: 'month',
    billing: 'Billed monthly',
    description: 'Perfect for trying out our library',
    features: [
      'Access to all Automation Templates',
      'Access to all Courses',
      'Access to all AI Agents',
      'Access to all Shopify Sections',
      'Unlimited downloads',
      'New releases included',
      'Cancel anytime'
    ],
    popular: false
  },
  {
    id: 'quarterly',
    name: 'Quarterly',
    price: 350,
    period: 'quarter',
    billing: 'Billed every 3 months',
    description: 'Most popular choice',
    savings: 'Save $50',
    features: [
      'Everything in Monthly',
      'Priority support',
      'Early access to new releases',
      'Quarterly strategy call',
      'Community access'
    ],
    popular: true
  },
  {
    id: 'annual',
    name: 'Annual',
    price: 1200,
    period: 'year',
    billing: 'Billed annually',
    description: 'Best value for committed builders',
    savings: 'Save $600',
    features: [
      'Everything in Quarterly',
      '1-on-1 onboarding session',
      'Custom template requests',
      'Lifetime updates guarantee',
      'VIP Discord channel'
    ],
    popular: false
  }
];

export const shopCategories = [
  {
    id: 'automation-templates',
    name: 'Automation Templates',
    slug: 'automation-templates',
    description: 'Pre-built automation systems for Make.com. Download once, open START_HERE, and start generating assets today.',
    icon: 'Workflow',
    color: 'from-blue-500 to-cyan-500',
    itemCount: 8,
    featured: true
  },
  {
    id: 'courses',
    name: 'Courses',
    slug: 'courses',
    description: 'Practical, on-demand courses with structured learning paths. Learn proven frameworks and skills you can apply immediately.',
    icon: 'GraduationCap',
    color: 'from-purple-500 to-pink-500',
    itemCount: 15,
    featured: true
  },
  {
    id: 'ai-agents',
    name: 'AI Agents',
    slug: 'ai-agents',
    description: 'Purpose-built agents focused on doing one thing really well. Click once, get clear results—no setup required.',
    icon: 'Bot',
    color: 'from-emerald-500 to-teal-500',
    itemCount: 10,
    featured: true
  },
  {
    id: 'shopify-sections',
    name: 'Shopify Sections',
    slug: 'shopify-sections',
    description: 'Ready-to-install Shopify sections built for real storefront needs. Download and add them to your theme fast.',
    icon: 'Layout',
    color: 'from-orange-500 to-red-500',
    itemCount: 100,
    featured: true
  }
];

export const automationTemplates = [
  {
    id: 'work-productivity',
    name: 'Work and Personal Productivity Automation Templates',
    slug: 'work-productivity',
    price: 99,
    category: 'Automation Templates',
    description: 'Automate your daily workflows with pre-built Make.com templates for task management, scheduling, and personal productivity.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
    features: [
      'Task automation workflows',
      'Calendar sync automations',
      'Email processing templates',
      'Notion integration flows',
      'Time tracking automation'
    ],
    includes: ['10+ Make.com blueprints', 'START_HERE guide', 'Video walkthrough', 'Notion templates']
  },
  {
    id: 'ai-avatar-bot',
    name: 'Ultimate AI Avatar Bot Template',
    slug: 'ai-avatar-bot',
    price: 99,
    category: 'Automation Templates',
    description: 'Create AI-powered avatar videos at scale. Generate talking head videos for marketing, education, and content.',
    image: 'https://images.unsplash.com/photo-1535303311164-664fc9ec6532?w=800&q=80',
    features: [
      'AI avatar video generation',
      'Script-to-video automation',
      'Multi-language support',
      'Brand voice customization',
      'Batch video creation'
    ],
    includes: ['5 Make.com blueprints', 'Avatar setup guide', 'Script templates', 'API integration docs']
  },
  {
    id: 'twitter-automation',
    name: 'Twitter Automation Templates',
    slug: 'twitter-automation',
    price: 99,
    category: 'Automation Templates',
    description: 'Automate your Twitter presence with intelligent posting, engagement tracking, and content scheduling.',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80',
    features: [
      'Automated tweet scheduling',
      'Engagement tracking',
      'Thread automation',
      'Analytics dashboards',
      'Follower management'
    ],
    includes: ['8 Make.com blueprints', 'Content calendar', 'Engagement scripts', 'Analytics templates']
  },
  {
    id: 'social-news-bot',
    name: 'Social Assistant News Bot Template',
    slug: 'social-news-bot',
    price: 99,
    category: 'Automation Templates',
    description: 'Stay ahead of trends with automated news monitoring and social sharing across platforms.',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80',
    features: [
      'RSS feed monitoring',
      'News aggregation',
      'Auto-posting workflows',
      'Trend detection',
      'Multi-platform sharing'
    ],
    includes: ['6 Make.com blueprints', 'Feed setup guide', 'Posting templates', 'Trend tracking']
  },
  {
    id: 'blueprint-architect',
    name: 'Blueprint Automation Architect',
    slug: 'blueprint-architect',
    price: 99,
    category: 'Automation Templates',
    description: 'Framework for designing and planning complex automation workflows from scratch.',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80',
    features: [
      'Workflow design framework',
      'Architecture templates',
      'Planning documents',
      'Best practices guide',
      'Scalability patterns'
    ],
    includes: ['Planning templates', 'Architecture diagrams', 'Decision frameworks', 'Implementation guides']
  },
  {
    id: 'linkedin-automation',
    name: 'LinkedIn Automation Templates',
    slug: 'linkedin-automation',
    price: 99,
    category: 'Automation Templates',
    description: 'Professional LinkedIn automation for content posting, connection management, and lead generation.',
    image: 'https://images.unsplash.com/photo-1611944212129-29977ae1398c?w=800&q=80',
    features: [
      'Post scheduling',
      'Connection automation',
      'Lead tracking',
      'Engagement workflows',
      'Profile analytics'
    ],
    includes: ['7 Make.com blueprints', 'LinkedIn strategy guide', 'Content templates', 'Lead scoring']
  },
  {
    id: 'email-automations',
    name: 'Email Marketing Automation Templates',
    slug: 'email-automations',
    price: 99,
    category: 'Automation Templates',
    description: 'Complete email marketing automation system with sequences, segmentation, and analytics.',
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&q=80',
    features: [
      'Email sequences',
      'Segmentation workflows',
      'A/B testing automation',
      'Analytics tracking',
      'List management'
    ],
    includes: ['12 Make.com blueprints', 'Email templates', 'Segmentation guide', 'Analytics dashboard']
  },
  {
    id: 'content-blog',
    name: 'Content Blog Automation Templates',
    slug: 'content-blog',
    price: 99,
    category: 'Automation Templates',
    description: 'Automate your blog content pipeline from ideation to publication and promotion.',
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80',
    features: [
      'Content ideation',
      'Writing assistance',
      'SEO optimization',
      'Auto-publishing',
      'Social promotion'
    ],
    includes: ['9 Make.com blueprints', 'Content calendar', 'SEO checklist', 'Promotion workflows']
  }
];

export const courses = [
  {
    id: 'runway-gen3',
    name: 'Runway Gen-3 for High-Performance Video Ads',
    slug: 'runway-gen3',
    price: 0,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Master Runway Gen-3 video generation and create photorealistic AI video ads that look intentional—not random.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
    outcomes: [
      'Create professional AI video ads',
      'Master motion control techniques',
      'Build repeatable workflows',
      'Understand text-to-video prompts'
    ],
    modules: ['Introduction to Gen-3', 'Prompt Engineering', 'Motion Control', 'Creative Iteration', 'Final Production']
  },
  {
    id: 'prompt-engineering',
    name: 'Prompt Engineering & Compositing for Photorealistic AI Images',
    slug: 'prompt-engineering',
    price: 49,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Stop getting "AI-looking" results. Learn prompt engineering for realistic AI images plus practical compositing.',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    outcomes: [
      'Write effective prompts',
      'Create believable outputs',
      'Master compositing techniques',
      'Avoid common AI artifacts'
    ],
    modules: ['Prompt Fundamentals', 'Realism Techniques', 'Compositing Basics', 'Advanced Workflows']
  },
  {
    id: 'photoshop-generative',
    name: 'Photoshop Generative Fill & Expand',
    slug: 'photoshop-generative',
    price: 49,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Learn Photoshop Generative Fill to remove objects, replace with text prompts, and AI expand canvas.',
    image: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=800&q=80',
    outcomes: [
      'Remove objects seamlessly',
      'Replace elements with AI',
      'Expand canvas intelligently',
      'Create brand-safe edits'
    ],
    modules: ['Generative Fill Basics', 'Object Removal', 'Prompt Replacement', 'Canvas Expansion']
  },
  {
    id: 'nano-banana-pro',
    name: 'Nano Banana Pro (Gemini 3): Consistent AI Portraits',
    slug: 'nano-banana-pro',
    price: 49,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Get production-ready with Nano Banana Pro for modern brand visuals with consistent, repeatable results.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    outcomes: [
      'Generate consistent portraits',
      'Build repeatable prompts',
      'Master iterative editing',
      'Create brand variations'
    ],
    modules: ['Platform Setup', 'Consistency Techniques', 'Brand Customization', 'Batch Production']
  },
  {
    id: 'commercial-safe-ai',
    name: 'Commercially Safe AI: Team SOPs & Quality Control',
    slug: 'commercial-safe-ai',
    price: 49,
    category: 'Scaling & Growth',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Turn AI experimentation into a repeatable team system that holds up under brand and legal scrutiny.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
    outcomes: [
      'Build team SOPs',
      'Ensure content credentials',
      'Implement quality control',
      'Navigate legal considerations'
    ],
    modules: ['SOP Foundations', 'Content Credentials', 'Quality Workflows', 'Team Training']
  },
  {
    id: 'canva-magic-studio',
    name: 'Canva Magic Studio & Brand Kit',
    slug: 'canva-magic-studio',
    price: 49,
    category: 'Marketing & Brand',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Complete Canva system with Magic Studio AI suite and Brand Kit for consistent team visuals.',
    image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&q=80',
    outcomes: [
      'Master Magic Studio',
      'Set up Brand Kit',
      'Create template systems',
      'Enable team consistency'
    ],
    modules: ['Magic Studio Overview', 'Brand Kit Setup', 'Template Creation', 'Team Workflows']
  },
  {
    id: 'canva-magic-design',
    name: 'Canva Magic Design & Magic Write',
    slug: 'canva-magic-design',
    price: 49,
    category: 'Marketing & Brand',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Create more content in less time with Canva Magic Write for captions and Magic Design for templates.',
    image: 'https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=800&q=80',
    outcomes: [
      'Generate AI captions',
      'Create video storyboards',
      'Build template variations',
      'Automate content creation'
    ],
    modules: ['Magic Write Essentials', 'Caption Generation', 'Magic Design Workflows', 'Storyboard Creation']
  },
  {
    id: 'bulk-create-resize',
    name: 'Bulk Create & Smart Resize',
    slug: 'bulk-create-resize',
    price: 49,
    category: 'Marketing & Brand',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Scale your content with bulk creation and AI resizing for multi-channel social and video.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    outcomes: [
      'Bulk create social posts',
      'Automate variants',
      'Master AI resizing',
      'Multi-platform publishing'
    ],
    modules: ['Bulk Creation Setup', 'Variant Automation', 'Smart Resize Tools', 'Publishing Workflows']
  },
  {
    id: 'ai-upscaling',
    name: 'AI Upscaling & Batch Workflow: Topaz Photo AI',
    slug: 'ai-upscaling',
    price: 49,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Make small images usable again with AI upscaling 6x-8x using Topaz Photo AI batch workflows.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
    outcomes: [
      'Upscale images 6x-8x',
      'Build batch workflows',
      'Maintain quality consistency',
      'Process large image sets'
    ],
    modules: ['Topaz Setup', 'Upscaling Techniques', 'Batch Processing', 'Quality Control']
  },
  {
    id: 'ai-sharpening',
    name: 'AI Sharpening & Face Recovery: Topaz Photo AI',
    slug: 'ai-sharpening',
    price: 49,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Fix soft images and recover faces with AI sharpening and face recovery techniques.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    outcomes: [
      'Sharpen soft images',
      'Recover face details',
      'Fix motion blur',
      'Enhance portrait quality'
    ],
    modules: ['Sharpening Fundamentals', 'Face Recovery', 'Motion Blur Fix', 'Portrait Enhancement']
  },
  {
    id: 'opus-clip',
    name: 'OpusClip: Long-Form to Shorts Automation',
    slug: 'opus-clip',
    price: 49,
    category: 'Content Creation & Visual Media',
    level: 'All Level',
    duration: '1+ hours',
    description: 'Transform long-form content into viral shorts with AI-powered clip selection and editing.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
    outcomes: [
      'Extract viral moments',
      'Add hooks and captions',
      'Build publish loops',
      'Optimize for platforms'
    ],
    modules: ['OpusClip Setup', 'Clip Selection', 'Caption & Hook Creation', 'Publishing Automation']
  }
];

export const aiAgents = [
  {
    id: 'customer-support',
    name: 'Brand Customer Support Specialist',
    slug: 'customer-support',
    price: 99,
    category: 'AI Agents',
    description: 'Customer experience and response framework for handling support inquiries with brand voice consistency.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
    capabilities: [
      'Brand voice responses',
      'Ticket categorization',
      'Escalation workflows',
      'FAQ generation',
      'Sentiment analysis'
    ],
    useCases: ['Customer support', 'Help desk', 'Community management', 'Review responses']
  },
  {
    id: 'grant-writing',
    name: 'Nonprofit Fundraising & Grant-Writing Strategist',
    slug: 'grant-writing',
    price: 99,
    category: 'AI Agents',
    description: 'Fundraising and proposal planning framework for nonprofit organizations seeking grants.',
    image: 'https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=800&q=80',
    capabilities: [
      'Grant research',
      'Proposal drafting',
      'Budget planning',
      'Impact storytelling',
      'Deadline tracking'
    ],
    useCases: ['Grant applications', 'Fundraising campaigns', 'Donor communications', 'Impact reports']
  },
  {
    id: 'ecommerce-optimizer',
    name: 'E-Commerce Listing Conversion Optimizer',
    slug: 'ecommerce-optimizer',
    price: 99,
    category: 'AI Agents',
    description: 'Product listing and conversion framework for optimizing e-commerce product pages.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    capabilities: [
      'Title optimization',
      'Description writing',
      'Keyword research',
      'A/B test suggestions',
      'Competitor analysis'
    ],
    useCases: ['Amazon listings', 'Shopify products', 'Etsy optimization', 'Marketplace listings']
  },
  {
    id: 'lead-scraping',
    name: 'Lead Scraping & Sales Intelligence Architect',
    slug: 'lead-scraping',
    price: 99,
    category: 'AI Agents',
    description: 'Lead research and sales intelligence framework for building targeted prospect lists.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    capabilities: [
      'Lead list building',
      'Account research',
      'Contact enrichment',
      'ICP matching',
      'Data validation'
    ],
    useCases: ['Sales prospecting', 'Account research', 'Market mapping', 'Competitor intelligence']
  },
  {
    id: 'sdr-outreach',
    name: 'SDR Outreach Agent',
    slug: 'sdr-outreach',
    price: 99,
    category: 'AI Agents',
    description: 'Sales outreach and messaging framework for cold outreach sequences and follow-ups.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
    capabilities: [
      'Cold email sequences',
      'LinkedIn messages',
      'Follow-up cadences',
      'Personalization at scale',
      'Response handling'
    ],
    useCases: ['Cold outreach', 'LinkedIn messaging', 'Email sequences', 'Meeting booking']
  },
  {
    id: 'course-architect',
    name: 'Course Architect Pro',
    slug: 'course-architect',
    price: 99,
    category: 'AI Agents',
    description: 'Structured course planning and curriculum framework for building educational content.',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80',
    capabilities: [
      'Curriculum design',
      'Module structuring',
      'Learning objectives',
      'Assessment creation',
      'Content outlines'
    ],
    useCases: ['Online courses', 'Training programs', 'Workshops', 'Educational content']
  },
  {
    id: 'ads-agent',
    name: 'Ukiyo Ads Agent',
    slug: 'ads-agent',
    price: 99,
    category: 'AI Agents',
    description: 'Ad concept and creative planning framework for developing advertising campaigns.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
    capabilities: [
      'Ad angle creation',
      'Creative briefs',
      'Copy variations',
      'Target audience analysis',
      'Campaign structure'
    ],
    useCases: ['Facebook ads', 'Google ads', 'Display campaigns', 'Social advertising']
  },
  {
    id: 'seo-strategist',
    name: 'SEO Blog Strategist',
    slug: 'seo-strategist',
    price: 99,
    category: 'AI Agents',
    description: 'Search-driven content planning and writing framework for SEO blog strategies.',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80',
    capabilities: [
      'Keyword research',
      'Content briefs',
      'SEO outlines',
      'Competitor analysis',
      'Topic clustering'
    ],
    useCases: ['Blog strategy', 'Content planning', 'SEO optimization', 'Editorial calendars']
  },
  {
    id: 'nano-banana-prompter',
    name: 'Nano Banana Master Prompter',
    slug: 'nano-banana-prompter',
    price: 99,
    category: 'AI Agents',
    description: 'Creative prompt systems for consistent visual output with Nano Banana/Gemini.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80',
    capabilities: [
      'Prompt templates',
      'Style consistency',
      'Brand alignment',
      'Batch generation',
      'Quality scoring'
    ],
    useCases: ['Brand visuals', 'Marketing images', 'Social content', 'Product mockups']
  },
  {
    id: 'mj-prompter',
    name: 'MJ Master Prompter',
    slug: 'mj-prompter',
    price: 99,
    category: 'AI Agents',
    description: 'Advanced prompt control for Midjourney image generation with consistent results.',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    capabilities: [
      'MJ prompt engineering',
      'Style parameters',
      'Aspect ratios',
      'Version control',
      'Upscale workflows'
    ],
    useCases: ['Midjourney prompts', 'AI art creation', 'Brand imagery', 'Creative concepts']
  }
];

export const shopifySections = {
  hero: [
    { id: 'hero-text-overlay', name: 'HERO TEXT OVERLAY IMAGE', pattern: 'Asymmetrical hero layout with offset positioning', intent: 'Create immediate impact, drive action' },
    { id: 'hero-stacked-media', name: 'HERO STACKED MEDIA', pattern: 'Asymmetrical hero with stacked media', intent: 'Create visual depth, establish premium feel' },
    { id: 'hero-split-diagonal', name: 'HERO SPLIT DIAGONAL', pattern: 'Asymmetrical hero with diagonal split', intent: 'Create visual interest, modern feel' },
    { id: 'hero-side-image', name: 'HERO SIDE IMAGE', pattern: 'Asymmetrical split hero layout', intent: 'Create immediate impact, brand presence' },
    { id: 'hero-minimal-text', name: 'HERO MINIMAL TEXT', pattern: 'Minimal hero with strong typography', intent: 'Create focused impact, elegant presence' },
    { id: 'hero-minimal-dark', name: 'HERO MINIMAL DARK', pattern: 'Asymmetrical hero with dark theme', intent: 'Sophisticated impact, premium feel' },
    { id: 'hero-layered', name: 'Hero Layered Asymmetrical', pattern: 'Left-aligned text with right-side visual offset', intent: 'Lead generation, brand immersion' },
    { id: 'hero-social-proof', name: 'HERO WITH SOCIAL PROOF', pattern: 'Asymmetrical hero with social proof', intent: 'Create trust, establish credibility' },
    { id: 'hero-floating', name: 'HERO WITH FLOATING ELEMENTS', pattern: 'Asymmetrical hero with floating elements', intent: 'Dynamic visual interest, brand presence' },
    { id: 'hero-badge', name: 'HERO WITH BADGE', pattern: 'Asymmetrical hero with badge emphasis', intent: 'Immediate impact, brand presence' },
    { id: 'hero-visual-depth', name: 'HERO VISUAL DEPTH', pattern: 'Asymmetrical hero with layered elements', intent: 'Visual impact, premium feel' },
    { id: 'hero-interactive', name: 'HERO INTERACTIVE', pattern: 'Asymmetrical hero with interactive elements', intent: 'Immediate engagement, brand presence' },
    { id: 'hero-carousel', name: 'HERO IMAGE CAROUSEL', pattern: 'Asymmetrical hero with image carousel', intent: 'Visual interest, brand presence' },
    { id: 'hero-gradient', name: 'HERO GRADIENT OVERLAY', pattern: 'Asymmetrical hero with gradient overlay', intent: 'Visual depth, brand presence' },
    { id: 'hero-full-video', name: 'HERO FULL WIDTH VIDEO', pattern: 'Asymmetrical hero with video background', intent: 'Immersive experience, brand presence' },
    { id: 'hero-editorial', name: 'HERO EDITORIAL SPLIT', pattern: 'Vertical split with text overlay', intent: 'Brand storytelling, premium positioning' },
    { id: 'hero-dynamic', name: 'HERO DYNAMIC ENTRANCE', pattern: 'Asymmetrical hero with dynamic entrance', intent: 'Immediate impact, brand presence' },
    { id: 'hero-dual-cta', name: 'HERO DUAL CTA', pattern: 'Asymmetrical hero with dual CTA', intent: 'Multiple action paths, conversions' },
    { id: 'hero-content-fusion', name: 'HERO CONTENT FUSION', pattern: 'Asymmetrical hero with fused content', intent: 'Seamless experience, brand presence' },
    { id: 'hero-spotlight', name: 'HERO CENTERED SPOTLIGHT', pattern: 'Centered hero with spotlight effect', intent: 'Create focal point, drive action' },
    { id: 'hero-bold-type', name: 'HERO BOLD TYPOGRAPHY', pattern: 'Asymmetrical hero with bold typography', intent: 'Immediate impact, brand presence' },
    { id: 'hero-blur', name: 'HERO BLUR EFFECT', pattern: 'Asymmetrical hero with blur effect', intent: 'Visual interest, premium feel' },
    { id: 'hero-animated-gradient', name: 'HERO ANIMATED GRADIENT', pattern: 'Asymmetrical hero with animated gradient', intent: 'Dynamic impact, modern feel' },
    { id: 'hero-angled', name: 'HERO ANGLED SECTION', pattern: 'Asymmetrical hero with angled sections', intent: 'Visual interest, modern feel' },
    { id: 'hero-advanced-layering', name: 'HERO ADVANCED LAYERING', pattern: 'Asymmetrical hero with multiple layers', intent: 'Visual complexity, premium feel' }
  ],
  cta: [
    { id: 'cta-testimonial', name: 'CTA WITH TESTIMONIAL', pattern: 'Asymmetrical split layout with testimonial', intent: 'Build trust while driving action' },
    { id: 'cta-form', name: 'CTA WITH FORM', pattern: 'Asymmetrical form CTA layout', intent: 'Capture leads, drive signups' },
    { id: 'cta-video-trigger', name: 'CTA VIDEO TRIGGER', pattern: 'Asymmetrical video CTA layout', intent: 'Trigger CTA after video' },
    { id: 'cta-urgency', name: 'CTA URGENCY BADGE', pattern: 'Asymmetrical badge layout', intent: 'Create urgency, immediate action' },
    { id: 'cta-strategic', name: 'CTA STRATEGIC PLACEMENT', pattern: 'Asymmetrical strategic CTA', intent: 'Maximum visibility, drive action' },
    { id: 'cta-sticky-footer', name: 'CTA STICKY FOOTER', pattern: 'Sticky footer with high contrast', intent: 'Maintain persistent visibility' },
    { id: 'cta-slide-popup', name: 'CTA SLIDE-IN POPUP', pattern: 'Slide-in modal with high contrast', intent: 'Capture attention, reduce exit' },
    { id: 'cta-quiz', name: 'CTA QUIZ LAUNCH', pattern: 'Asymmetrical quiz CTA layout', intent: 'Launch quiz, increase engagement' },
    { id: 'cta-premium', name: 'CTA PREMIUM PROMPT', pattern: 'Asymmetrical premium CTA layout', intent: 'Premium feel, high-value actions' },
    { id: 'cta-offer-box', name: 'CTA OFFER BOX', pattern: 'Asymmetrical offer box layout', intent: 'Highlight offers, create urgency' },
    { id: 'cta-multi-step', name: 'CTA MULTI-STEP FLOW', pattern: 'Asymmetrical multi-step CTA', intent: 'Guide users through steps' },
    { id: 'cta-minimal', name: 'CTA MINIMAL BUTTON', pattern: 'Asymmetrical minimal layout', intent: 'Clear action without overwhelming' },
    { id: 'cta-limited-time', name: 'CTA LIMITED TIME OFFER', pattern: 'Asymmetrical offer with countdown', intent: 'Create urgency, immediate action' },
    { id: 'cta-countdown', name: 'CTA COUNTDOWN TIMER', pattern: 'Asymmetrical CTA with countdown', intent: 'Create urgency, increase conversions' },
    { id: 'cta-contact-modal', name: 'CTA CONTACT MODAL', pattern: 'Asymmetrical modal CTA', intent: 'Open contact modal, reduce friction' },
    { id: 'cta-before-after', name: 'CTA BEFORE-AFTER TRIGGER', pattern: 'Asymmetrical before/after CTA', intent: 'Show transformation, create desire' },
    { id: 'cta-banner', name: 'CTA BANNER', pattern: 'Asymmetrical banner with high contrast', intent: 'Drive immediate action, create urgency' },
    { id: 'cta-action-trigger', name: 'CTA ACTION TRIGGER', pattern: 'Asymmetrical interactive CTA', intent: 'Trigger action through interaction' },
    { id: 'cta-abandoned-cart', name: 'CTA ABANDONED CART RECOVERY', pattern: 'Asymmetrical recovery CTA', intent: 'Recover abandoned carts' }
  ],
  media: [
    { id: 'media-video-player', name: 'MEDIA VIDEO PLAYER', pattern: 'Asymmetrical layout with advanced video player', intent: 'Showcase video content, drive engagement' },
    { id: 'media-interactive', name: 'MEDIA INTERACTIVE SHOWCASE', pattern: 'Asymmetrical interactive showcase with hover', intent: 'Create engaging interactive experience' },
    { id: 'media-zoom', name: 'MEDIA ZOOM EFFECT', pattern: 'Asymmetrical media grid with zoom', intent: 'Engaging visual experience, showcase details' },
    { id: 'media-visual-exp', name: 'MEDIA VISUAL EXPERIENCE', pattern: 'Asymmetrical visual experience immersive', intent: 'Create immersive visual experience' },
    { id: 'media-video-gallery', name: 'MEDIA VIDEO GALLERY', pattern: 'Asymmetrical video grid with overlay', intent: 'Video engagement, storytelling' },
    { id: 'media-tutorial', name: 'MEDIA TUTORIAL VIDEO', pattern: 'Asymmetrical layout with chapter navigation', intent: 'Educate users, drive engagement' },
    { id: 'media-svg-animation', name: 'MEDIA SVG ANIMATION', pattern: 'Asymmetrical layout with animated SVG', intent: 'Showcase animated content' },
    { id: 'media-product-video', name: 'MEDIA PRODUCT VIDEO', pattern: 'Asymmetrical layout with product video', intent: 'Showcase products, drive sales' },
    { id: 'media-parallax', name: 'MEDIA PARALLAX IMAGES', pattern: 'Asymmetrical media with parallax scrolling', intent: 'Create immersive visual experience' },
    { id: 'media-lottie', name: 'MEDIA LOTTIE ANIMATION', pattern: 'Asymmetrical layout with Lottie animation', intent: 'Showcase animated content' },
    { id: 'media-lightbox', name: 'MEDIA LIGHTBOX GRID', pattern: 'Asymmetrical masonry with lightbox overlay', intent: 'Visual storytelling, engagement' },
    { id: 'media-map', name: 'MEDIA INTERACTIVE MAP', pattern: 'Asymmetrical layout with interactive map', intent: 'Showcase locations, directions' },
    { id: 'media-infographic', name: 'MEDIA INFOGRAPHIC INTERACTIVE', pattern: 'Asymmetrical layout with infographic', intent: 'Present data visually, educate' },
    { id: 'media-immersive', name: 'MEDIA IMMERSIVE VIEWER', pattern: 'Asymmetrical immersive viewer full-screen', intent: 'Create immersive media experience' },
    { id: 'media-image-gallery', name: 'MEDIA IMAGE GALLERY', pattern: 'Asymmetrical masonry with hover zoom', intent: 'Product discovery, storytelling' },
    { id: 'media-comparison', name: 'MEDIA IMAGE COMPARISON', pattern: 'Asymmetrical image comparison slider', intent: 'Showcase transformations' },
    { id: 'media-gif', name: 'MEDIA GIF DISPLAY', pattern: 'Asymmetrical layout with GIF controls', intent: 'Showcase animated content' },
    { id: 'media-carousel', name: 'MEDIA CAROUSEL SLIDER', pattern: 'Horizontal carousel with smooth transitions', intent: 'Showcase multiple images, galleries' },
    { id: 'media-dynamic', name: 'MEDIA DYNAMIC DISPLAY', pattern: 'Asymmetrical dynamic with transitions', intent: 'Create engaging media showcase' },
    { id: 'media-before-after', name: 'MEDIA BEFORE AFTER SLIDER', pattern: 'Asymmetrical before/after slider', intent: 'Showcase transformations' },
    { id: 'media-animated-icons', name: 'MEDIA ANIMATED ICONS', pattern: 'Asymmetrical layout with animated icons', intent: 'Showcase features, enhance UX' },
    { id: 'media-advanced-gallery', name: 'MEDIA ADVANCED GALLERY', pattern: 'Asymmetrical gallery with filtering', intent: 'Organized media showcase' },
    { id: 'media-360', name: 'MEDIA 360 VIEWER', pattern: 'Asymmetrical layout with 360-degree viewer', intent: 'Showcase products from all angles' }
  ],
  collection: [
    { id: 'collection-grid-elite', name: 'COLLECTION GRID DISPLAY ELITE', pattern: 'Editorial product grid with premium styling', intent: 'Premium product presentation' },
    { id: 'collection-filter', name: 'COLLECTION FILTER SIDEBAR', pattern: 'Split layout with sidebar filters', intent: 'Enable product filtering, navigation' },
    { id: 'collection-featured', name: 'COLLECTION FEATURED ITEMS', pattern: 'Asymmetrical split with editorial spacing', intent: 'Showcase featured products' },
    { id: 'collection-curated', name: 'COLLECTION CURATED PICKS', pattern: 'Asymmetrical product grid editorial', intent: 'Showcase curated selection' },
    { id: 'collection-comparison', name: 'COLLECTION COMPARISON TOOL', pattern: 'Comparison table with editorial spacing', intent: 'Enable product comparison' },
    { id: 'collection-tabs', name: 'COLLECTION CATEGORY TABS', pattern: 'Tabbed interface with asymmetrical grid', intent: 'Enable category exploration' },
    { id: 'collection-carousel', name: 'COLLECTION CAROUSEL PRODUCTS', pattern: 'Horizontal scrolling carousel', intent: 'Showcase multiple products' },
    { id: 'collection-advanced-filter', name: 'COLLECTION ADVANCED FILTER', pattern: 'Editorial grid with advanced filter panel', intent: 'Enable advanced filtering' },
    { id: 'collection-bestsellers', name: 'COLLECTION BESTSELLERS HIGHLIGHT', pattern: 'Asymmetrical grid with editorial spacing', intent: 'Showcase popular products' }
  ],
  content: [
    { id: 'content-image-text', name: 'CONTENT IMAGE WITH TEXT', pattern: 'Split layout with image and text', intent: 'Present information with visual support' },
    { id: 'content-features', name: 'CONTENT FEATURES GRID', pattern: 'Grid layout with feature cards', intent: 'Showcase product features' },
    { id: 'content-testimonials', name: 'CONTENT TESTIMONIALS', pattern: 'Carousel or grid with customer reviews', intent: 'Build trust and social proof' },
    { id: 'content-faq', name: 'CONTENT FAQ ACCORDION', pattern: 'Expandable accordion layout', intent: 'Answer common questions' },
    { id: 'content-timeline', name: 'CONTENT TIMELINE', pattern: 'Vertical timeline layout', intent: 'Show process or history' },
    { id: 'content-stats', name: 'CONTENT STATS COUNTER', pattern: 'Grid with animated counters', intent: 'Showcase achievements' },
    { id: 'content-team', name: 'CONTENT TEAM GRID', pattern: 'Grid layout with team member cards', intent: 'Introduce team members' },
    { id: 'content-blog', name: 'CONTENT BLOG POSTS', pattern: 'Grid or list of blog articles', intent: 'Drive content engagement' },
    { id: 'content-pricing', name: 'CONTENT PRICING TABLE', pattern: 'Comparative pricing cards', intent: 'Present pricing options' },
    { id: 'content-newsletter', name: 'CONTENT NEWSLETTER SIGNUP', pattern: 'Form with compelling copy', intent: 'Capture email subscribers' }
  ]
};

// Helper functions
export const getAllAutomationTemplates = () => automationTemplates;
export const getAllCourses = () => courses;
export const getAllAiAgents = () => aiAgents;
export const getShopifyCategories = () => Object.keys(shopifySections);
export const getShopifySectionsByCategory = (category) => shopifySections[category] || [];
export const getMembershipPlans = () => membershipPlans;
export const getShopCategories = () => shopCategories;

// Flatten shopifySections into array with proper structure for display
export const getAllShopifySections = () => {
  const allSections = [];
  const categoryLabels = {
    hero: 'Hero Section',
    cta: 'CTA Section',
    media: 'Media Section',
    collection: 'Collection Section',
    content: 'Content Section'
  };
  
  // Different Unsplash images for variety
  const images = [
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1547658719-da2b51169166?w=400&h=300&fit=crop'
  ];
  
  let index = 0;
  Object.entries(shopifySections).forEach(([category, sections]) => {
    sections.forEach((section) => {
      allSections.push({
        ...section,
        slug: section.id, // Use id as slug for consistency
        type: categoryLabels[category] || category,
        category: category,
        price: 29,
        image: images[index % images.length],
        description: section.intent,
        features: [section.pattern, 'Shopify 2.0 Compatible', 'No Code Required', 'Fully Customizable']
      });
      index++;
    });
  });
  
  return allSections;
};

// Get total items count for membership value display
export const getTotalLibraryItems = () => {
  const templates = automationTemplates.length;
  const coursesCount = courses.length;
  const agents = aiAgents.length;
  const sections = Object.values(shopifySections).reduce((acc, arr) => acc + arr.length, 0);
  return { templates, courses: coursesCount, agents, sections, total: templates + coursesCount + agents + sections };
};
