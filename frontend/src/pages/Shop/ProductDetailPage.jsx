import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowLeft, ArrowRight, Check, Download, Star, Clock, Users, Zap, Shield, 
  Play, Bot, Layout, Workflow, GraduationCap, ShoppingCart,
  ChevronDown, ChevronUp, Heart, Share2, Sparkles
} from 'lucide-react';
import PageTransition from '../../components/layout/PageTransition';
import { automationTemplates, courses, aiAgents, getAllShopifySections } from '../../data/membershipData';
import { AnimatedCounter } from '../../components/common/CinematicEffects';
import ProductInfographics from '../../components/shop/ProductInfographics';
import { LiveDownloadCounter, RatingStars, SocialProofBanner } from '../../components/common/SocialProof';
import { shopAPI } from '../../services/shopAPI';

// Simple floating orbs background
const ProductBackground = ({ category }) => {
  const colorMap = {
    'automation-templates': ['#3B82F6', '#06B6D4'],
    'courses': ['#8B5CF6', '#EC4899'],
    'ai-agents': ['#10B981', '#14B8A6'],
    'shopify-sections': ['#F59E0B', '#F97316']
  };
  
  const colors = colorMap[category] || colorMap['automation-templates'];
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: '600px',
          height: '600px',
          background: `radial-gradient(circle, ${colors[0]}15, transparent 70%)`,
          left: '10%',
          top: '20%',
        }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full blur-3xl"
        style={{
          width: '500px',
          height: '500px',
          background: `radial-gradient(circle, ${colors[1]}10, transparent 70%)`,
          right: '10%',
          bottom: '20%',
        }}
        animate={{ x: [0, -30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

// Stat Card with Animation
const StatCardAnimated = ({ value, label, icon: Icon, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, '')) || 0;
  const suffix = value.replace(/[0-9.]/g, '');
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay }}
      className="text-center p-4 rounded-xl bg-white/[0.02] border border-white/10"
    >
      <Icon className="w-6 h-6 text-white/40 mx-auto mb-2" />
      <div className="text-2xl font-bold text-white">
        <AnimatedCounter end={numericValue} suffix={suffix} duration={2} />
      </div>
      <div className="text-white/40 text-xs">{label}</div>
    </motion.div>
  );
};

// Helper to get product by slug - tries backend first, then mock data
const getProductBySlug = (slug) => {
  // Search in all mock product arrays as fallback
  const allProducts = [
    ...automationTemplates.map(p => ({ ...p, category: 'automation-templates', categoryName: 'Automation Template' })),
    ...courses.map(p => ({ ...p, category: 'courses', categoryName: 'Course' })),
    ...aiAgents.map(p => ({ ...p, category: 'ai-agents', categoryName: 'AI Agent' })),
    ...getAllShopifySections().map(p => ({ ...p, category: 'shopify-sections', categoryName: 'Shopify Section' }))
  ];
  
  return allProducts.find(p => p.slug === slug || p.id === slug);
};

// Map category to display name
const getCategoryName = (category) => {
  const names = {
    'automation-templates': 'Automation Template',
    'templates': 'Automation Template',
    'courses': 'Course',
    'ai-agents': 'AI Agent',
    'shopify-sections': 'Shopify Section'
  };
  return names[category] || 'Product';
};

// FAQ Accordion Item
const FaqItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-white/10">
    <button onClick={onClick} className="w-full py-5 flex items-center justify-between text-left">
      <span className="text-white font-medium pr-4">{question}</span>
      {isOpen ? <ChevronUp className="w-5 h-5 text-white/40" /> : <ChevronDown className="w-5 h-5 text-white/40" />}
    </button>
    <motion.div
      initial={false}
      animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
      className="overflow-hidden"
    >
      <p className="pb-5 text-white/50 text-sm leading-relaxed">{answer}</p>
    </motion.div>
  </div>
);

