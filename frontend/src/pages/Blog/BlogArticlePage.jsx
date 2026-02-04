import React from 'react';
import { motion } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Share2, Twitter, Linkedin, Facebook } from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';

// All blog articles data
const allArticles = {
  // Creative Spotlight
  'rise-of-digital-art-nfts': {
    title: 'The Rise of Digital Art: NFTs and Beyond',
    category: 'Creative Spotlight',
    categorySlug: 'creative-spotlight',
    excerpt: 'How digital artists are reshaping the art world and creating new paradigms for creative expression and ownership.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339afa0df5?w=1200&q=80',
    date: 'Jan 12, 2025',
    readTime: '8 min read',
    author: 'Sarah Chen',
    authorImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    content: `
      <p>The digital art world has undergone a revolutionary transformation in recent years. With the advent of NFTs (Non-Fungible Tokens), artists now have unprecedented opportunities to monetize their digital creations and reach global audiences.</p>
      
      <h2>The Evolution of Digital Art</h2>
      <p>Digital art has come a long way from its early days of simple computer graphics. Today, artists use sophisticated tools and techniques to create stunning visual experiences that rival traditional mediums.</p>
      
      <p>The introduction of blockchain technology has fundamentally changed how we think about ownership and authenticity in the digital realm. For the first time, digital artists can create verifiably scarce works that collectors can own with confidence.</p>
      
      <h2>Impact on the Art Market</h2>
      <p>The traditional art market has taken notice. Major auction houses like Christie's and Sotheby's now regularly feature digital works, and some pieces have sold for millions of dollars.</p>
      
      <blockquote>"Digital art is not just a medium—it's a movement that's democratizing creativity and collecting in ways we've never seen before."</blockquote>
      
      <h2>The Future of Digital Creativity</h2>
      <p>As technology continues to evolve, we can expect even more innovative forms of digital art. Virtual reality galleries, AI-assisted creation, and interactive experiences are just the beginning.</p>
      
      <p>For artists looking to enter this space, the barriers to entry have never been lower. With the right tools and platforms, anyone can start creating and selling digital art.</p>
    `
  },
  'building-brand-resonates-2025': {
    title: 'Building a Brand That Resonates in 2025',
    category: 'Brand Strategy',
    categorySlug: 'creative-spotlight',
    excerpt: 'The essential strategies for creating authentic brand connections in an increasingly digital world.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1200&q=80',
    date: 'Jan 5, 2025',
    readTime: '10 min read',
    author: 'Michael Torres',
    authorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    content: `
      <p>In 2025, building a brand that truly resonates with audiences requires more than just a great logo and tagline. It demands authenticity, purpose, and a deep understanding of your audience's values.</p>
      
      <h2>The Authenticity Imperative</h2>
      <p>Consumers today can spot inauthenticity from a mile away. They expect brands to stand for something meaningful and to back up their words with actions.</p>
      
      <h2>Key Strategies for Brand Building</h2>
      <p>Start with your 'why'. Understanding and clearly articulating your brand's purpose is the foundation of everything else. This purpose should inform every decision, from product development to marketing.</p>
      
      <blockquote>"Your brand is not what you say it is—it's what your customers say it is."</blockquote>
      
      <h2>Digital-First Doesn't Mean Human-Last</h2>
      <p>While digital channels are essential, the brands that stand out are those that maintain a human touch. Personal connections, community building, and genuine engagement remain paramount.</p>
    `
  },
  // Tech & Products
  'best-ai-tools-creators-2025': {
    title: 'The Best AI Tools for Creators in 2025',
    category: 'Tech & Products',
    categorySlug: 'tech-products',
    excerpt: 'A comprehensive guide to the AI-powered tools transforming creative workflows.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
    date: 'Jan 14, 2025',
    readTime: '15 min read',
    author: 'Alex Kim',
    authorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    content: `
      <p>Artificial intelligence has transformed the creative landscape, offering tools that enhance productivity, spark inspiration, and push the boundaries of what's possible.</p>
      
      <h2>Image Generation</h2>
      <p>Tools like Midjourney, DALL-E, and Stable Diffusion have revolutionized visual content creation. These AI systems can generate stunning imagery from simple text prompts.</p>
      
      <h2>Writing Assistants</h2>
      <p>From ChatGPT to Claude, AI writing assistants help creators brainstorm ideas, draft content, and refine their messaging.</p>
      
      <h2>Video and Audio Tools</h2>
      <p>AI-powered video editing, voice cloning, and music generation tools are making professional-quality multimedia accessible to everyone.</p>
      
      <blockquote>"The best AI tools don't replace creativity—they amplify it."</blockquote>
    `
  }
};

// Default article for unknown slugs
const defaultArticle = {
  title: 'Article Coming Soon',
  category: 'Blog',
  categorySlug: 'creative-spotlight',
  excerpt: 'This article is currently being written. Check back soon!',
  image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&q=80',
  date: 'Coming Soon',
  readTime: '5 min read',
  author: 'Ukiyo Team',
  authorImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
  content: `
    <p>We're currently working on this article. In the meantime, explore our other content or check back soon!</p>
    <p>Thank you for your patience and interest in our blog.</p>
  `
};

const BlogArticlePage = () => {
  const { id } = useParams();
  const article = allArticles[id] || defaultArticle;

  return (
    <PageTransition>
      <main className="bg-black min-h-screen" data-testid="blog-article-page">
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30" />
          </div>
          
          <div className="relative z-10 max-w-[800px] mx-auto px-6 lg:px-12 py-20 w-full">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6">
              <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-sm">Back to Blog</span>
              </Link>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Link to={`/blog/category/${article.categorySlug}`} className="inline-block px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/10 mb-4">
                <span className="text-xs text-white uppercase tracking-wider">{article.category}</span>
              </Link>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">{article.title}</h1>
            </motion.div>
          </div>
        </section>

        {/* Article Meta */}
        <section className="py-8 border-b border-white/10">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img src={article.authorImage} alt={article.author} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="text-white font-medium">{article.author}</p>
                  <div className="flex items-center gap-4 text-white/40 text-sm">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {article.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {article.readTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <span className="text-white/40 text-sm mr-2">Share:</span>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-16 lg:py-24">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="prose prose-invert prose-lg max-w-none
                prose-headings:font-bold prose-headings:text-white
                prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4
                prose-p:text-white/70 prose-p:leading-relaxed prose-p:mb-6
                prose-blockquote:border-l-white/20 prose-blockquote:text-white/60 prose-blockquote:italic prose-blockquote:pl-6 prose-blockquote:my-8
                prose-a:text-white prose-a:underline prose-a:underline-offset-4
                prose-strong:text-white
              "
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>
        </article>

        {/* Author Bio */}
        <section className="py-12 border-t border-white/10">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12">
            <div className="flex items-start gap-6 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
              <img src={article.authorImage} alt={article.author} className="w-16 h-16 rounded-full object-cover" />
              <div>
                <p className="text-white/40 text-sm mb-1">Written by</p>
                <p className="text-xl font-bold text-white mb-2">{article.author}</p>
                <p className="text-white/50 text-sm">Content creator and strategist at Ukiyo Productions. Passionate about helping brands tell their stories.</p>
              </div>
            </div>
          </div>
        </section>

        {/* More Articles CTA */}
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[800px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Enjoyed this article?</h2>
            <p className="text-white/50 mb-8">Explore more insights on our blog.</p>
            <Link to="/blog" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors">
              View All Articles
            </Link>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default BlogArticlePage;
