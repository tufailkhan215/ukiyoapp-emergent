import React, { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Check, Calculator, DollarSign, Sparkles, Zap, ArrowRight } from 'lucide-react';

const ServiceBundleSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20%' });
  const [monthlyRevenue, setMonthlyRevenue] = useState(50000);
  const [selectedServices, setSelectedServices] = useState([]);

  const services = [
    { id: 'ai-chatbot', name: 'AI Revenue Concierge Chatbot', price: 15000, desc: 'Captures leads 24/7, converts DMs to sales', roiBoost: 35 },
    { id: 'brand-identity', name: 'Complete Brand Identity System', price: 25000, desc: 'Logo, colors, typography, guidelines', roiBoost: 20 },
    { id: 'website', name: 'High-Converting Website', price: 35000, desc: 'Custom design, SEO optimized', roiBoost: 25 },
    { id: 'email-flows', name: 'Email Automation Flows', price: 12000, desc: 'Welcome, abandoned cart, win-back', roiBoost: 25 },
    { id: 'content-strategy', name: 'Content Strategy + Calendar', price: 8000, desc: '90-day content plan with templates', roiBoost: 15 },
    { id: 'strategy-sessions', name: '1:1 Strategy Sessions', price: 5000, desc: 'Monthly calls with our strategists', roiBoost: 10 }
  ];

  const toggleService = (id) => {
    setSelectedServices(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const selectAll = () => {
    if (selectedServices.length === services.length) {
      setSelectedServices([]);
    } else {
      setSelectedServices(services.map(s => s.id));
    }
  };

  const discountPercentage = useMemo(() => {
    const count = selectedServices.length;
    if (count <= 1) return 0;
    if (count === 2) return 20;
    if (count === 3) return 35;
    if (count === 4) return 50;
    if (count === 5) return 60;
    return 70;
  }, [selectedServices.length]);

  const selectedServiceData = services.filter(s => selectedServices.includes(s.id));
  const totalValue = selectedServiceData.reduce((sum, s) => sum + s.price, 0);
  const discountAmount = Math.round(totalValue * (discountPercentage / 100));
  const finalPrice = totalValue - discountAmount;
  const totalRoiBoost = selectedServiceData.reduce((sum, s) => sum + s.roiBoost, 0);
  const potentialIncrease = Math.round(monthlyRevenue * (totalRoiBoost / 100));

  return (
    <section ref={ref} className="relative py-28 lg:py-40 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      {/* Marble background effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-[150px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-white/[0.015] blur-[120px]" />
      </div>
      
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">(Build Your Bundle)</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Pick Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Power Stack</span>
          </h2>
          <p className="text-lg text-white/50 max-w-2xl mx-auto mb-8">
            Select the services you need. The more you bundle, the more you save—up to <span className="text-white font-bold">70% OFF!</span>
          </p>
          
          {/* Discount indicators */}
          <div className="flex justify-center gap-2 flex-wrap">
            {[2, 3, 4, 5, 6].map((num) => {
              const disc = num === 2 ? 20 : num === 3 ? 35 : num === 4 ? 50 : num === 5 ? 60 : 70;
              const isActive = selectedServices.length >= num;
              return (
                <div 
                  key={num}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    isActive 
                      ? 'bg-green-500 text-white' 
                      : 'bg-white/[0.03] text-white/40 border border-white/10'
                  }`}
                >
                  {num} services = {disc}% off
                </div>
              );
            })}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Service Selector */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Select Services</h3>
              <button
                onClick={selectAll}
                className="text-sm text-white/50 hover:text-white underline underline-offset-4 transition-colors"
              >
                {selectedServices.length === services.length ? 'Deselect All' : 'Select All (70% OFF!)'}
              </button>
            </div>
            
            <div className="space-y-3">
              {services.map((service, index) => {
                const isSelected = selectedServices.includes(service.id);
                return (
                  <motion.button
                    key={service.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    onClick={() => toggleService(service.id)}
                    className={`w-full flex items-center justify-between p-5 border rounded-xl transition-all duration-300 ${
                      isSelected 
                        ? 'border-white/30 bg-white/[0.05]' 
                        : 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                        isSelected ? 'bg-white' : 'bg-white/10'
                      }`}>
                        {isSelected && <Check className="w-4 h-4 text-black" />}
                      </div>
                      <div className="text-left">
                        <p className={`font-semibold transition-colors ${isSelected ? 'text-white' : 'text-white/70'}`}>
                          {service.name}
                        </p>
                        <p className="text-white/40 text-sm">{service.desc}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${isSelected ? 'text-white' : 'text-white/50'}`}>
                        ${service.price.toLocaleString()}
                      </p>
                      <p className="text-green-400 text-xs">+{service.roiBoost}% ROI</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Pricing Summary & ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="lg:sticky lg:top-32"
          >
            {/* Pricing Summary */}
            <div className="bg-white/[0.02] border border-white/[0.05] p-8 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-white/60" />
                <h3 className="text-2xl font-bold text-white">Your Bundle</h3>
              </div>
              
              {selectedServices.length === 0 ? (
                <p className="text-white/40 text-center py-8">Select services to build your bundle</p>
              ) : (
                <>
                  <div className="space-y-3 mb-6">
                    {selectedServiceData.map(service => (
                      <div key={service.id} className="flex justify-between text-sm">
                        <span className="text-white/60">{service.name}</span>
                        <span className="text-white/40">${service.price.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-white/10 pt-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-white/60">Subtotal:</span>
                      <span className="text-white/40 line-through">${totalValue.toLocaleString()}</span>
                    </div>
                    
                    {discountPercentage > 0 && (
                      <div className="flex justify-between">
                        <span className="text-green-400 font-medium">Bundle Discount ({discountPercentage}%):</span>
                        <span className="text-green-400 font-bold">-${discountAmount.toLocaleString()}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between items-center pt-4 border-t border-white/10">
                      <span className="text-white font-semibold text-lg">Your Investment:</span>
                      <div className="text-right">
                        <span className="text-4xl font-bold text-white">${finalPrice.toLocaleString()}</span>
                        {discountPercentage > 0 && (
                          <p className="text-green-400 text-sm font-medium">You save ${discountAmount.toLocaleString()}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* ROI Calculator */}
            {selectedServices.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white text-black p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Calculator className="w-6 h-6 text-black/60" />
                  <h3 className="text-xl font-bold">ROI Calculator</h3>
                </div>
                
                <div className="mb-6">
                  <label className="text-black/60 text-sm block mb-2">Your Current Monthly Revenue</label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
                    <input
                      type="number"
                      value={monthlyRevenue}
                      onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                      className="w-full bg-black/5 border border-black/10 rounded-lg px-12 py-4 text-black text-2xl font-semibold focus:outline-none focus:border-black/30"
                    />
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <p className="text-black/40 text-xs uppercase tracking-wider">Selected Services ROI Boost</p>
                  {selectedServiceData.map(service => (
                    <div key={service.id} className="flex justify-between p-3 bg-black/5 rounded">
                      <span className="text-black/60 text-sm">{service.name}</span>
                      <span className="text-black font-medium">+{service.roiBoost}%</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-black/10 pt-6">
                  <div className="flex justify-between items-center">
                    <span className="text-black/60">Potential Monthly Increase:</span>
                    <span className="text-3xl font-bold text-green-600">+${potentialIncrease.toLocaleString()}</span>
                  </div>
                  <p className="text-black/30 text-sm mt-2">Total ROI boost: +{totalRoiBoost}%</p>
                </div>

                <a href="https://tidycal.com/salesautomateiq" target="_blank" rel="noopener noreferrer" className="block mt-6">
                  <button className="w-full py-4 bg-black text-white rounded-lg font-bold text-lg hover:bg-black/80 transition-colors flex items-center justify-center gap-2">
                    Lock In This Bundle
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </a>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceBundleSection;
