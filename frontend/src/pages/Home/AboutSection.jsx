import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const AboutSection = () => {
  return (
    <section className="relative py-28 lg:py-40 bg-[#fafafa] overflow-hidden" data-testid="about-section">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-black/[0.01] blur-[180px]" />

      <div className="relative z-10 max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-5"
            >
              (About Ukiyo)
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold text-black leading-[1.1] mb-8"
            >
              Turning bold
              <br />
              vision into
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">brand impact</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4 text-black/50 text-base leading-relaxed mb-8"
            >
              <p>At Ukiyo Productions, we believe exceptional brands are built on strategy, creativity, and relentless innovation.</p>
              <p>Our team combines deep expertise in branding, content creation, and cutting-edge AI automation to help businesses scale faster.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 bg-black text-white rounded-full font-semibold text-sm hover:bg-black/80 transition-colors"
                  data-testid="about-cta"
                >
                  Learn About Us
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-6 mt-12 pt-12 border-t border-black/10"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-black/30" />
                <span className="text-sm text-black/40">Los Angeles</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-black/30" />
                <span className="text-sm text-black/40">New York</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-black/30" />
                <span className="text-sm text-black/40">Tokyo</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Ukiyo Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute inset-0 border border-black/10" />

              <div className="absolute inset-0 flex items-center justify-center cursor-pointer group">
                <motion.div 
                  whileHover={{ scale: 1.1 }}
                  className="w-16 h-16 rounded-full bg-white/90 backdrop-blur-sm border border-black/10 flex items-center justify-center group-hover:bg-white transition-colors shadow-lg"
                >
                  <Play className="w-6 h-6 text-black fill-black" />
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -left-6 lg:-left-12 bottom-1/4 bg-white border border-black/10 p-5 shadow-lg"
            >
              <p className="text-3xl font-bold text-black mb-1">10+</p>
              <p className="text-[10px] text-black/40 uppercase tracking-wider">Years Experience</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute -right-6 lg:-right-12 top-1/4 bg-white border border-black/10 p-5 shadow-lg"
            >
              <p className="text-3xl font-bold text-black mb-1">500+</p>
              <p className="text-[10px] text-black/40 uppercase tracking-wider">Projects Delivered</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
