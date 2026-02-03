import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../../data/mock';

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? 500 : -500, opacity: 0, scale: 0.9 }),
    center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
    exit: (dir) => ({ x: dir < 0 ? 500 : -500, opacity: 0, scale: 0.9, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } })
  };

  const paginate = (dir) => {
    setDirection(dir);
    setCurrent((prev) => (dir === 1 ? (prev === testimonials.length - 1 ? 0 : prev + 1) : (prev === 0 ? testimonials.length - 1 : prev - 1)));
  };

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 8000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[current];

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
            (What Leaders Say)
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Client
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600"> praise</span>
          </h2>
        </motion.div>

        {/* Testimonial */}
        <div className="relative">
          {/* Nav buttons */}
          <button
            onClick={() => paginate(-1)}
            className="absolute -left-4 lg:-left-20 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => paginate(1)}
            className="absolute -right-4 lg:-right-20 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/[0.03] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Card */}
          <div className="overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative bg-white/[0.02] border border-white/[0.05] p-10 lg:p-16"
              >
                <Quote className="absolute top-10 right-10 w-20 h-20 text-white/[0.03]" />

                <div className="grid lg:grid-cols-4 gap-10 items-center">
                  {/* Image */}
                  <div className="relative lg:col-span-1">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="aspect-square overflow-hidden"
                    >
                      <img src={t.image} alt={t.name} className="w-full h-full object-cover grayscale" />
                    </motion.div>
                    <div className="absolute inset-0 border border-white/10" />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-3">
                    <motion.blockquote
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="text-xl lg:text-2xl xl:text-3xl text-white font-medium leading-relaxed mb-10"
                    >
                      "{t.quote}"
                    </motion.blockquote>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                    >
                      <p className="text-white font-semibold text-lg">{t.name}</p>
                      <p className="text-white/40">{t.role}, {t.company}</p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`h-1 rounded-full transition-all duration-500 ${i === current ? 'w-12 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </div>

          {/* Counter */}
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