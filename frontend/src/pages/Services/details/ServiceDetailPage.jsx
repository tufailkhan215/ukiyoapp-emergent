import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { ArrowUpRight, ArrowLeft, Check, Sparkles, Quote, ChevronDown, Plus, Minus } from 'lucide-react';
import PageTransition from '../../../components/layout/PageTransition';
import { serviceDetails, serviceCategories } from '../../../data/serviceDetails';

const HeroCanvas = () => {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId, time = 0;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const animate = () => {
      time++;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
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
    return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const service = serviceDetails[serviceId];
  const [openFaq, setOpenFaq] = React.useState(null);

  if (!service) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
            <Link to="/services" className="text-white/60 hover:text-white">← Back to Services</Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  const category = serviceCategories[service.category];

  return (
    <PageTransition>
      <main className="bg-black" data-testid={`service-detail-${serviceId}`}>
        {/* HERO SECTION */}
        <section className="relative min-h-screen flex items-center overflow-hidden">
          <HeroCanvas />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
            <span className="text-[10vw] font-bold text-white/[0.02] whitespace-nowrap tracking-tighter select-none">{service.title.toUpperCase()}</span>
          </div>
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-32">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-10">
              <Link to="/services" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-sm">Back to Services</span>
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.02]">
                <Sparkles className="w-4 h-4 text-white/60" />
                <span className="text-sm text-white/60">{category?.name}</span>
              </span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95] tracking-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-300 to-gray-600">{service.title}</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="text-xl md:text-2xl text-white/50 font-light mb-4 max-w-2xl">{service.subtitle}</motion.p>
            <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="text-lg text-white/40 mb-10 max-w-xl">{service.heroTagline}</motion.p>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex flex-wrap gap-4">
              <a href={service.cta?.buttonLink || '/contact'} target="_blank" rel="noopener noreferrer">
                <button className="group px-8 py-4 bg-white text-black rounded-full font-semibold">
                  <span className="flex items-center gap-2">Book Free Consultation <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </button>
              </a>
              <Link to="/work">
                <button className="px-8 py-4 border border-white/20 text-white rounded-full font-semibold hover:bg-white/5 transition-all">View Case Studies</button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section className="relative py-20 lg:py-28 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {service.stats.slice(0, 4).map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group">
                  <div className="relative h-full bg-white/[0.02] border border-white/[0.05] p-8 hover:bg-white/[0.04] hover:border-white/10 transition-all duration-500">
                    <span className="absolute top-4 right-4 text-5xl font-bold text-white/[0.03] group-hover:text-white/[0.06] transition-colors">0{i + 1}</span>
                    <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.value}</div>
                    <h3 className="text-base font-semibold text-white mb-1">{stat.label}</h3>
                    <p className="text-sm text-white/40">{stat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACT STATEMENT */}
        {service.impactStatement && (
          <section className="relative py-20 lg:py-28 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Our Approach)</span>
                <p className="text-2xl md:text-3xl text-white/70 leading-relaxed font-light">{service.impactStatement}</p>
              </motion.div>
            </div>
          </section>
        )}

        {/* DESCRIPTION SECTION */}
        <section className="relative py-20 lg:py-28 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/[0.01] blur-[150px]" />
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <div>
                <motion.span initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Overview)</motion.span>
                <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.1]">
                  What is <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">{service.title}?</span>
                </motion.h2>
              </div>
              <div className="lg:pt-8">
                <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-lg text-white/50 leading-relaxed mb-6">{service.description}</motion.p>
                <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-base text-white/40 leading-relaxed">{service.longDescription}</motion.p>
              </div>
            </div>
          </div>
        </section>

        {/* WHAT'S INCLUDED */}
        {service.whatsIncluded && (
          <section className="relative py-20 lg:py-28 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                <div>
                  <motion.span initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(What's Included)</motion.span>
                  <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-white leading-[1.1] mb-6">{service.whatsIncluded.title}</motion.h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.whatsIncluded.items.slice(0, 10).map((item, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-white/70" />
                      </div>
                      <span className="text-white/60 text-sm">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* FEATURES SECTION */}
        <section className="relative py-20 lg:py-28 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Key Features)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">What You <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Get</span></h2>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.features.slice(0, 6).map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="group">
                  <div className="relative h-full p-6 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-500">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:bg-white/[0.1] transition-colors">
                        <Check className="w-4 h-4 text-white/60" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                        <p className="text-sm text-white/40 leading-relaxed">{feature.desc}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS SECTION */}
        <section className="relative py-20 lg:py-28 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full bg-white/[0.01] blur-[120px]" />
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <motion.span initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Our Process)</motion.span>
                <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-white leading-[1.1] mb-8">
                  How We <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Deliver</span>
                </motion.h2>
                <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-base text-white/40 leading-relaxed">Our proven process ensures exceptional results every time. Here's how we bring your project to life.</motion.p>
              </div>
              <div>
                {service.process.slice(0, 6).map((step, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative">
                    <div className="flex gap-8">
                      <div className="flex flex-col items-center">
                        <div className="w-14 h-14 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white font-bold text-lg">{step.step}</div>
                        {i < 5 && <div className="w-px h-full bg-white/10 my-4" />}
                      </div>
                      <div className="pb-12">
                        <h4 className="text-xl font-bold text-white mb-2">{step.title}</h4>
                        <p className="text-white/40 leading-relaxed max-w-md">{step.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3-TIER PRICING SECTION */}
        {service.pricing?.tiers && (
          <section className="relative py-20 lg:py-28 bg-black" id="pricing">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
            <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Investment)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Plan</span></h2>
                <p className="text-white/40 max-w-xl mx-auto">Select the package that best fits your needs. All plans include our signature quality and support.</p>
              </motion.div>
              <div className="grid lg:grid-cols-3 gap-6">
                {service.pricing.tiers.map((tier, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`relative ${tier.highlighted ? 'lg:-mt-4 lg:mb-4' : ''}`}>
                    {tier.badge && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-black text-xs font-bold rounded-full">{tier.badge}</div>
                    )}
                    <div className={`h-full p-8 border ${tier.highlighted ? 'border-white/20 bg-white/[0.03]' : 'border-white/[0.05] bg-white/[0.01]'}`}>
                      <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
                      <p className="text-sm text-white/40 mb-6">{tier.description}</p>
                      <div className="flex items-baseline gap-2 mb-6">
                        <span className="text-4xl font-bold text-white">{tier.price}</span>
                        <span className="text-white/40 text-sm">/ {tier.period}</span>
                      </div>
                      <div className="space-y-3 mb-8">
                        {tier.features.slice(0, 9).map((feature, j) => (
                          <div key={j} className="flex items-start gap-3">
                            <Check className="w-4 h-4 text-white/50 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-white/60">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <a href={service.cta?.buttonLink || '/contact'} target="_blank" rel="noopener noreferrer">
                        <button className={`w-full py-3 rounded-full font-semibold transition-all ${tier.highlighted ? 'bg-white text-black hover:bg-gray-200' : 'border border-white/20 text-white hover:bg-white/5'}`}>
                          Get Started
                        </button>
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
              {service.pricing.monthlyAddon?.available && (
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-8">
                  <p className="text-white/40 text-sm">Need ongoing support? Add <span className="text-white font-semibold">{service.pricing.monthlyAddon.price}</span> for {service.pricing.monthlyAddon.description}</p>
                </motion.div>
              )}
            </div>
          </section>
        )}

        {/* RESULTS SECTION */}
        {service.results && (
          <section className="relative py-20 lg:py-28 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Results)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">{service.results.title}</h2>
              </motion.div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {service.results.items.slice(0, 4).map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center p-6 border border-white/[0.05] bg-white/[0.01]">
                    <div className="text-3xl font-bold text-white mb-2">{item.metric}</div>
                    <p className="text-sm text-white/40">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TESTIMONIAL SECTION */}
        {service.testimonial && (
          <section className="relative py-20 lg:py-28 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.02),transparent_70%)]" />
            <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
              <Quote className="w-16 h-16 text-white/10 mx-auto mb-8" />
              <motion.blockquote initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl md:text-2xl lg:text-3xl text-white font-medium leading-relaxed mb-10">"{service.testimonial.quote}"</motion.blockquote>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="flex items-center justify-center gap-4">
                {service.testimonial.image && <img src={service.testimonial.image} alt={service.testimonial.author} className="w-12 h-12 rounded-full object-cover grayscale" />}
                <div className="text-left">
                  <p className="text-white font-semibold">{service.testimonial.author}</p>
                  <p className="text-white/40 text-sm">{service.testimonial.role}, {service.testimonial.company}</p>
                </div>
              </motion.div>
            </div>
          </section>
        )}

        {/* USE CASES SECTION */}
        <section className="relative py-20 lg:py-28 bg-black">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Perfect For)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Cases</span></h2>
            </motion.div>
            <div className="flex flex-wrap justify-center gap-3">
              {service.useCases.slice(0, 8).map((useCase, i) => (
                <motion.span key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="px-5 py-2.5 border border-white/10 bg-white/[0.02] text-white/70 rounded-full text-sm hover:bg-white/[0.05] hover:border-white/20 transition-all">{useCase}</motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs SECTION */}
        {service.faqs && service.faqs.length > 0 && (
          <section className="relative py-20 lg:py-28 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[900px] mx-auto px-6 lg:px-12">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(FAQ)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Questions</span></h2>
              </motion.div>
              <div className="space-y-3">
                {service.faqs.slice(0, 6).map((faq, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="border border-white/[0.05] bg-white/[0.01]">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex items-center justify-between p-6 text-left">
                      <span className="text-white font-medium pr-4">{faq.question}</span>
                      {openFaq === i ? <Minus className="w-5 h-5 text-white/40 flex-shrink-0" /> : <Plus className="w-5 h-5 text-white/40 flex-shrink-0" />}
                    </button>
                    {openFaq === i && (
                      <div className="px-6 pb-6">
                        <p className="text-white/50 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* RELATED SERVICES */}
        {service.relatedServices && service.relatedServices.length > 0 && (
          <section className="relative py-20 lg:py-28 bg-black">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
                <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Related Services)</span>
                <h2 className="text-3xl md:text-4xl font-bold text-white">You Might Also <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Like</span></h2>
              </motion.div>
              <div className="grid md:grid-cols-3 gap-6">
                {service.relatedServices.slice(0, 3).map((relatedId, i) => {
                  const related = serviceDetails[relatedId];
                  if (!related) return null;
                  return (
                    <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <Link to={`/services/${relatedId}`} className="group block h-full">
                        <div className="h-full p-6 border border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/10 transition-all">
                          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-gray-200 transition-colors">{related.title}</h3>
                          <p className="text-sm text-white/40 mb-4 line-clamp-2">{related.description}</p>
                          <span className="inline-flex items-center gap-2 text-sm text-white/50 group-hover:text-white transition-colors">
                            Learn more <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </span>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* CTA SECTION */}
        <section className="relative py-28 lg:py-40 bg-black overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          <div className="relative z-10 max-w-[1000px] mx-auto px-6 lg:px-12 text-center">
            <motion.h2 initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {service.cta?.headline || `Ready to Get Started?`}
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-lg text-white/40 mb-10 max-w-xl mx-auto">
              {service.cta?.subheadline || `Let's discuss how ${service.title} can transform your business.`}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <a href={service.cta?.buttonLink || 'https://tidycal.com/salesautomateiq'} target="_blank" rel="noopener noreferrer">
                <button className="group px-10 py-5 bg-white text-black rounded-full font-semibold text-lg">
                  <span className="flex items-center gap-3">{service.cta?.buttonText || 'Book Free Consultation'} <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></span>
                </button>
              </a>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ServiceDetailPage;
