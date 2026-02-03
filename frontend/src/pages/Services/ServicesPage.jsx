import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Sparkles, Zap, Target, Palette, Camera, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';
import { services } from '../../data/mock';

const iconMap = {
  1: Sparkles,
  2: Zap,
  3: Target,
  4: Palette,
  5: Camera,
  6: TrendingUp
};

const ServiceHero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,50,255,0.15),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,50,150,0.1),transparent_60%)]" />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-violet-500/10 blur-[100px]"
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 pt-32 pb-20 text-center"
      >
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-6"
        >
          Our Services
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-8"
        >
          Full-spectrum
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
            creative solutions
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10"
        >
          From strategy to execution, we deliver end-to-end solutions that transform brands and accelerate business growth through innovation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold text-lg hover:bg-violet-500 hover:text-white transition-colors duration-300"
            >
              Start a Project
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

const ServiceDetail = ({ service, index, isReversed }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 0.9]);
  const Icon = iconMap[service.id] || Sparkles;

  return (
    <section
      ref={sectionRef}
      id={service.title.toLowerCase().replace(/\s+/g, '-')}
      className="relative py-24 lg:py-32 border-t border-white/10"
    >
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-24 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={isReversed ? 'lg:order-2' : ''}
          >
            {/* Number & Icon */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-violet-400 tracking-wider">
                {service.number}
              </span>
              <div className="w-12 h-12 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                <Icon className="w-5 h-5 text-violet-400" />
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

            {/* Features */}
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

          {/* Image */}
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
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-violet-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Floating Element */}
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

const ProcessSection = () => {
  const steps = [
    { number: '01', title: 'Discovery', description: 'We dive deep into your brand, audience, and goals to uncover opportunities.' },
    { number: '02', title: 'Strategy', description: 'We develop a comprehensive roadmap tailored to your unique needs.' },
    { number: '03', title: 'Creation', description: 'Our team brings the strategy to life with exceptional execution.' },
    { number: '04', title: 'Launch', description: 'We deploy, monitor, and optimize for maximum impact and results.' }
  ];

  return (
    <section className="relative py-32 lg:py-48 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,50,255,0.08),transparent_70%)]" />
      
      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-4">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            How we <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="relative bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-3xl p-8 h-full hover:border-violet-500/30 transition-colors duration-500">
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <span className="text-5xl font-bold text-white/10 group-hover:text-violet-500/30 transition-colors">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-4 mb-3">{step.title}</h3>
                  <p className="text-white/50">{step.description}</p>
                </div>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-white/20 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServicesPage = () => {
  return (
    <PageTransition>
      <main className="bg-black">
        <ServiceHero />
        {services.map((service, index) => (
          <ServiceDetail
            key={service.id}
            service={service}
            index={index}
            isReversed={index % 2 !== 0}
          />
        ))}
        <ProcessSection />
      </main>
    </PageTransition>
  );
};

export default ServicesPage;