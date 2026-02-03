import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutPreview = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [50, -150]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <motion.div
          style={{ y: y1 }}
          className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-violet-500/5 blur-[100px]"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute -bottom-40 left-0 w-[600px] h-[600px] rounded-full bg-fuchsia-500/5 blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content */}
          <motion.div
            style={{ opacity }}
            className="order-2 lg:order-1"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-6"
            >
              About Ukiyo
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-8"
            >
              Turning bold
              <br />
              vision into
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                brand impact
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-white/60 leading-relaxed mb-8"
            >
              At Ukiyo Productions, we believe that exceptional brands are built on strategy, creativity, and relentless innovation. We partner with visionary companies to create transformative experiences that drive real business results.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-lg text-white/60 leading-relaxed mb-10"
            >
              Our team combines deep expertise in branding, content creation, and cutting-edge AI automation to help businesses scale faster and smarter.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold hover:bg-violet-500 hover:text-white transition-colors duration-300"
                >
                  Learn More About Us
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>

            {/* Locations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-8 mt-12 pt-12 border-t border-white/10"
            >
              {['Los Angeles', 'New York', 'Tokyo'].map((city, index) => (
                <div key={city} className="flex items-center gap-3">
                  <span className="text-2xl lg:text-3xl font-bold text-white">Ukiyo®</span>
                  <span className="text-sm text-white/40">({city})</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual */}
          <motion.div
            style={{ scale }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-square">
              {/* Main Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="relative z-10 rounded-3xl overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                  alt="Ukiyo Team"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                
                {/* Play Button Overlay */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="absolute inset-0 flex items-center justify-center cursor-pointer group"
                >
                  <div className="w-20 h-20 lg:w-24 lg:h-24 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <PlayCircle className="w-10 h-10 lg:w-12 lg:h-12 text-white" />
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                style={{ y: y1 }}
                className="absolute -left-8 bottom-1/4 z-20 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
              >
                <p className="text-3xl font-bold text-white mb-1">10+</p>
                <p className="text-sm text-white/50">Years Experience</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{ y: y2 }}
                className="absolute -right-8 top-1/4 z-20 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
              >
                <p className="text-3xl font-bold text-white mb-1">500+</p>
                <p className="text-sm text-white/50">Projects Delivered</p>
              </motion.div>

              {/* Background Decoration */}
              <div className="absolute -inset-8 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-3xl blur-3xl -z-10" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;