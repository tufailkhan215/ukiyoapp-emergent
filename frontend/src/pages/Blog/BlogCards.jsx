import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeaturedPost = ({ post }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mb-20"
    >
      <Link to={`/blog/${post.id}`} className="group block">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative aspect-[16/10] rounded-2xl lg:rounded-3xl overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="inline-block px-3 py-1 text-xs font-medium bg-violet-500 text-white rounded-full">
                Featured
              </span>
            </div>
          </div>
          
          <div className="lg:py-8">
            <div className="flex items-center gap-4 text-white/40 text-sm mb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </span>
            </div>
            <span className="inline-block text-sm font-medium text-violet-400 mb-3">{post.category}</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-violet-300 transition-colors">
              {post.title}
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-6">{post.excerpt}</p>
            <div className="inline-flex items-center gap-2 text-white font-medium group-hover:text-violet-400 transition-colors">
              Read Article
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

const BlogCard = ({ post, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link to={`/blog/${post.id}`} className="group block">
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-5">
          <img
            src={post.image}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4">
            <span className="inline-block px-3 py-1 text-xs font-medium bg-white/10 backdrop-blur-sm text-white rounded-full">
              {post.category}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-white/40 text-sm mb-3">
          <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
          {post.title}
        </h3>
        <p className="text-white/50 line-clamp-2">{post.excerpt}</p>
      </Link>
    </motion.div>
  );
};

export { FeaturedPost, BlogCard };