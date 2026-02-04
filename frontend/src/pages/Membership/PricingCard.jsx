import React from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';

const FeatureItem = ({ feature }) => (
  <li className="flex items-start gap-3 text-white/70">
    <Check className="w-5 h-5 text-white/40 flex-shrink-0 mt-0.5" />
    <span className="text-sm">{feature}</span>
  </li>
);

const PricingCard = ({ plan }) => (
  <div 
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
        <FeatureItem key={i} feature={feature} />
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

export default PricingCard;
