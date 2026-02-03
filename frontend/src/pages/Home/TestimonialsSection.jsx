import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../../data/mock';

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    })
  };

  const paginate = (newDirection) => {
    setDirection(newDirection);
    setCurrent((prev) => {
      if (newDirection === 1) {
        return prev === testimonials.length - 1 ? 0 : prev + 1;
      }
      return prev === 0 ? testimonials.length - 1 : prev - 1;
    });
  };

  useEffect(() => {
    const timer = setInterval(() => paginate(1), 7000);
    return () => clearInterval(timer);
  }, []);

  const currentTestimonial = testimonials[current];

  return (
    <section className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
            (Praise from Clients)
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            What leaders say
          </h2>
        </motion.div>

        {/* Testimonial */}
        <div className="relative">
          {/* Navigation */}
          <div className="absolute -left-4 lg:-left-20 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={() => paginate(-1)}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute -right-4 lg:-right-20 top-1/2 -translate-y-1/2 z-20">
            <button
              onClick={() => paginate(1)}
              className="w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Testimonial Card */}
          <div className="overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative bg-white/[0.02] border border-white/[0.05] p-10 lg:p-16"
              >
                {/* Quote Icon */}
                <Quote className="absolute top-10 right-10 w-16 h-16 text-white/[0.03]" />

                <div className="grid lg:grid-cols-3 gap-10 items-center">
                  {/* Image */}
                  <div className="relative">
                    <div className="aspect-square overflow-hidden">
                      <img
                        src={currentTestimonial.image}
                        alt={currentTestimonial.name}
                        className="w-full h-full object-cover grayscale"
                      />
                    </div>
                    <div className="absolute inset-0 border border-white/10" />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-2">
                    <blockquote className="text-xl lg:text-2xl xl:text-3xl text-white font-medium leading-relaxed mb-10">
                      "{currentTestimonial.quote}"
                    </blockquote>

                    <div className="flex items-center gap-6">
                      <div>
                        <p className="text-white font-semibold text-lg">{currentTestimonial.name}</p>
                        <p className="text-white/40">
                          {currentTestimonial.role}, {currentTestimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-2 mt-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > current ? 1 : -1);
                  setCurrent(index);
                }}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === current ? 'w-10 bg-white' : 'w-4 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          {/* Counter */}
          <div className="absolute -bottom-2 right-0 text-sm text-white/30">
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