import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

// Category data
const categoryData = {
  'creative-spotlight': {
    title: 'Creative Spotlight',
    subtitle: 'Celebrating Artists, Innovators & Creators',
    description: 'Highlighting the incredible talents of artists, innovators, and musicians from all avenues of art. Explore their stories, creative processes, and groundbreaking contributions to culture.',
    heroImage: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=1200&q=80',
    color: '#E53E3E',
    articles: [
      {
        title: 'The Rise of Digital Art: NFTs and Beyond',
        slug: 'rise-of-digital-art-nfts',
        excerpt: 'How digital artists are reshaping the art world and creating new paradigms for creative expression and ownership.',
        category: 'Digital Art',
        image: 'https://images.unsplash.com/photo-1634017839464-5c339afa0df5?w=800&q=80',
        date: 'Jan 12, 2025',
        readTime: '8 min read'
      },
      {
        title: 'Interview: Studio Ghibli\'s Influence on Modern Animation',
        slug: 'studio-ghibli-influence',
        excerpt: 'Exploring how one studio transformed the animation industry and continues to inspire creators worldwide.',
        category: 'Animation',
        image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=800&q=80',
        date: 'Jan 8, 2025',
        readTime: '12 min read'
      },
      {
        title: 'The Art of Brand Photography',
        slug: 'art-of-brand-photography',
        excerpt: 'Master the techniques that make brand imagery memorable and effective in today\'s visual-first world.',
        category: 'Photography',
        image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&q=80',
        date: 'Jan 5, 2025',
        readTime: '6 min read'
      },
      {
        title: 'Music Production in the AI Era',
        slug: 'music-production-ai-era',
        excerpt: 'How artificial intelligence is transforming music creation while preserving artistic authenticity.',
        category: 'Music',
        image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80',
        date: 'Dec 28, 2024',
        readTime: '10 min read'
      },
      {
        title: 'Typography Trends for 2025',
        slug: 'typography-trends-2025',
        excerpt: 'The fonts and type treatments that will define visual communication in the coming year.',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
        date: 'Dec 20, 2024',
        readTime: '7 min read'
      },
      {
        title: 'Behind the Scenes: Creating Viral Visual Content',
        slug: 'creating-viral-visual-content',
        excerpt: 'The strategy and creative process behind content that captures millions of views.',
        category: 'Content',
        image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&q=80',
        date: 'Dec 15, 2024',
        readTime: '9 min read'
      }
    ]
  },
  'tech-products': {
    title: 'Tech & Products',
    subtitle: 'Innovation at Your Fingertips',
    description: 'Explore the exciting world of technology! The latest gadgets, innovative products, and groundbreaking tech that\'s changing how we live, work, and connect.',
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80',
    color: '#3182CE',
    articles: [
      {
        title: 'The Best AI Tools for Creators in 2025',
        slug: 'best-ai-tools-creators-2025',
        excerpt: 'A comprehensive guide to the AI-powered tools transforming creative workflows.',
        category: 'AI Tools',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
        date: 'Jan 14, 2025',
        readTime: '15 min read'
      },
      {
        title: 'Smart Home Automation: Complete Guide',
        slug: 'smart-home-automation-guide',
        excerpt: 'Everything you need to know about creating a connected, intelligent home.',
        category: 'Smart Home',
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
        date: 'Jan 10, 2025',
        readTime: '12 min read'
      },
      {
        title: 'Productivity Apps That Actually Work',
        slug: 'productivity-apps-that-work',
        excerpt: 'Cut through the noise: these are the tools that will genuinely boost your output.',
        category: 'Productivity',
        image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
        date: 'Jan 6, 2025',
        readTime: '8 min read'
      },
      {
        title: 'The Future of Wearable Technology',
        slug: 'future-wearable-technology',
        excerpt: 'From health monitoring to augmented reality—what\'s next for wearables.',
        category: 'Wearables',
        image: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=800&q=80',
        date: 'Dec 30, 2024',
        readTime: '10 min read'
      },
      {
        title: 'Electric Vehicles: 2025 Buying Guide',
        slug: 'electric-vehicles-buying-guide',
        excerpt: 'Navigate the EV market with confidence using our comprehensive comparison.',
        category: 'Automotive',
        image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80',
        date: 'Dec 22, 2024',
        readTime: '14 min read'
      },
      {
        title: 'Cybersecurity for Small Businesses',
        slug: 'cybersecurity-small-businesses',
        excerpt: 'Essential security practices every business owner needs to implement now.',
        category: 'Security',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
        date: 'Dec 18, 2024',
        readTime: '11 min read'
      }
    ]
  },
  'culinary-hub': {
    title: 'Culinary Hub',
    subtitle: 'Where Flavor Meets Creativity',
    description: 'Dive into a world of culinary delights through our expertly curated food blog. From mouth-watering recipes and restaurant reviews to chef interviews and global cuisine explorations.',
    heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
    color: '#D69E2E',
    articles: [
      {
        title: 'The Art of Plating: Restaurant-Level Presentation',
        slug: 'art-of-plating-presentation',
        excerpt: 'Transform your home cooking into Instagram-worthy masterpieces with these pro techniques.',
        category: 'Technique',
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80',
        date: 'Jan 13, 2025',
        readTime: '7 min read'
      },
      {
        title: 'Street Food Around the World',
        slug: 'street-food-around-world',
        excerpt: 'A culinary journey through the most delicious street food cultures from Tokyo to Mexico City.',
        category: 'World Cuisine',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
        date: 'Jan 9, 2025',
        readTime: '10 min read'
      },
      {
        title: 'Interview: Rising Star Chefs of 2025',
        slug: 'rising-star-chefs-2025',
        excerpt: 'Meet the innovative culinary minds reshaping the restaurant industry.',
        category: 'Interviews',
        image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80',
        date: 'Jan 4, 2025',
        readTime: '12 min read'
      },
      {
        title: 'Plant-Based Cooking Masterclass',
        slug: 'plant-based-cooking-masterclass',
        excerpt: 'Elevate your vegetarian and vegan cooking with these game-changing recipes.',
        category: 'Recipes',
        image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
        date: 'Dec 29, 2024',
        readTime: '9 min read'
      },
      {
        title: 'Wine Pairing: The Complete Guide',
        slug: 'wine-pairing-complete-guide',
        excerpt: 'Master the art of matching wine with food for unforgettable dining experiences.',
        category: 'Wine',
        image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80',
        date: 'Dec 21, 2024',
        readTime: '11 min read'
      },
      {
        title: 'Kitchen Tools Every Home Chef Needs',
        slug: 'kitchen-tools-home-chef',
        excerpt: 'The essential equipment that will transform your cooking, according to professional chefs.',
        category: 'Equipment',
        image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
        date: 'Dec 16, 2024',
        readTime: '8 min read'
      }
    ]
  },
  'travel-experiences': {
    title: 'Travel & Experiences',
    subtitle: 'Discover the World\'s Wonders',
    description: 'Discover the beauty of the world! Breathtaking destinations, unique adventures, and cultural experiences that inspire wanderlust and create unforgettable memories.',
    heroImage: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80',
    color: '#38A169',
    articles: [
      {
        title: 'Hidden Gems of Southeast Asia',
        slug: 'hidden-gems-southeast-asia',
        excerpt: 'Escape the tourist crowds and discover the most breathtaking lesser-known destinations.',
        category: 'Destinations',
        image: 'https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80',
        date: 'Jan 11, 2025',
        readTime: '10 min read'
      },
      {
        title: 'Sustainable Travel: A Practical Guide',
        slug: 'sustainable-travel-practical-guide',
        excerpt: 'How to minimize your environmental impact while maximizing your travel experiences.',
        category: 'Sustainable',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80',
        date: 'Jan 7, 2025',
        readTime: '8 min read'
      },
      {
        title: 'The Ultimate Road Trip Planner',
        slug: 'ultimate-road-trip-planner',
        excerpt: 'Everything you need to plan the perfect road trip adventure, from routes to must-stops.',
        category: 'Road Trips',
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
        date: 'Jan 3, 2025',
        readTime: '12 min read'
      },
      {
        title: 'Luxury vs. Budget Travel: What\'s Worth It?',
        slug: 'luxury-vs-budget-travel',
        excerpt: 'Where to splurge and where to save for the best value travel experiences.',
        category: 'Tips',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
        date: 'Dec 27, 2024',
        readTime: '9 min read'
      },
      {
        title: 'Solo Travel: Safety and Adventure',
        slug: 'solo-travel-safety-adventure',
        excerpt: 'Expert tips for traveling alone confidently and making the most of your independence.',
        category: 'Solo Travel',
        image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
        date: 'Dec 19, 2024',
        readTime: '11 min read'
      },
      {
        title: 'Cultural Immersion: Beyond Tourism',
        slug: 'cultural-immersion-beyond-tourism',
        excerpt: 'How to connect authentically with local cultures and create meaningful travel experiences.',
        category: 'Culture',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
        date: 'Dec 14, 2024',
        readTime: '10 min read'
      }
    ]
  }
};

