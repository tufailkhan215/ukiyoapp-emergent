import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const contentY = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const floatY1 = useTransform(scrollYProgress, [0, 1], [80, -120]);
  const floatY2 = useTransform(scrollYProgress, [0, 1], [120, -80]);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], ['-20%', '20%']) }}
        className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-white/[0.015] blur-[200px]"
      />

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <motion.div style={{ y: contentY }}>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
            >
              (About Ukiyo)
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold text-white leading-[1.1] mb-8"
            >
              Turning bold
              <br />
              vision into
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">
                brand impact
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-white/40 text-lg leading-relaxed mb-10"
            >
              <p>
                At Ukiyo Productions, we believe exceptional brands are built on
                strategy, creativity, and relentless innovation.
              </p>
              <p>
                Our team combines deep expertise in branding, content creation, and
                cutting-edge AI automation to help businesses scale faster.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
                >
                  Learn About Us
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Locations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-8 mt-14 pt-14 border-t border-white/10"
            >
              {['Los Angeles', 'New York', 'Tokyo'].map((city, i) => (
                <div key={city} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
                  <span className="text-sm text-white/40">{city}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            ref={imageRef}
            style={{ y: imageY }}
            className="relative"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Ukiyo Team"
                className="w-full h-full object-cover grayscale"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute inset-0 border border-white/10" />

              {/* Play button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="absolute inset-0 flex items-center justify-center cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <Play className="w-8 h-8 text-white fill-white" />
                </div>
              </motion.div>
            </motion.div>

            {/* Floating stats */}
            <motion.div
              style={{ y: floatY1 }}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -left-8 lg:-left-16 bottom-1/4 bg-black border border-white/10 p-6"
            >
              <p className="text-4xl font-bold text-white mb-1">10+</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">Years Experience</p>
            </motion.div>

            <motion.div
              style={{ y: floatY2 }}
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -right-8 lg:-right-16 top-1/4 bg-black border border-white/10 p-6"
            >
              <p className="text-4xl font-bold text-white mb-1">500+</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">Projects Delivered</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;