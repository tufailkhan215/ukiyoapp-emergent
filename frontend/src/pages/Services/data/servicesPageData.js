import { Sparkles, Zap, Palette, Globe, Film, TrendingUp } from 'lucide-react';

export const useCases = [
  { icon: '🚀', title: 'Launch Your Startup', description: 'Complete branding, web presence, and growth infrastructure.', services: ['Brand Identity', 'Web Development', 'AI Automation'] },
  { icon: '📈', title: 'Scale Your E-Commerce', description: 'Automate customer acquisition and maximize lifetime value.', services: ['AI Chatbot', 'Email Flows', 'Paid Ads'] },
  { icon: '🎨', title: 'Rebrand & Refresh', description: 'Transform your visual identity for market evolution.', services: ['Brand Strategy', 'Graphic Design', 'Content'] },
  { icon: '🤖', title: 'Automate Operations', description: 'Free up 1000+ hours monthly with intelligent automation.', services: ['AI Agents', 'Process Automation', 'Analytics'] },
  { icon: '📱', title: 'Go Digital-First', description: 'Build engaging web and mobile experiences.', services: ['Web Development', 'Mobile Apps', 'UX Design'] },
  { icon: '🌐', title: 'Dominate Search', description: 'Own your market with SEO-driven content.', services: ['SEO Blog', 'Pinterest SEO', 'Content Calendar'] }
];

export const categories = [
  {
    num: '01', name: 'Brand Strategy', icon: Sparkles,
    description: 'Define your edge and steer your company into the future.',
    image: 'https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&q=80',
    stats: [{ value: '150+', label: 'Brands' }, { value: '3.5x', label: 'ROI' }],
    services: [
      { name: 'Company Agent Builder', path: '/services/company-agent-builder', price: '$2,500', description: 'Build AI agents that embody your brand.', features: ['Brand Voice', 'Multi-Channel'] },
      { name: 'Partnership Engine', path: '/services/partnership-collaboration', price: '$1,500', description: 'Manage strategic partnerships.', features: ['Discovery', 'Negotiation'] }
    ]
  },
  {
    num: '02', name: 'AI Automations', icon: Zap,
    description: 'Streamline operations with intelligent solutions.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    stats: [{ value: '$2k→$100k', label: 'Scaled' }, { value: '1000hrs', label: 'Saved' }],
    services: [
      { name: 'AI Revenue Concierge', path: '/services/ai-revenue-concierge', price: '$1,500', description: 'Website + Instagram DM automation.', features: ['Lead Qualification', 'Cart Recovery'] }
    ]
  },
  {
    num: '03', name: 'Brand Identity', icon: Palette,
    description: 'Stand out visually with distinctive design systems.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
    stats: [{ value: '500+', label: 'Brands' }, { value: '30%', label: 'Engagement' }],
    services: [
      { name: 'Graphic Design & Identity', path: '/services/graphic-design', price: '$3,500', description: 'Complete visual systems.', features: ['Logo System', 'Color Architecture'] }
    ]
  },
  {
    num: '04', name: 'Digital Experience', icon: Globe,
    description: 'Captivate audiences with immersive experiences.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    stats: [{ value: '200+', label: 'Sites' }, { value: '<2s', label: 'Load Time' }],
    services: [
      { name: 'Web Development', path: '/services/web-development', price: '$5,000', description: 'Custom websites that convert.', features: ['Custom Design', 'SEO'] },
      { name: 'Mobile Apps', path: '/services/mobile-app-development', price: '$15,000', description: 'Native and cross-platform apps.', features: ['iOS + Android', 'Push Notifications'] }
    ]
  },
  {
    num: '05', name: 'Content Production', icon: Film,
    description: 'Visual storytelling that resonates.',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
    stats: [{ value: '30+', label: 'Posts/Mo' }, { value: '156%', label: 'Engagement' }],
    services: [
      { name: 'Content Calendar', path: '/services/monthly-content-calendar', price: '$1,200', description: 'Done-for-you content planning.', features: ['Strategy', 'Multi-Platform'] },
      { name: 'Pinterest SEO', path: '/services/pinterest-seo', price: '$800', description: 'Turn Pinterest into traffic.', features: ['Optimization', 'Design'] },
      { name: 'SEO Blog', path: '/services/seo-blog', price: '$1,500', description: 'Content that ranks.', features: ['Keywords', 'Long-form'] }
    ]
  },
  {
    num: '06', name: 'Growth Marketing', icon: TrendingUp,
    description: 'Data-driven strategies for sustainable growth.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    stats: [{ value: '340%', label: 'Growth' }, { value: '98%', label: 'Retention' }],
    services: [
      { name: 'Klaviyo Flows', path: '/services/klaviyo-flows', price: '$1,500', description: 'Email automation that prints money.', features: ['Welcome Series', 'Cart Recovery'] },
      { name: 'Paid Ads Creative', path: '/services/paid-ads-creative', price: '$2,000', description: 'High-converting ad creative.', features: ['Strategy', 'A/B Testing'] },
      { name: 'Virtual Assistance', path: '/services/virtual-assistance', price: '$800', description: 'Dedicated support.', features: ['Admin', 'Email'] }
    ]
  }
];

export const marqueeItems = ['Brand Strategy', 'AI Automation', 'Web Development', 'Content Production', 'Growth Marketing', 'Mobile Apps', 'Email Flows', 'SEO'];
