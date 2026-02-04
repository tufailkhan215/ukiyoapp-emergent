import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Download, Zap, Users, ArrowRight, Workflow, GraduationCap, Bot, Layout, Star, Shield, Headphones, Sparkles } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { membershipPlans, shopCategories, getTotalLibraryItems, automationTemplates, courses, aiAgents } from '../../data/membershipData';

// Tiny isolated components to avoid babel plugin stack overflow
const ProductCard = ({ item, showFree }) => (
  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
    <div className="aspect-video rounded-lg overflow-hidden mb-3 bg-white/5">
      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
    </div>
    <h4 className="text-white font-medium text-sm line-clamp-1">{item.name}</h4>
    <p className="text-white/40 text-xs mt-1">{showFree && item.price === 0 ? 'Free' : `$${item.price}`}</p>
  </div>
);

const CategoryCard = ({ cat, iconMap }) => {
  const Icon = iconMap[cat.icon] || Workflow;
  return (
    <Link to={cat.link} className="group p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:bg-white/[0.04] transition-all block">
      <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-bold text-white mb-2">{cat.name}</h3>
      <p className="text-white/50 text-sm mb-3 line-clamp-2">{cat.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-white/40 text-sm">{cat.itemCount}+ items</span>
        <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};

const PricingCard = ({ plan }) => (
  <div className={`relative p-8 rounded-2xl border ${plan.highlighted ? 'bg-white/[0.04] border-white/20' : 'bg-white/[0.02] border-white/10'}`}>
    {plan.badge && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold rounded-full">
        {plan.badge}
      </div>
    )}
    <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
    <p className="text-white/50 text-sm mb-6">{plan.description}</p>
    <div className="flex items-baseline gap-1 mb-6">
      <span className="text-4xl font-black text-white">${plan.price}</span>
      <span className="text-white/40">/{plan.period}</span>
    </div>
    <div className="space-y-3 mb-8">
      <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span className="text-white/60 text-sm">{plan.features[0]}</span></div>
      <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span className="text-white/60 text-sm">{plan.features[1]}</span></div>
      <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span className="text-white/60 text-sm">{plan.features[2]}</span></div>
      <div className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400" /><span className="text-white/60 text-sm">{plan.features[3]}</span></div>
    </div>
    <Link to="/contact" className={`block w-full py-3 rounded-full text-center font-semibold transition-all ${plan.highlighted ? 'bg-white text-black hover:bg-gray-200' : 'border border-white/20 text-white hover:bg-white/10'}`}>
      Get Started
    </Link>
  </div>
);

const FaqCard = ({ question, answer }) => (
  <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
    <h4 className="text-white font-medium mb-2">{question}</h4>
    <p className="text-white/50 text-sm">{answer}</p>
  </div>
);

const MembershipPage = () => {
  const totalItems = getTotalLibraryItems();
  const iconMap = { 'Workflow': Workflow, 'GraduationCap': GraduationCap, 'Bot': Bot, 'Layout': Layout };

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid="membership-page">
        
        {/* HERO */}
        <section className="relative min-h-screen flex items-center pt-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-20 text-center">
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Membership)</span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-4">UNLIMITED</h1>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white/40 leading-[0.9] mb-8">DIGITAL ASSETS</h1>
            <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12">
              One subscription. Complete access to automation templates, courses, AI agents, and Shopify sections.
            </p>
            
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="text-4xl font-black text-white mb-1">{totalItems.templates}+</div>
                <p className="text-white/40 text-sm">Templates</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="text-4xl font-black text-white mb-1">{totalItems.courses}+</div>
                <p className="text-white/40 text-sm">Courses</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="text-4xl font-black text-white mb-1">{totalItems.agents}+</div>
                <p className="text-white/40 text-sm">AI Agents</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="text-4xl font-black text-white mb-1">{totalItems.sections}+</div>
                <p className="text-white/40 text-sm">Sections</p>
              </div>
            </div>
            
            <div className="inline-block p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-white/60 text-sm mb-1">Total Library Value</p>
              <p className="text-4xl font-black text-emerald-400">$2,500+</p>
            </div>
          </div>
        </section>

        {/* VALUE PROPS */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Why Membership)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">Everything You Need</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center"><Download className="w-7 h-7 text-white/60" /></div>
                <h4 className="text-lg font-semibold text-white mb-2">Unlimited Downloads</h4>
                <p className="text-white/50 text-sm">No limits, no extra fees</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center"><Zap className="w-7 h-7 text-white/60" /></div>
                <h4 className="text-lg font-semibold text-white mb-2">Instant Access</h4>
                <p className="text-white/50 text-sm">Start using immediately</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center"><Sparkles className="w-7 h-7 text-white/60" /></div>
                <h4 className="text-lg font-semibold text-white mb-2">New Releases</h4>
                <p className="text-white/50 text-sm">Get all new content</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-center">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-white/5 flex items-center justify-center"><Users className="w-7 h-7 text-white/60" /></div>
                <h4 className="text-lg font-semibold text-white mb-2">Community</h4>
                <p className="text-white/50 text-sm">Private Discord access</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <Star className="w-8 h-8 text-yellow-400" />
                <div><h4 className="text-white font-medium">Premium Quality</h4><p className="text-white/50 text-sm">Battle-tested templates</p></div>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <Shield className="w-8 h-8 text-emerald-400" />
                <div><h4 className="text-white font-medium">Cancel Anytime</h4><p className="text-white/50 text-sm">No contracts</p></div>
              </div>
              <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 flex items-center gap-4">
                <Headphones className="w-8 h-8 text-blue-400" />
                <div><h4 className="text-white font-medium">Priority Support</h4><p className="text-white/50 text-sm">Direct team access</p></div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Pricing)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Choose Your Plan</h2>
              <p className="text-white/50 max-w-xl mx-auto">Start with monthly or save with longer commitments.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <PricingCard plan={membershipPlans[0]} />
              <PricingCard plan={membershipPlans[1]} />
              <PricingCard plan={membershipPlans[2]} />
            </div>
          </div>
        </section>

        {/* LIBRARY CATEGORIES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Browse Library)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">What's Included</h2>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <CategoryCard cat={shopCategories[0]} iconMap={iconMap} />
              <CategoryCard cat={shopCategories[1]} iconMap={iconMap} />
              <CategoryCard cat={shopCategories[2]} iconMap={iconMap} />
              <CategoryCard cat={shopCategories[3]} iconMap={iconMap} />
            </div>
          </div>
        </section>

        {/* FEATURED TEMPLATES */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Featured)</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Automation Templates</h3>
              </div>
              <Link to="/shop/automation-templates" className="text-white/60 hover:text-white text-sm flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ProductCard item={automationTemplates[0]} />
              <ProductCard item={automationTemplates[1]} />
              <ProductCard item={automationTemplates[2]} />
              <ProductCard item={automationTemplates[3]} />
            </div>
          </div>
        </section>

        {/* FEATURED COURSES */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Featured)</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">Courses</h3>
              </div>
              <Link to="/shop/courses" className="text-white/60 hover:text-white text-sm flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ProductCard item={courses[0]} showFree />
              <ProductCard item={courses[1]} showFree />
              <ProductCard item={courses[2]} showFree />
              <ProductCard item={courses[3]} showFree />
            </div>
          </div>
        </section>

        {/* FEATURED AGENTS */}
        <section className="relative py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-2">(Featured)</span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">AI Agents</h3>
              </div>
              <Link to="/shop/ai-agents" className="text-white/60 hover:text-white text-sm flex items-center gap-2">View All <ArrowRight className="w-4 h-4" /></Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <ProductCard item={aiAgents[0]} />
              <ProductCard item={aiAgents[1]} />
              <ProductCard item={aiAgents[2]} />
              <ProductCard item={aiAgents[3]} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[800px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-12">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Questions)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked</h2>
            </div>
            <div className="space-y-4">
              <FaqCard question="How does membership work?" answer="Choose a plan and get instant access to download any asset. No limits." />
              <FaqCard question="Can I download everything at once?" answer="Yes! No download limits. Download as many assets as you want." />
              <FaqCard question="What happens when I cancel?" answer="You keep everything downloaded. Just lose access to new downloads." />
              <FaqCard question="Do you add new content?" answer="Yes! We add new templates, courses, and agents regularly." />
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready to Start Building?</h2>
            <p className="text-white/50 text-lg mb-8">Join hundreds of creators using our library to ship faster.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold">
                <span>Get Started Today</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/shop/automation-templates" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold border border-white/10">
                <span>Browse Samples</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default MembershipPage;
