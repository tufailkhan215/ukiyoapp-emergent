import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, Check, Sparkles, Quote } from 'lucide-react';
import PageTransition from '../../../components/layout/PageTransition';
import { serviceDetails, serviceCategories } from '../../../data/serviceDetails';

// Animated background canvas
const HeroCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const animate = () => {
      time++;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Large flowing blob
      const x1 = canvas.width * (0.3 + Math.sin(time * 0.0002) * 0.2);
      const y1 = canvas.height * (0.4 + Math.cos(time * 0.00025) * 0.15);
      const g1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, canvas.width * 0.5);
      g1.addColorStop(0, 'rgba(255,255,255,0.08)');
      g1.addColorStop(0.4, 'rgba(255,255,255,0.03)');
      g1.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g1;
      ctx.beginPath();
      ctx.arc(x1, y1, canvas.width * 0.5, 0, Math.PI * 2);
      ctx.fill();

      // Secondary blob
      const x2 = canvas.width * (0.7 + Math.sin(time * 0.00025 + 2) * 0.15);
      const y2 = canvas.height * (0.6 + Math.cos(time * 0.0002 + 2) * 0.1);
      const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, canvas.width * 0.35);
      g2.addColorStop(0, 'rgba(255,255,255,0.05)');
      g2.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g2;
      ctx.beginPath();
      ctx.arc(x2, y2, canvas.width * 0.35, 0, Math.PI * 2);
      ctx.fill();

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