// Article card component
const ArticleCard = ({ article, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.1 }}
    className="group"
  >
    <Link to={`/blog/${article.slug}`}>
      <div className="relative aspect-[4/3] overflow-hidden mb-5 shadow-sm">
        <img
          src={article.image}
          alt={article.title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-full">
          <span className="text-xs text-white uppercase tracking-wider">{article.category}</span>
        </div>
      </div>
      <span className="text-black/40 text-xs mb-2 block">{article.date} • {article.readTime}</span>
      <h3 className="text-xl font-bold text-black mb-2 group-hover:text-black/80 transition-colors leading-tight">
        {article.title}
      </h3>
      <p className="text-black/40 text-sm leading-relaxed line-clamp-2">{article.excerpt}</p>
    </Link>
  </motion.div>
);

// Featured article component
const FeaturedArticle = ({ article }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="group"
  >
    <Link to={`/blog/${article.slug}`}>
      <div className="grid lg:grid-cols-2 gap-8 items-center bg-white shadow-md border border-black/5 overflow-hidden">
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute top-4 left-4 px-3 py-1 bg-black/80 backdrop-blur-sm rounded-full">
            <span className="text-xs text-white uppercase tracking-wider">{article.category}</span>
          </div>
        </div>
        <div className="p-8">
          <span className="text-black/40 text-sm mb-4 block">{article.date} • {article.readTime}</span>
          <h2 className="text-2xl md:text-3xl font-bold text-black mb-4 group-hover:text-black/80 transition-colors leading-tight">
            {article.title}
          </h2>
          <p className="text-black/50 leading-relaxed mb-6">{article.excerpt}</p>
          <div className="inline-flex items-center gap-2 text-black/60 group-hover:text-black transition-colors">
            <span className="text-sm uppercase tracking-wider">Read Article</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>
    </Link>
  </motion.div>
);

