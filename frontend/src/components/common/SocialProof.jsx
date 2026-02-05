import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, Download, Users, TrendingUp, Quote, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { AnimatedCounter } from './CinematicEffects';

// ================== LIVE DOWNLOAD COUNTER ==================
export const LiveDownloadCounter = ({ 
  productName = 'This Product', 
  baseCount = 1247,
  className = '' 
}) => {
  const [count, setCount] = useState(baseCount);
  const [recentDownload, setRecentDownload] = useState(null);
  
  // Simulate occasional downloads
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setCount(prev => prev + 1);
        const names = ['Alex', 'Sarah', 'Mike', 'Emma', 'John', 'Lisa', 'David', 'Amy'];
        const locations = ['New York', 'London', 'Tokyo', 'Sydney', 'Berlin', 'Toronto', 'Paris', 'Dubai'];
        setRecentDownload({
          name: names[Math.floor(Math.random() * names.length)],
          location: locations[Math.floor(Math.random() * locations.length)],
          time: 'Just now'
        });
        
        setTimeout(() => setRecentDownload(null), 4000);
      }
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/10">
        <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
          <Download className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <div className="text-2xl font-bold text-white">
            <AnimatedCounter end={count} suffix="+" duration={2} />
          </div>
          <div className="text-white/50 text-sm">Downloads</div>
        </div>
      </div>
      
      {/* Live notification popup */}
      <AnimatePresence>
        {recentDownload && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="absolute -top-16 left-0 right-0 mx-auto w-max"
          >
            <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 backdrop-blur-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-emerald-300">
                {recentDownload.name} from {recentDownload.location} just downloaded
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ================== TRUST INDICATORS ==================
export const TrustIndicators = ({ className = '' }) => {
  const stats = [
    { value: 2847, suffix: '+', label: 'Happy Customers', icon: Users },
    { value: 15234, suffix: '+', label: 'Downloads', icon: Download },
    { value: 98, suffix: '%', label: 'Satisfaction Rate', icon: TrendingUp },
  ];
  
  return (
    <div className={`flex flex-wrap justify-center gap-8 ${className}`}>
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <stat.icon className="w-5 h-5 text-white/40" />
            <span className="text-2xl font-bold text-white">
              <AnimatedCounter end={stat.value} suffix={stat.suffix} duration={2} />
            </span>
          </div>
          <div className="text-white/40 text-sm">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

// ================== TESTIMONIAL CAROUSEL ==================
export const TestimonialCarousel = ({ testimonials, className = '' }) => {
  const [current, setCurrent] = useState(0);
  
  const defaultTestimonials = testimonials || [
    {
      quote: "This completely transformed how we approach our business. The ROI was immediate and substantial.",
      author: "Sarah Chen",
      role: "Founder",
      company: "TechStart",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      rating: 5
    },
    {
      quote: "Absolutely incredible quality. We've tried many solutions but nothing comes close to this level of polish.",
      author: "Michael Torres",
      role: "Marketing Director",
      company: "GrowthCo",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      rating: 5
    },
    {
      quote: "The automation alone saved us 20+ hours per week. This paid for itself in the first month.",
      author: "Emily Watson",
      role: "Operations Lead",
      company: "ScaleUp",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
      rating: 5
    }
  ];
  
  const next = () => setCurrent((prev) => (prev + 1) % defaultTestimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + defaultTestimonials.length) % defaultTestimonials.length);
  
  useEffect(() => {
    const interval = setInterval(next, 6000);
    return () => clearInterval(interval);
  }, []);
  
  const testimonial = defaultTestimonials[current];
  
  return (
    <div className={`relative ${className}`}>
      <div className="max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <Quote className="w-10 h-10 text-white/20 mx-auto mb-6" />
            
            <p className="text-xl md:text-2xl text-white/90 font-medium leading-relaxed mb-8">
              "{testimonial.quote}"
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <img
                src={testimonial.image}
                alt={testimonial.author}
                className="w-12 h-12 rounded-full object-cover border-2 border-white/10"
              />
              <div className="text-left">
                <div className="font-semibold text-white">{testimonial.author}</div>
                <div className="text-white/50 text-sm">{testimonial.role}, {testimonial.company}</div>
              </div>
            </div>
            
            <div className="flex justify-center gap-1 mt-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* Navigation */}
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2">
            {defaultTestimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === current ? 'bg-white w-6' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={next}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// ================== SOCIAL PROOF BANNER ==================
export const SocialProofBanner = ({ className = '' }) => {
  const [activeProof, setActiveProof] = useState(0);
  const proofs = [
    { icon: Users, text: '2,847+ creators trust us', color: 'text-blue-400' },
    { icon: Star, text: '4.9/5 average rating', color: 'text-amber-400' },
    { icon: Download, text: '15,000+ downloads this month', color: 'text-emerald-400' },
    { icon: TrendingUp, text: '340% avg ROI for customers', color: 'text-purple-400' },
  ];
  
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProof(prev => (prev + 1) % proofs.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className={`overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProof}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="flex items-center justify-center gap-2"
        >
          {React.createElement(proofs[activeProof].icon, {
            className: `w-4 h-4 ${proofs[activeProof].color}`
          })}
          <span className="text-white/70 text-sm">{proofs[activeProof].text}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

// ================== RATING STARS ==================
export const RatingStars = ({ rating = 5, reviews = 127, className = '' }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < rating ? 'text-amber-400 fill-amber-400' : 'text-white/20'}`}
        />
      ))}
    </div>
    <span className="text-white/50 text-sm">({reviews} reviews)</span>
  </div>
);

// ================== FEATURED IN SECTION ==================
export const FeaturedIn = ({ className = '' }) => {
  const brands = ['TechCrunch', 'ProductHunt', 'Forbes', 'Entrepreneur', 'Inc.'];
  
  return (
    <div className={`text-center ${className}`}>
      <p className="text-white/40 text-sm uppercase tracking-wider mb-6">Featured In</p>
      <div className="flex flex-wrap justify-center gap-8 items-center">
        {brands.map((brand, i) => (
          <motion.span
            key={brand}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-xl font-bold text-white/30 hover:text-white/50 transition-colors"
          >
            {brand}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

// ================== COMPACT TESTIMONIAL CARD ==================
export const TestimonialCard = ({ testimonial, className = '' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={`p-6 rounded-2xl bg-white/[0.02] border border-white/10 ${className}`}
  >
    <div className="flex gap-1 mb-4">
      {[...Array(testimonial.rating || 5)].map((_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
      ))}
    </div>
    <p className="text-white/70 text-sm mb-4">"{testimonial.quote}"</p>
    <div className="flex items-center gap-3">
      <img
        src={testimonial.image}
        alt={testimonial.author}
        className="w-10 h-10 rounded-full object-cover"
      />
      <div>
        <div className="text-white text-sm font-medium">{testimonial.author}</div>
        <div className="text-white/40 text-xs">{testimonial.role}</div>
      </div>
    </div>
  </motion.div>
);

export default {
  LiveDownloadCounter,
  TrustIndicators,
  TestimonialCarousel,
  SocialProofBanner,
  RatingStars,
  FeaturedIn,
  TestimonialCard
};
