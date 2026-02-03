import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const ServiceDetail = ({ service, index, isReversed }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 0.9]);

  return (
    <section
      ref={sectionRef}
      id={service.title.toLowerCase().replace(/\s+/g, '-')}
      className="relative py-24 lg:py-32 border-t border-white/10"
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-24 items-center`}>
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={isReversed ? 'lg:order-2' : ''}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-violet-400 tracking-wider">
                {service.number}
              </span>
              <div className="w-12 h-12 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                <span className="text-violet-400 text-lg font-bold">{service.number}</span>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              {service.title}
            </h2>
            <p className="text-lg text-violet-400/80 font-medium mb-6">
              {service.subtitle}
            </p>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              {service.description}
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {service.features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3 text-violet-400" />
                  </div>
                  <span className="text-white/70">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 text-white rounded-full font-medium hover:bg-white hover:text-black transition-all duration-300"
              >
                Get Started
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </motion.button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: isReversed ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={isReversed ? 'lg:order-1' : ''}
          >
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden group">
              <motion.img
                src={service.image}
                alt={service.title}
                style={{ scale: imageScale }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <motion.div
                style={{ y }}
                className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">{service.title}</p>
                    <p className="text-white/50 text-sm">{service.features.length} core capabilities</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-violet-400" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServiceDetail;