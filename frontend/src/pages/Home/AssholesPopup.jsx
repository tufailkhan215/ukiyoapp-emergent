import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { X, Heart, Zap, Users, ThumbsUp, Ban, Sparkles, ArrowRight, Check, Mail } from 'lucide-react';

const AssholesPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);
  const [step, setStep] = useState(1); // 1 = intro, 2 = email capture, 3 = success
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > 0.7 && !hasShown) {
      setIsVisible(true);
      setHasShown(true);
    }
  });

  const handleClose = () => {
    setIsVisible(false);
  };

  const handleYes = () => {
    setStep(2);
  };

  const handleNo = () => {
    setIsVisible(false);
  };

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    
    // Send email notification via mailto
    const subject = encodeURIComponent('New Community Signup - Ukiyo Productions');
    const body = encodeURIComponent(
      `New signup from the "Are You An Asshole?" popup:\n\n` +
      `Email: ${email}\n\n` +
      `This person confirmed they are a good human and wants to join the community!`
    );
    
    // Open mailto in background
    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:hello.ukiyoprod@gmail.com?subject=${subject}&body=${body}`;
    mailtoLink.target = '_blank';
    mailtoLink.click();
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setStep(3);
    // Auto close after success
    setTimeout(() => setIsVisible(false), 3000);
  };

  const qualities = [
    { icon: Heart, text: "Respect everyone's time", color: "text-red-500" },
    { icon: Users, text: "Communicate openly & honestly", color: "text-blue-500" },
    { icon: ThumbsUp, text: "Pay on time, every time", color: "text-green-500" },
    { icon: Zap, text: "Trust the process", color: "text-yellow-500" },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl">
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/5 flex items-center justify-center text-black/40 hover:text-black hover:bg-black/10 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: -100 }}
                  >
                    {/* Header */}
                    <div className="relative bg-black text-white p-8 pb-12 text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center"
                      >
                        <Ban className="w-10 h-10 text-red-400" />
                      </motion.div>
                      
                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-3xl md:text-4xl font-black mb-2"
                      >
                        WE DON'T WORK WITH
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400"
                      >
                        ASSHOLES
                      </motion.p>
                      
                      <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"/>
                      </svg>
                    </div>

                    {/* Content */}
                    <div className="p-8 pt-4">
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-center text-black/60 mb-8"
                      >
                        Life's too short for bad vibes. We only partner with people who share our values:
                      </motion.p>

                      <div className="grid grid-cols-2 gap-4 mb-8">
                        {qualities.map((quality, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            className="flex items-center gap-3 p-4 bg-[#fafafa] rounded-xl border border-black/5"
                          >
                            <div className={`w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center ${quality.color}`}>
                              <quality.icon className="w-5 h-5" />
                            </div>
                            <span className="text-black font-medium text-sm">{quality.text}</span>
                          </motion.div>
                        ))}
                      </div>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 }}
                        className="text-center"
                      >
                        <p className="text-black/50 text-sm mb-6">
                          Are you a <span className="font-bold text-black">good human</span> who wants to build something amazing?
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleYes}
                            className="px-8 py-4 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2"
                          >
                            <Sparkles className="w-5 h-5" />
                            Hell Yeah, Let's Go!
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleNo}
                            className="px-8 py-4 border border-black/20 text-black/60 rounded-full font-medium hover:bg-black/5 transition-colors"
                          >
                            I need to reconsider my life choices
                          </motion.button>
                        </div>
                      </motion.div>
                    </div>

                    <div className="h-2 bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400" />
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    className="p-8"
                  >
                    <div className="text-center mb-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-20 h-20 mx-auto mb-6 rounded-full bg-black flex items-center justify-center"
                      >
                        <Mail className="w-10 h-10 text-white" />
                      </motion.div>
                      
                      <h3 className="text-2xl md:text-3xl font-black text-black mb-3">
                        Welcome to the Fam! 🎉
                      </h3>
                      <p className="text-black/60">
                        Drop your email and we'll send you exclusive insights, early access to our best content, and some fire resources.
                      </p>
                    </div>

                    <form onSubmit={handleSubmitEmail} className="max-w-md mx-auto">
                      <div className="relative mb-6">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="your@email.com"
                          required
                          className="w-full px-6 py-4 rounded-full border-2 border-black/10 focus:border-black/30 focus:outline-none text-black text-center text-lg transition-colors"
                        />
                      </div>
                      
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                        className="w-full py-4 bg-black text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <>
                            <motion.div
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                            />
                            Joining...
                          </>
                        ) : (
                          <>
                            Join the Movement
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </motion.button>
                      
                      <p className="text-center text-black/40 text-xs mt-4">
                        No spam, ever. Unsubscribe anytime.
                      </p>
                    </form>
                    
                    <div className="mt-8 pt-6 border-t border-black/10">
                      <p className="text-center text-black/40 text-sm">
                        <span className="font-semibold text-black">4,200+</span> good humans already in the community
                      </p>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', damping: 10 }}
                      className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500 flex items-center justify-center"
                    >
                      <Check className="w-12 h-12 text-white" />
                    </motion.div>
                    
                    <h3 className="text-3xl font-black text-black mb-3">
                      You're In! 🚀
                    </h3>
                    <p className="text-black/60 mb-4">
                      Check your inbox for a welcome gift from us.
                    </p>
                    <p className="text-black/40 text-sm">
                      Get ready to build something legendary together.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AssholesPopup;
