import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Sparkles, Download, Zap, Users, ArrowRight, Workflow, GraduationCap, Bot, Layout } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { membershipPlans, shopCategories, getTotalLibraryItems } from '../../data/membershipData';

const MembershipPage = () => {
  const totalItems = getTotalLibraryItems();
  
  const iconMap = {
    'Workflow': Workflow,
    'GraduationCap': GraduationCap,
    'Bot': Bot,
    'Layout': Layout
  };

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
                courses, AI agents, and Shopify sections.
              </p>
              
              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-white mb-1">{totalItems.templates}+</div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Templates</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-white mb-1">{totalItems.courses}+</div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Courses</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-white mb-1">{totalItems.agents}+</div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">AI Agents</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-black text-white mb-1">{totalItems.sections}+</div>
                  <p className="text-white/40 text-xs uppercase tracking-wider">Sections</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VALUE PROPOSITION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                (Why Membership)
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Everything You Need, One Price
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Download className="w-8 h-8 text-white/60" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Unlimited Downloads</h4>
                <p className="text-white/50 text-sm">Download any asset, anytime. No limits.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Zap className="w-8 h-8 text-white/60" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Instant Access</h4>
                <p className="text-white/50 text-sm">Start using templates immediately.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Sparkles className="w-8 h-8 text-white/60" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">New Releases</h4>
                <p className="text-white/50 text-sm">Get access to all new content.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-white/60" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">Community</h4>
                <p className="text-white/50 text-sm">Join our private community.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12 relative z-10">
            <div className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
                (Pricing)
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Choose Your Plan
              </h2>
              <p className="text-white/50 max-w-xl mx-auto">
                All plans include full access to our entire library.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {membershipPlans.map((plan) => (
                <div 
                  key={plan.id}
                  className={`relative p-8 rounded-2xl border transition-all duration-500 ${
                    plan.popular 
                      ? 'bg-white/5 border-white/20 md:-mt-8' 
                      : 'bg-white/[0.02] border-white/10'
                  }`}
                  data-testid={`pricing-card-${plan.id}`}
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
              ))}
            </div>
          </div>
        </section>

        {/* CATEGORIES SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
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
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {shopCategories.map((category) => {
                const Icon = iconMap[category.icon] || Sparkles;
                return (
                  <Link 
                    key={category.id}
                    to={`/shop/${category.slug}`}
                    className="group block h-full p-8 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all duration-500"
                    data-testid={`category-card-${category.id}`}
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2">{category.name}</h3>
                    <p className="text-white/50 text-sm mb-4 line-clamp-2">{category.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-white/40 text-sm">{category.itemCount}+ items</span>
                      <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all duration-300" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="relative py-32 lg:py-40">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 relative z-10 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
              Ready to Start Building?
            </h2>
            
            <p className="text-white/50 text-lg mb-8">
              Join hundreds of creators using our library to ship faster.
            </p>
            
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              data-testid="membership-cta-btn"
            >
              <span>Get Started Today</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default MembershipPage;