const BlogCategoryPage = () => {
  const { categoryId } = useParams();
  const category = categoryData[categoryId];

  if (!category) {
    return (
      <PageTransition>
        <main className="bg-[#fafafa] min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-black mb-4">Category Not Found</h1>
            <Link to="/blog" className="text-black/60 hover:text-black inline-flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </main>
      </PageTransition>
    );
  }

  const featuredArticle = category.articles[0];
  const otherArticles = category.articles.slice(1);

  return (
    <PageTransition>
      <main className="bg-[#fafafa] min-h-screen" data-testid={`blog-category-${categoryId}`}>
        {/* Hero */}
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={category.heroImage}
              alt={category.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
          </div>
          
          <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6"
            >
              <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors group">
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                <span className="text-sm">Back to Blog</span>
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="text-[10px] font-medium text-white/50 tracking-[0.3em] uppercase block mb-4">(Category)</span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
                {category.title}
              </h1>
              <p className="text-xl text-white/70 max-w-2xl">
                {category.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Description */}
        <section className="py-16 lg:py-20">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl text-black/60 max-w-3xl leading-relaxed"
            >
              {category.description}
            </motion.p>
          </div>
        </section>

        {/* Featured Article */}
        <section className="py-12 lg:py-16">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <span className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-4">(Featured)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-black">
                Top <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">Story</span>
              </h2>
            </motion.div>
            
            <FeaturedArticle article={featuredArticle} />
          </div>
        </section>

        {/* All Articles */}
        <section className="py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <span className="text-[10px] font-medium text-black/40 tracking-[0.3em] uppercase block mb-4">(All Articles)</span>
              <h2 className="text-3xl md:text-4xl font-bold text-black">
                More in <span className="text-transparent bg-clip-text bg-gradient-to-r from-black via-black/60 to-black/30">{category.title}</span>
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {otherArticles.map((article, index) => (
                <ArticleCard key={article.slug} article={article} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Back to Blog CTA */}
        <section className="py-16 lg:py-24">
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/5 to-transparent" />
          
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                Explore More Categories
              </h2>
              <p className="text-black/50 mb-8 max-w-xl mx-auto">
                Discover more insights across creativity, technology, food, and travel.
              </p>
              <Link to="/blog">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group px-8 py-4 bg-black text-white rounded-full font-semibold inline-flex items-center gap-2"
                >
                  View All Categories
                  <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default BlogCategoryPage;