// Stat card component
const StatCard = ({ value, label, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    className="relative group"
  >
    <div className="relative h-full bg-white/[0.02] border border-white/[0.05] p-8 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500">
      <span className="absolute top-4 right-4 text-5xl font-bold text-white/[0.03] group-hover:text-white/[0.06] transition-colors">0{index + 1}</span>
      <div className="relative z-10">
        <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{value}</div>
        <h3 className="text-base font-semibold text-white mb-1">{label}</h3>
        <p className="text-sm text-white/40">{desc}</p>
      </div>
    </div>
  </motion.div>
);

// Feature card component
const FeatureCard = ({ title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.08 }}
    className="group"
  >
    <div className="relative h-full p-6 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-500">
      <div className="flex items-start gap-4">
        <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/[0.1] transition-colors">
          <Check className="w-4 h-4 text-white/60" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-white mb-2">{title}</h4>
          <p className="text-sm text-white/40 leading-relaxed">{desc}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

// Process step component
const ProcessStep = ({ step, title, desc, index, total }) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    className="relative"
  >
    <div className="flex gap-8">
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white font-bold text-lg">
          {step}
        </div>
        {index < total - 1 && <div className="w-px h-full bg-white/10 my-4" />}
      </div>
      <div className="pb-12">
        <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
        <p className="text-white/40 leading-relaxed max-w-md">{desc}</p>
      </div>
    </div>
  </motion.div>
);

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const service = serviceDetails[serviceId];

  if (!service) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
            <Link to="/services" className="text-white/60 hover:text-white">
              ← Back to Services
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const category = serviceCategories[service.category];

  return (
    <PageTransition>
      <main className="bg-black" data-testid={`service-detail-${serviceId}`}>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <HeroCanvas />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
          
          {/* Giant background text */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
            <motion.span
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.02, scale: 1 }}
              transition={{ duration: 2 }}
              className="text-[15vw] font-bold text-white whitespace-nowrap tracking-tighter select-none"
            >
              {service.title.toUpperCase()}
            </motion.span>
          </div>

          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
            {/* Back link */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <Link to="/services" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-sm">Back to Services</span>
              </Link>
            </motion.div>

            {/* Category badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02]">
                <Sparkles className="w-4 h-4 text-white/60" />
                <span className="text-sm text-white/60">{category?.name}</span>
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.95] tracking-tight mb-6"
            >
              {service.title.split(' ').map((word, i) => (
                <span key={i} className={i === service.title.split(' ').length - 1 ? 'text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600' : ''}>
                  {word}{' '}
                </span>
              ))}
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="text-xl md:text-2xl text-white/50 font-light mb-8 max-w-2xl"
            >
              {service.subtitle}
            </motion.p>

            {/* Hero tagline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-lg text-white/40 mb-12 max-w-xl"
            >
              {service.heroTagline}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-8 py-4 bg-white text-black rounded-full font-semibold text-base"
                >
                  <span className="flex items-center gap-2">
                    Get Started
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </motion.button>
              </Link>
              <Link to="/work">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 py-4 border border-white/20 text-white rounded-full font-semibold text-base hover:bg-white/5 transition-all"
                >
                  View Case Studies
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative py-24 lg:py-32 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.stats.map((stat, index) => (
                <StatCard key={index} {...stat} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="relative py-24 lg:py-32 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0">
            <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.01] blur-[150px]" />
          </div>
          
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <div>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
                >
                  (Overview)
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-8"
                >
                  What is <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">{service.title}?</span>
                </motion.h2>
              </div>
              
              <div className="lg:pt-16">
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-lg text-white/50 leading-relaxed mb-6"
                >
                  {service.description}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-base text-white/40 leading-relaxed"
                >
                  {service.longDescription}
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="relative py-24 lg:py-32 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(What's Included)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Key <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Features</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.features.map((feature, index) => (
                <FeatureCard key={index} {...feature} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="relative py-24 lg:py-32 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0">
            <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px]" />
          </div>
          
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6"
                >
                  (Our Process)
                </motion.span>
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-4xl md:text-5xl font-bold text-white leading-[1.1] mb-8"
                >
                  How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Deliver</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-base text-white/40 leading-relaxed"
                >
                  Our proven process ensures exceptional results every time. Here's how we bring your project to life.
                </motion.p>
              </div>
              
              <div>
                {service.process.map((step, index) => (
                  <ProcessStep key={index} {...step} index={index} total={service.process.length} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Section */}
        {service.testimonial && (
          <section className="relative py-24 lg:py-32 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
            
            <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
              <Quote className="w-16 h-16 text-white/10 mx-auto mb-8" />
              <motion.blockquote
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl md:text-3xl lg:text-4xl text-white font-medium leading-relaxed mb-10"
              >
                "{service.testimonial.quote}"
              </motion.blockquote>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-white font-semibold text-lg">{service.testimonial.author}</p>
                <p className="text-white/40">{service.testimonial.role}</p>
              </motion.div>
            </div>
          </section>
        )}

        {/* Use Cases Section */}
        <section className="relative py-24 lg:py-32 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Perfect For)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Cases</span>
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-4">
              {service.useCases.map((useCase, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="px-6 py-3 border border-white/10 bg-white/[0.02] text-white/70 rounded-full text-sm hover:bg-white/[0.05] hover:border-white/20 transition-all cursor-default"
                >
                  {useCase}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        {service.pricing && (
          <section className="relative py-24 lg:py-32 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[800px] mx-auto px-6 lg:px-12">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="relative bg-gradient-to-br from-white/[0.04] to-white/[0.01] border border-white/10 p-10 lg:p-14 text-center"
              >
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Investment)</span>
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-5xl md:text-6xl font-bold text-white">{service.pricing.starting}</span>
                  <span className="text-white/40">/ {service.pricing.type}</span>
                </div>
                <p className="text-white/40 mb-10">Starting price</p>
                
                <div className="grid grid-cols-2 gap-4 mb-10">
                  {service.pricing.includes.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 text-white/60 text-sm">
                      <Check className="w-4 h-4 text-white/40" />
                      {item}
                    </div>
                  ))}
                </div>

                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-full px-8 py-4 bg-white text-black rounded-full font-semibold text-lg"
                  >
                    <span className="flex items-center justify-center gap-2">
                      Get Started Today
                      <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="relative py-32 lg:py-48 bg-black overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          
          <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8"
            >
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">get started?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-white/40 mb-12 max-w-xl mx-auto"
            >
              Let's discuss how {service.title} can transform your business.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg"
                >
                  <span className="flex items-center gap-3">
                    Book a Discovery Call
                    <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ServiceDetailPage;