// Feature Card
const FeatureCard = ({ icon: Icon, title, description }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all"
  >
    <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-3">
      <Icon className="w-5 h-5 text-white/60" />
    </div>
    <h4 className="text-white font-medium mb-1">{title}</h4>
    <p className="text-white/40 text-sm">{description}</p>
  </motion.div>
);

const ProductDetailPage = () => {
  const { categorySlug, productSlug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedTab, setSelectedTab] = useState('overview');

  // Fetch product from backend or fallback to mock
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      
      // Try backend first
      const backendProduct = await shopAPI.fetchProductBySlug(categorySlug, productSlug);
      
      if (backendProduct) {
        // Add category name for display
        setProduct({
          ...backendProduct,
          category: categorySlug || backendProduct.category,
          categoryName: getCategoryName(categorySlug || backendProduct.category)
        });
      } else {
        // Fallback to mock data
        const mockProduct = getProductBySlug(productSlug);
        setProduct(mockProduct);
      }
      
      setLoading(false);
    };
    
    fetchProduct();
  }, [categorySlug, productSlug]);

  if (loading) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      </PageTransition>
    );
  }

  if (!product) {
    return (
      <PageTransition>
        <div className="min-h-screen bg-black flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Product Not Found</h1>
            <p className="text-white/50 mb-8">The product you're looking for doesn't exist.</p>
            <Link to="/membership" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full font-semibold">
              <ArrowLeft className="w-4 h-4" /> Back to Shop
            </Link>
          </div>
        </div>
      </PageTransition>
    );
  }

  // Get category icon
  const getCategoryIcon = () => {
    switch(product.category) {
      case 'automation-templates': return Workflow;
      case 'courses': return GraduationCap;
      case 'ai-agents': return Bot;
      case 'shopify-sections': return Layout;
      default: return Zap;
    }
  };

  // Get category color
  const getCategoryColor = () => {
    switch(product.category) {
      case 'automation-templates': return 'from-blue-500 to-cyan-500';
      case 'courses': return 'from-purple-500 to-pink-500';
      case 'ai-agents': return 'from-emerald-500 to-teal-500';
      case 'shopify-sections': return 'from-amber-500 to-orange-500';
      default: return 'from-white/20 to-white/10';
    }
  };

  const CategoryIcon = getCategoryIcon();
  const categoryColor = getCategoryColor();

  // Default FAQs based on product type
  const faqs = [
    { 
      question: 'What do I get with this purchase?', 
      answer: `You'll receive instant access to download the ${product.categoryName}. All files are provided in standard formats that work with the relevant platforms.`
    },
    { 
      question: 'Is there a money-back guarantee?', 
      answer: 'Yes! We offer a 14-day money-back guarantee. If you\'re not satisfied with your purchase, contact us for a full refund.'
    },
    { 
      question: 'Can I use this for client projects?', 
      answer: 'Absolutely! Your purchase includes a commercial license that allows you to use this product for unlimited personal and client projects.'
    },
    { 
      question: 'Do I need any special software?', 
      answer: product.category === 'automation-templates' 
        ? 'You\'ll need a Make.com (formerly Integromat) account to import and use the automation template.'
        : product.category === 'shopify-sections'
        ? 'This works with any Shopify 2.0 theme. No coding knowledge required.'
        : 'No special software is required. We provide detailed setup instructions with your purchase.'
    },
    { 
      question: 'Is support included?', 
      answer: 'Yes, we provide email support for all purchases. Premium members also get access to our private Discord community for faster help.'
    }
  ];

  return (
    <PageTransition>
      <main className="bg-black min-h-screen relative" data-testid="product-detail-page">
        {/* Animated Background */}
        <ProductBackground category={product.category} />
        {/* Breadcrumb */}
        <div className="pt-28 pb-8">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/membership" className="text-white/40 hover:text-white transition-colors">Shop</Link>
              <span className="text-white/20">/</span>
              <Link to={`/shop/${product.category}`} className="text-white/40 hover:text-white transition-colors capitalize">
                {product.category.replace('-', ' ')}
              </Link>
              <span className="text-white/20">/</span>
              <span className="text-white/60 truncate max-w-[200px]">{product.name}</span>
            </div>
          </div>
        </div>

        {/* Product Hero */}
        <section className="pb-16">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              {/* Product Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="relative"
              >
                <div className={`absolute -inset-4 bg-gradient-to-r ${categoryColor} opacity-10 blur-3xl rounded-3xl`} />
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-white/[0.02] border border-white/10">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                  />
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${categoryColor} text-white text-xs font-medium`}>
                      <CategoryIcon className="w-3.5 h-3.5" />
                      {product.categoryName}
                    </div>
                  </div>
                </div>
                
                {/* Thumbnails placeholder */}
                <div className="flex gap-3 mt-4">
                  <div className="w-20 h-20 rounded-lg bg-white/[0.02] border-2 border-white/20" />
                  <div className="w-20 h-20 rounded-lg bg-white/[0.02] border border-white/10" />
                  <div className="w-20 h-20 rounded-lg bg-white/[0.02] border border-white/10" />
                </div>
              </motion.div>

              {/* Product Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-white/40 text-sm">5.0 (24 reviews)</span>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{product.name}</h1>
                
                <p className="text-lg text-white/60 mb-6 leading-relaxed">
                  {product.description || `Premium ${product.categoryName.toLowerCase()} designed to help you work smarter and achieve better results.`}
                </p>

                {/* Features list */}
                {product.features && product.features.length > 0 && (
                  <div className="mb-8">
                    <div className="grid grid-cols-2 gap-3">
                      {product.features.slice(0, 4).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                          <span className="text-white/70 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="text-4xl font-black text-white">
                    {product.price === 0 ? 'Free' : `$${product.price}`}
                  </span>
                  {product.price > 0 && (
                    <span className="text-white/40 line-through">${Math.round(product.price * 1.5)}</span>
                  )}
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg bg-gradient-to-r ${categoryColor} text-white`}
                  >
                    <ShoppingCart className="w-5 h-5" />
                    {product.price === 0 ? 'Download Free' : 'Buy Now'}
                  </motion.button>
                  <button className="flex items-center justify-center gap-2 px-6 py-4 rounded-full font-semibold border border-white/20 text-white hover:bg-white/10 transition-colors">
                    <Heart className="w-5 h-5" />
                    Save
                  </button>
                  <button className="flex items-center justify-center w-14 h-14 rounded-full border border-white/20 text-white/60 hover:bg-white/10 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Trust badges */}
                <div className="flex flex-wrap gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/10">
                  <div className="flex items-center gap-2 text-sm text-white/50">
                    <Download className="w-4 h-4" />
                    <span>Instant Download</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/50">
                    <Shield className="w-4 h-4" />
                    <span>14-Day Guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/50">
                    <Zap className="w-4 h-4" />
                    <span>Lifetime Access</span>
                  </div>
                </div>

                {/* Social Proof */}
                <div className="mt-6">
                  <LiveDownloadCounter 
                    productName={product.name} 
                    baseCount={Math.floor(Math.random() * 500) + 800}
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Social Proof Banner */}
        <div className="py-4 border-y border-white/5 bg-white/[0.01]">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <SocialProofBanner />
          </div>
        </div>

        {/* Tabs Navigation */}
        <section className="border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="flex gap-8 overflow-x-auto">
              {['overview', 'benefits', 'features', 'faqs'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`py-5 text-sm font-medium border-b-2 transition-colors capitalize whitespace-nowrap ${
                    selectedTab === tab 
                      ? 'border-white text-white' 
                      : 'border-transparent text-white/40 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Tab Content */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            {selectedTab === 'overview' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid lg:grid-cols-3 gap-12"
              >
                <div className="lg:col-span-2">
                  <h2 className="text-2xl font-bold text-white mb-6">About This Product</h2>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-white/60 leading-relaxed mb-6">
                      {product.description || `This premium ${product.categoryName.toLowerCase()} is designed to help you work smarter and achieve better results. Built with best practices and extensively tested to ensure reliability.`}
                    </p>
                    <p className="text-white/60 leading-relaxed mb-6">
                      Whether you're a solo creator or part of a larger team, this product will save you countless hours and help you maintain consistency in your work.
                    </p>
                    
                    <h3 className="text-xl font-bold text-white mt-8 mb-4">What's Included</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3 text-white/60">
                        <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>Complete {product.categoryName} files ready to use</span>
                      </li>
                      <li className="flex items-start gap-3 text-white/60">
                        <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>Detailed documentation and setup guide</span>
                      </li>
                      <li className="flex items-start gap-3 text-white/60">
                        <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>Free updates and improvements</span>
                      </li>
                      <li className="flex items-start gap-3 text-white/60">
                        <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>Commercial license for client work</span>
                      </li>
                      <li className="flex items-start gap-3 text-white/60">
                        <Check className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>Email support</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4">Product Details</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between py-3 border-b border-white/10">
                      <span className="text-white/40">Category</span>
                      <span className="text-white">{product.categoryName}</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-white/10">
                      <span className="text-white/40">Version</span>
                      <span className="text-white">1.0</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-white/10">
                      <span className="text-white/40">Last Updated</span>
                      <span className="text-white">Feb 2026</span>
                    </div>
                    <div className="flex justify-between py-3 border-b border-white/10">
                      <span className="text-white/40">License</span>
                      <span className="text-white">Commercial</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedTab === 'benefits' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">Why This {product.categoryName}?</h2>
                  <p className="text-white/50">Real data and metrics that show the value of investing in quality tools.</p>
                </div>
                <ProductInfographics category={product.category} />
              </motion.div>
            )}

            {selectedTab === 'features' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-2xl font-bold text-white mb-8">Key Features</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <FeatureCard icon={Zap} title="Ready to Use" description="Download and start using immediately. No complex setup required." />
                  <FeatureCard icon={Shield} title="Fully Tested" description="Extensively tested to ensure reliability and performance." />
                  <FeatureCard icon={Users} title="Team Friendly" description="Works great for individuals and teams of any size." />
                  <FeatureCard icon={Clock} title="Time Saver" description="Save hours of work with pre-built solutions." />
                  <FeatureCard icon={Download} title="Free Updates" description="Get access to all future updates at no extra cost." />
                  <FeatureCard icon={Star} title="Premium Quality" description="Built with best practices by industry experts." />
                </div>
              </motion.div>
            )}

            {selectedTab === 'faqs' && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-3xl"
              >
                <h2 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h2>
                <div className="rounded-2xl bg-white/[0.02] border border-white/10 px-6">
                  {faqs.map((faq, i) => (
                    <FaqItem
                      key={i}
                      question={faq.question}
                      answer={faq.answer}
                      isOpen={openFaq === i}
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </section>

        {/* Membership CTA */}
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
            <div className="relative rounded-3xl overflow-hidden">
              <div className={`absolute inset-0 bg-gradient-to-r ${categoryColor} opacity-10`} />
              <div className="relative p-8 md:p-12 lg:p-16">
                <div className="max-w-2xl">
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Get Unlimited Access
                  </h2>
                  <p className="text-lg text-white/60 mb-8">
                    Join our membership and get this product plus 100+ more for one monthly price. 
                    Download everything, cancel anytime.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      to="/membership"
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-full font-semibold hover:bg-gray-200 transition-colors"
                    >
                      View Membership Plans
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <Link
                      to={`/shop/${product.category}`}
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 text-white rounded-full font-semibold hover:bg-white/10 transition-colors"
                    >
                      Browse More {product.categoryName}s
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default ProductDetailPage;
