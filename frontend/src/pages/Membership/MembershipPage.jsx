import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Download, Zap, Users, ArrowRight, Workflow, GraduationCap, Bot, Layout, Star, Shield, Clock, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';
import PageTransition from '../../components/layout/PageTransition';
import { 
  membershipPlans, 
  shopCategories, 
  getTotalLibraryItems,
  automationTemplates,
  courses,
  aiAgents 
} from '../../data/membershipData';

// Product Preview Card (smaller version)
const ProductPreview = ({ item, type }) => (
  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 group hover:bg-white/[0.04] transition-colors">
    <div className="aspect-video rounded-lg overflow-hidden mb-3 bg-white/5">
      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
    </div>
    <h4 className="text-white font-medium text-sm line-clamp-1">{item.name}</h4>
    <p className="text-white/40 text-xs mt-1">
      {type === 'course' ? (item.price === 0 ? 'Free' : `$${item.price}`) : `$${item.price}`}
    </p>
  </div>
);

// Feature Card
const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
    <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
      <Icon className="w-7 h-7 text-white/60" />
    </div>
    <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
    <p className="text-white/50 text-sm">{description}</p>
  </div>
);

// Pricing Card
const PricingCard = ({ plan }) => (
  <div 
    className={`relative p-8 rounded-2xl border transition-all duration-500 ${
      plan.popular 
        ? 'bg-white/5 border-white/20 md:-mt-8' 
        : 'bg-white/[0.02] border-white/10'
    }`}
  >
    {plan.popular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold uppercase tracking-wider rounded-full">
        Most Popular
      </div>
    )}
    
    <div className="mb-6">
      <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
      <p className="text-white/50 text-sm">{plan.description}</p>
    </div>
    
    <div className="mb-6">
      <div className="flex items-baseline gap-1">
        <span className="text-5xl font-black text-white">${plan.price}</span>
        <span className="text-white/40">/{plan.period}</span>
      </div>
      <p className="text-white/40 text-sm mt-1">{plan.billing}</p>
      {plan.savings && (
        <span className="inline-block mt-2 px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-medium rounded-full">
          {plan.savings}
        </span>
      )}
    </div>
    
    <ul className="space-y-3 mb-8">
      {plan.features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3 text-white/70">
          <Check className="w-5 h-5 text-white/40 flex-shrink-0 mt-0.5" />
          <span className="text-sm">{feature}</span>
        </li>
      ))}
    </ul>
    
    <Link
      to="/contact"
      className={`block w-full py-4 text-center font-semibold rounded-full transition-all duration-300 ${
        plan.popular
          ? 'bg-white text-black hover:bg-gray-200'
          : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
      }`}
    >
      Get Started
    </Link>
  </div>
);

