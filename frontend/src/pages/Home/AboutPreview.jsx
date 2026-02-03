import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPreview = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <motion.div
          style={{ y: y1 }}
          className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.02] blur-[150px]"
        />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">
              (About Ukiyo)
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-8">
              Turning bold
              <br />
              vision into
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                brand impact
              </span>
            </h2>

            <div className="space-y-6 text-white/50 text-lg leading-relaxed mb-10">
              <p>
                At Ukiyo Productions, we believe that exceptional brands are built on
                strategy, creativity, and relentless innovation. We partner with visionary
                companies to create transformative experiences.
              </p>
              <p>
                Our team combines deep expertise in branding, content creation, and
                cutting-edge AI automation to help businesses scale faster and smarter.
              </p>
            </div>

            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
              >
                Learn About Us
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.button>
            </Link>

            {/* Locations */}
            <div className="flex flex-wrap gap-8 mt-14 pt-14 border-t border-white/10">
              {['Los Angeles', 'New York', 'Tokyo'].map((city) => (
                <div key={city} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white/30" />
                  <span className="text-sm text-white/40">{city}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Ukiyo Team"
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 border border-white/10" />
              </div>

              {/* Floating Stats */}
              <motion.div
                style={{ y: y2 }}
                className="absolute -left-8 lg:-left-16 bottom-1/4 bg-black border border-white/10 p-6"
              >
                <p className="text-4xl font-bold text-white mb-1">10+</p>
                <p className="text-xs text-white/40 uppercase tracking-wider">Years Experience</p>
              </motion.div>

              <motion.div
                style={{ y: useTransform(scrollYProgress, [0, 1], [50, -100]) }}
                className="absolute -right-8 lg:-right-16 top-1/4 bg-black border border-white/10 p-6"
              >
                <p className="text-4xl font-bold text-white mb-1">500+</p>
                <p className="text-xs text-white/40 uppercase tracking-wider">Projects Delivered</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;