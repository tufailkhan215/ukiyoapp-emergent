import React from 'react';
import { CheckCircle, Download, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

const MembershipSuccessPage = () => {
  return (
    <PageTransition>
      <main className="bg-black min-h-screen flex items-center justify-center" data-testid="membership-success-page">
        
        <div className="max-w-[800px] mx-auto px-6 lg:px-12 py-32 text-center">
          {/* Success Icon */}
          <div className="w-24 h-24 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-8">
            <CheckCircle className="w-12 h-12 text-emerald-400" />
          </div>
          
          {/* Heading */}
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">
            (Purchase Complete)
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-6">
            Welcome to the Family
          </h1>
          <p className="text-lg text-white/50 max-w-md mx-auto mb-12">
            Your membership is now active. You have unlimited access to our entire digital asset library.
          </p>
          
          {/* Next Steps */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <Download className="w-8 h-8 text-white/40 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Download Assets</h3>
              <p className="text-white/50 text-sm">Access our full library of templates, courses, agents, and sections.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <Sparkles className="w-8 h-8 text-white/40 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Join Community</h3>
              <p className="text-white/50 text-sm">Connect with other members in our private Discord channel.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <ArrowRight className="w-8 h-8 text-white/40 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Get Support</h3>
              <p className="text-white/50 text-sm">Have questions? Our team is here to help you get started.</p>
            </div>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/shop/automation-templates"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              data-testid="browse-library-btn"
            >
              <span>Browse Library</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-full font-semibold hover:bg-white/20 transition-colors border border-white/10"
            >
              <span>Return Home</span>
            </Link>
          </div>
          
          {/* Support Note */}
          <p className="mt-12 text-white/30 text-sm">
            Need help? Contact us at{' '}
            <a href="mailto:support@ukiyoprod.com" className="text-white/50 hover:text-white transition-colors">
              support@ukiyoprod.com
            </a>
          </p>
        </div>
      </main>
    </PageTransition>
  );
};

export default MembershipSuccessPage;
