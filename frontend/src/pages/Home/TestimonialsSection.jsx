import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useSectionContent } from '../../context/PageContentContext';

const defaultTestimonials = [
  {
    name: "Sarah Chen",
    role: "CEO",
    company: "TechVenture AI",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    quote: "Ukiyo transformed our entire digital presence. Their AI automation solutions saved us over $500K annually while dramatically improving customer satisfaction."
  },
  {
    name: "Marcus Williams",
    role: "Founder",
    company: "Luxe Lifestyle",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    quote: "The team at Ukiyo doesn't just deliver—they exceed every expectation. Our brand went from unknown startup to industry leader in just 18 months."
  },
  {
    name: "Emily Rodriguez",
    role: "CMO",
    company: "GreenTech Solutions",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    quote: "Working with Ukiyo was a game-changer. Their strategic approach to content and automation helped us achieve sustainability goals while growing revenue."
  },
  {
    name: "David Park",
    role: "Director of Marketing",
    company: "Urban Eats",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    quote: "Ukiyo's creative vision and execution are unmatched. They turned our local brand into a national phenomenon with their innovative strategies."
  }
];

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  
  // Get CMS content
  const { fields, enabled } = useSectionContent('home', 'testimonials');
  
  const sectionTitle = fields.title || 'What Our Clients Say';
  const testimonials = defaultTestimonials; // Could be extended to pull from CMS

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 400 : -400, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
    exit: (dir) => ({ x: dir < 0 ? 400 : -400, opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } })
  };

  const paginate = (dir) => {
    setDirection(dir);
    setCurrent((prev) => (dir === 1 ? (prev === testimonials.length - 1 ? 0 : prev + 1) : (prev === 0 ? testimonials.length - 1 : prev - 1)));
  };

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 8000);
    return () => clearInterval(timer);
  }, []);
  
  // If section disabled, don't render
  if (enabled === false) return null;

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="relative py-28 lg:py-40 bg-black overflow-hidden" data-testid="testimonials-section">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-5">(What Leaders Say)</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">praise</span>
          </h2>
        </motion.div>

        <div className="relative">
          <button
            onClick={() => paginate(-1)}
            className="absolute -left-2 lg:-left-16 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-card flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-500"
            data-testid="testimonial-prev"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute -right-2 lg:-right-16 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full glass-card flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-500"
            data-testid="testimonial-next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative glass-card p-8 lg:p-14"
              >
                <Quote className="absolute top-8 right-8 w-16 h-16 text-white/[0.05]" />

                <div className="grid lg:grid-cols-4 gap-8 items-center">
                  <div className="relative lg:col-span-1">
                    <div className="aspect-square overflow-hidden max-w-[200px] border border-white/10">
                      <img src={t.image} alt={t.name} className="w-full h-full object-cover grayscale" />
                    </div>
                  </div>

                  <div className="lg:col-span-3">
                    <blockquote className="text-lg lg:text-xl xl:text-2xl text-white font-medium leading-relaxed mb-8">
                      "{t.quote}"
                    </blockquote>
                    <p className="text-white font-semibold">{t.name}</p>
                    <p className="text-white/40 text-sm">{t.role}, {t.company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            <button onClick={() => { setDirection(-1); setCurrent(0); }} className={`h-1 rounded-full transition-all duration-500 ${current === 0 ? 'w-10 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}`} />
            <button onClick={() => { setDirection(current < 1 ? 1 : -1); setCurrent(1); }} className={`h-1 rounded-full transition-all duration-500 ${current === 1 ? 'w-10 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}`} />
            <button onClick={() => { setDirection(current < 2 ? 1 : -1); setCurrent(2); }} className={`h-1 rounded-full transition-all duration-500 ${current === 2 ? 'w-10 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}`} />
            <button onClick={() => { setDirection(1); setCurrent(3); }} className={`h-1 rounded-full transition-all duration-500 ${current === 3 ? 'w-10 bg-white' : 'w-3 bg-white/20 hover:bg-white/40'}`} />
          </div>

          <div className="absolute bottom-0 right-0 text-sm text-white/30">
            <span className="text-white font-medium">{String(current + 1).padStart(2, '0')}</span>
            <span className="mx-2">—</span>
            <span>{String(testimonials.length).padStart(2, '0')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
