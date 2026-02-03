import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const StorySection = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 bg-black overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&q=80"
                alt="Our Story"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            
            <motion.div
              style={{ y }}
              className="absolute -right-8 bottom-1/4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
            >
              <p className="text-4xl font-bold text-white mb-1">2015</p>
              <p className="text-white/50 text-sm">Founded in LA</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-sm font-medium text-violet-400 tracking-wider uppercase mb-6">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-[1.1]">
              Born from passion,
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                built for impact
              </span>
            </h2>
            <div className="space-y-6 text-white/60 text-lg leading-relaxed">
              <p>
                Ukiyo was founded in 2015 with a simple belief: that every brand has the potential to be extraordinary. We started as a small team of creatives frustrated with the status quo.
              </p>
              <p>
                Today, we've grown into a global creative force, helping ambitious companies transform their brands and accelerate growth through innovative strategies and exceptional execution.
              </p>
              <p>
                Our name "Ukiyo" comes from the Japanese concept of "the floating world" — representing our commitment to helping brands transcend the ordinary.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;