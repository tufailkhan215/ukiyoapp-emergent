import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

// Blog category card with hover effect
const BlogCategoryCard = ({ category, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="group relative"
    >
      <Link to={category.link}>
        <div className="relative aspect-[16/10] overflow-hidden glass-card">
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
            src={category.image}
            alt={category.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          
          {/* Content */}
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <span className="text-xs text-white/60 uppercase tracking-wider mb-2 block">{category.marqueeText}</span>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">{category.title}</h3>
            <p className="text-white/70 leading-relaxed mb-6 max-w-lg">{category.description}</p>
            <div className="inline-flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
              <span className="text-sm uppercase tracking-wider">Explore {category.title}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// Featured article card
const FeaturedArticle = ({ article }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group relative"
  >
    <Link to={`/blog/${article.slug}`}>
      <div className="grid lg:grid-cols-2 gap-8 items-center glass-card overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
            <span className="text-xs text-white uppercase tracking-wider">{article.category}</span>
          </div>
        </div>
        <div className="p-8">
          <span className="text-white/40 text-sm mb-4 block">{article.date} • {article.readTime}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-white/80 transition-colors leading-tight">
            {article.title}
          </h2>
          <p className="text-white/50 leading-relaxed mb-6">{article.excerpt}</p>
          <div className="inline-flex items-center gap-2 text-white/60 group-hover:text-white transition-colors">
            <span className="text-sm uppercase tracking-wider">Read Article</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

// Regular article card
const ArticleCard = ({ article, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="group"
  >
    <Link to={`/blog/${article.slug}`}>
      <div className="relative aspect-[4/3] overflow-hidden mb-5 glass-card">
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10">
          <span className="text-xs text-white uppercase tracking-wider">{article.category}</span>
        </div>
      </div>
      <span className="text-white/40 text-xs mb-2 block">{article.date} • {article.readTime}</span>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/80 transition-colors leading-tight">
        {article.title}
      </h3>
      <p className="text-white/40 text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
    </Link>
  </motion.div>
);

const BlogPage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  
  const blogCategories = [
    {
      title: 'Creative Spotlight',
      description: 'Highlighting the incredible talents of artists, innovators, and musicians from all avenues of art. Explore their stories, processes, and contributions.',
      image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80',
      link: '/blog/category/creative-spotlight',
      marqueeText: 'ARTISTS | INNOVATORS | CREATIVES'
    },
    {
      title: 'Tech & Products',
      description: 'Explore the exciting world of technology! The latest gadgets and innovative products that are changing our lives. From smart home devices to cutting-edge apps.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
      link: '/blog/category/tech-products',
      marqueeText: 'LATEST GADGETS | TECH TRENDS | REVOLUTIONARY PRODUCTS'
    },
    {
      title: 'Culinary Hub',
      description: 'Dive into a world of culinary delights through our expertly curated food blog. From mouth-watering recipes and restaurant reviews to chef interviews.',
      image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
      link: '/blog/category/culinary-hub',
      marqueeText: 'COOKING GUIDES | RESTAURANT FINDS | GLOBAL DISHES'
    },
    {
      title: 'Travel & Experiences',
      description: 'Discover the beauty of the world! Breathtaking destinations, unique adventures, and cultural experiences that inspire wanderlust.',
      image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
      link: '/blog/category/travel-experiences',
      marqueeText: 'EXPERIENCES | DESTINATION GUIDES | EXPLORATIONS'
    }
  ];
  
  const featuredArticle = {
    title: 'The Future of AI in Brand Marketing: A Complete Guide',
    slug: 'future-of-ai-brand-marketing',
    excerpt: 'Discover how artificial intelligence is revolutionizing the way brands connect with their audiences. From personalization at scale to predictive analytics.',
    category: 'AI & Technology',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
    date: 'Jan 15, 2025',
    readTime: '8 min read'
  };
  
  const recentArticles = [
    {
      title: 'Building a Brand That Resonates in 2025',
      slug: 'building-brand-resonates-2025',
      excerpt: 'Learn the essential elements of creating a brand identity that truly connects with your target market.',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&q=80',
      date: 'Jan 10, 2025',
      readTime: '6 min read'
    },
    {
      title: 'Automation Strategies for Modern Businesses',
      slug: 'automation-strategies-modern-businesses',
      excerpt: 'Stay ahead of the curve with these cutting-edge automation strategies for scaling your operations.',
      category: 'Automation',
      image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=800&q=80',
      date: 'Jan 5, 2025',
      readTime: '10 min read'
    },
    {
      title: 'The Art of Visual Storytelling',
      slug: 'art-of-visual-storytelling',
      excerpt: 'How to create compelling visual narratives that capture attention and drive engagement.',
      category: 'Creative',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80',
      date: 'Dec 28, 2024',
      readTime: '7 min read'
    },
    {
      title: 'Community-Driven Marketing: The Ukiyo Way',
      slug: 'community-driven-marketing',
      excerpt: 'Discover how building authentic communities can transform your brand presence.',
      category: 'Marketing',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
      date: 'Dec 20, 2024',
      readTime: '5 min read'
    },
    {
      title: 'Scaling from $2k to $100k: Real Case Studies',
      slug: 'scaling-revenue-case-studies',
      excerpt: 'Real stories of businesses that transformed their revenue using AI-driven automation.',
      category: 'Case Studies',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      date: 'Dec 15, 2024',
      readTime: '12 min read'
    },
    {
      title: 'The Psychology of Premium Branding',
      slug: 'psychology-premium-branding',
      excerpt: 'Understanding what makes luxury brands feel luxurious and how to apply it.',
      category: 'Branding',
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80',
      date: 'Dec 10, 2024',
      readTime: '9 min read'
    }
  ];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen liquid-marble" data-testid="blog-page">
        {/* HERO */}
        <section ref={heroRef} className="relative min-h-[70vh] flex items-center overflow-hidden pt-32 pb-20">
          <motion.div
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-6">(Insights & Stories)</span>
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight mb-8">
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-white/70 to-white/40">
                  BLOGS &
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white/80 via-white/50 to-white/20">
                  LATEST ARTICLES
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto">
                Insights, inspiration, and innovation from the intersection of creativity, technology, and culture.
              </p>
            </motion.div>
          </motion.div>
        </section>

        {/* BLOG CATEGORIES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Explore Topics)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Browse by <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Category</span>
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {blogCategories.map((category, index) => (
                <BlogCategoryCard key={category.title} category={category} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED ARTICLE */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Featured)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Editor's <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Pick</span>
              </h2>
            </motion.div>
            
            <FeaturedArticle article={featuredArticle} />
          </div>
        </section>

        {/* RECENT ARTICLES */}
        <section className="relative py-24 lg:py-32">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <span className="text-[10px] font-medium text-white/40 tracking-[0.3em] uppercase block mb-4">(Recent)</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-600">Articles</span>
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {recentArticles.map((article, index) => (
                <ArticleCard key={article.slug} article={article} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* NEWSLETTER CTA */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03),transparent_70%)]" />
          
          <div className="relative max-w-[800px] mx-auto px-6 lg:px-12 text-center z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Stay in the Loop
              </h2>
              <p className="text-lg text-white/50 mb-10">
                Get the latest insights on creativity, technology, and brand growth delivered to your inbox.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/30 focus:outline-none focus:border-white/30 transition-colors backdrop-blur-sm"
                />
                <button className="px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors">
                  Subscribe
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default BlogPage;
