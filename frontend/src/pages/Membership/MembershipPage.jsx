import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';

const MembershipPage = () => {
  return (
    <PageTransition>
      <main className="bg-black min-h-screen pt-32 pb-20" data-testid="membership-page">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
              (Membership)
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[0.9] mb-8">
              UNLIMITED ACCESS
            </h1>
            <p className="text-lg text-white/50 max-w-xl mx-auto mb-12">
              One subscription. Complete access to automation templates, courses, AI agents, and Shopify sections.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Monthly</h3>
              <div className="text-5xl font-black text-white mb-4">$100</div>
              <p className="text-white/50 text-sm mb-6">Billed monthly</p>
              <Link to="/contact" className="block w-full py-4 text-center bg-white/10 text-white rounded-full font-semibold">
                Get Started
              </Link>
            </div>
            
            <div className="p-8 rounded-2xl bg-white/5 border border-white/20 md:-mt-4">
              <div className="text-xs font-bold text-white/60 uppercase tracking-wider mb-4">Most Popular</div>
              <h3 className="text-2xl font-bold text-white mb-2">Quarterly</h3>
              <div className="text-5xl font-black text-white mb-4">$350</div>
              <p className="text-white/50 text-sm mb-6">Billed every 3 months • Save $50</p>
              <Link to="/contact" className="block w-full py-4 text-center bg-white text-black rounded-full font-semibold">
                Get Started
              </Link>
            </div>
            
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10">
              <h3 className="text-2xl font-bold text-white mb-2">Annual</h3>
              <div className="text-5xl font-black text-white mb-4">$1200</div>
              <p className="text-white/50 text-sm mb-6">Billed annually • Save $600</p>
              <Link to="/contact" className="block w-full py-4 text-center bg-white/10 text-white rounded-full font-semibold">
                Get Started
              </Link>
            </div>
          </div>
          
          <div className="text-center">
            <Link to="/shop/automation-templates" className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold">
              <span>Browse Library</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </main>
    </PageTransition>
  );
};

export default MembershipPage;
