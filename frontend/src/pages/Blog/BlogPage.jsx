import React from 'react';
import PageTransition from '../../components/layout/PageTransition';
import BlogHero from './BlogHero';
import { FeaturedPost, BlogCard } from './BlogCards';
import { blogPosts } from '../../data/mock';

const BlogPage = () => {
  const featuredPost = blogPosts[0];
  const otherPosts = blogPosts.slice(1);

  return (
    <PageTransition>
      <main className="bg-black min-h-screen">
        <BlogHero />
        
        <section className="py-16 lg:py-24 border-t border-white/10">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <FeaturedPost post={featuredPost} />
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherPosts.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageTransition>
  );
};

export default BlogPage;