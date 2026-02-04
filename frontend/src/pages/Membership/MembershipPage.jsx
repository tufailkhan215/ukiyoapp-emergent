import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Download, Zap, Users, ArrowRight } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { membershipPlans, shopCategories, getTotalLibraryItems } from '../../data/membershipData';
import PricingCard from './PricingCard';
import CategoryCard from './CategoryCard';

const MembershipPage = () => {
  const totalItems = getTotalLibraryItems();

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
              
              {/* Stats */}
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
                <PricingCard key={plan.id} plan={plan} />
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
              {shopCategories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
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