// Category Card
const CategoryCard = ({ category }) => {
  const iconMap = { 'Workflow': Workflow, 'GraduationCap': GraduationCap, 'Bot': Bot, 'Layout': Layout };
  const Icon = iconMap[category.icon] || Sparkles;
  
  return (
    <Link 
      to={`/shop/${category.slug}`}
      className="group block h-full p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{category.name}</h3>
      <p className="text-white/50 text-sm mb-3 line-clamp-2">{category.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-white/40 text-sm">{category.itemCount}+ items</span>
        <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-300" />
      </div>
    </Link>
  );
};

const MembershipPage = () => {
  const totalItems = getTotalLibraryItems();
  
  // Sample products to showcase
  const featuredTemplates = automationTemplates.slice(0, 4);
  const featuredCourses = courses.slice(0, 4);
  const featuredAgents = aiAgents.slice(0, 4);

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="membership-page">
        
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center overflow-hidden pt-24">
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
            <div className="text-center">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
                (Membership)
              </span>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-4">
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/40">
                  UNLIMITED
                </span>
              </h1>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-white/60 via-white/40 to-white/20">
                  DIGITAL ASSETS
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12">
                One subscription. Complete access to our entire library of automation templates, 
                courses, AI agents, and Shopify sections. Buy individually or become a member to download everything.
              </p>
              
              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">{totalItems.templates}+</div>
                  <p className="text-white/40 text-sm">Automation Templates</p>
                  <p className="text-white/30 text-xs mt-1">$99 value each</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">{totalItems.courses}+</div>
                  <p className="text-white/40 text-sm">Courses</p>
                  <p className="text-white/30 text-xs mt-1">Free to $49 each</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">{totalItems.agents}+</div>
                  <p className="text-white/40 text-sm">AI Agents</p>
                  <p className="text-white/30 text-xs mt-1">$99 value each</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                  <div className="text-4xl md:text-5xl font-black text-white mb-1">{totalItems.sections}+</div>
                  <p className="text-white/40 text-sm">Shopify Sections</p>
                  <p className="text-white/30 text-xs mt-1">Ready to install</p>
                </div>
              </div>
              
              {/* Total Value */}
              <div className="inline-block p-6 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20">
                <p className="text-white/60 text-sm mb-1">Total Library Value</p>
                <p className="text-4xl font-black text-emerald-400">$2,500+</p>
                <p className="text-white/40 text-xs mt-1">Included with membership</p>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE PROPOSITION */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                (Why Membership)
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Everything You Need, One Price
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">
                Stop buying assets one at a time. Get unlimited access to our entire library.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard icon={Download} title="Unlimited Downloads" description="Download any asset, anytime. No limits, no extra fees, no restrictions." />
              <FeatureCard icon={Zap} title="Instant Access" description="Start using templates and agents immediately after joining." />
              <FeatureCard icon={Sparkles} title="New Releases" description="Get access to all new content as soon as it drops." />
              <FeatureCard icon={Users} title="Community Access" description="Join our private community of builders and creators." />
            </div>
            
            {/* Additional Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Star className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Premium Quality</h4>
                  <p className="text-white/50 text-sm">Battle-tested by real businesses</p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Cancel Anytime</h4>
                  <p className="text-white/50 text-sm">No contracts, no commitments</p>
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Headphones className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">Priority Support</h4>
                  <p className="text-white/50 text-sm">Direct access to our team</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                (Pricing)
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Choose Your Plan
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">
                All plans include full access to our entire library. Choose the billing cycle that works best for you.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {membershipPlans.map((plan) => (
                <PricingCard key={plan.id} plan={plan} />
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                (Library)
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                What&apos;s Included
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">
                Browse individual products or get unlimited access with membership.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {shopCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT PREVIEWS - Automation Templates */}
        <section className="relative py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">
                  (Featured)
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Automation Templates</h3>
              </div>
              <Link to="/shop/automation-templates" className="text-white/60 hover:text-white text-sm flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featuredTemplates.map((item) => (
                <ProductPreview key={item.id} item={item} type="template" />
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT PREVIEWS - Courses */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">
                  (Featured)
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Courses</h3>
              </div>
              <Link to="/shop/courses" className="text-white/60 hover:text-white text-sm flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featuredCourses.map((item) => (
                <ProductPreview key={item.id} item={item} type="course" />
              ))}
            </div>
          </div>
        </section>

        {/* PRODUCT PREVIEWS - AI Agents */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">
                  (Featured)
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">AI Agents</h3>
              </div>
              <Link to="/shop/ai-agents" className="text-white/60 hover:text-white text-sm flex items-center gap-2">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featuredAgents.map((item) => (
                <ProductPreview key={item.id} item={item} type="agent" />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                (Questions)
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Frequently Asked
              </h2>
            </div>
            
            <div className="space-y-4">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h4 className="text-white font-medium mb-2">How does membership work?</h4>
                <p className="text-white/50 text-sm">Choose a plan (monthly, quarterly, or annual), and you get instant access to download any asset in our library. No limits, no extra fees.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h4 className="text-white font-medium mb-2">Can I download everything at once?</h4>
                <p className="text-white/50 text-sm">Yes! There are no download limits. Download as many assets as you want during your membership.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h4 className="text-white font-medium mb-2">What happens when I cancel?</h4>
                <p className="text-white/50 text-sm">You keep everything you downloaded. You just lose access to new downloads until you resubscribe.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
                <h4 className="text-white font-medium mb-2">Do you add new content?</h4>
                <p className="text-white/50 text-sm">Yes! We add new templates, courses, and agents regularly. Members get instant access to everything new.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Ready to Start Building?
            </h2>
            
            <p className="text-white/50 text-lg mb-8">
              Join hundreds of creators, agencies, and businesses using our library to ship faster.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/shop/automation-templates"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 transition-colors border border-white/10"
              >
                <span>Browse Free Samples</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default MembershipPage;
