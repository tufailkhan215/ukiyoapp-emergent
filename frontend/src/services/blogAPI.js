// Blog API Service - Fetches posts from backend
const API_URL = process.env.REACT_APP_BACKEND_URL || '';

class BlogAPI {
  constructor() {
    this.cache = new Map();
    this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
  }

  async fetchPosts(options = {}) {
    const { status = 'published', category, limit = 20, skip = 0 } = options;
    const cacheKey = `posts-${status}-${category || 'all'}-${limit}-${skip}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      return cached.data;
    }

    try {
      let url = `${API_URL}/api/blog/public/posts?limit=${limit}&skip=${skip}`;
      if (status) url += `&status=${status}`;
      if (category) url += `&category=${encodeURIComponent(category)}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('API request failed');
      
      const posts = await response.json();
      this.cache.set(cacheKey, { data: posts, timestamp: Date.now() });
      return posts;
    } catch (error) {
      console.warn('Failed to fetch blog posts from backend:', error.message);
      return null;
    }
  }

  async fetchPostBySlug(slug) {
    try {
      const response = await fetch(`${API_URL}/api/blog/public/posts/${slug}`);
      if (!response.ok) throw new Error('API request failed');
      return await response.json();
    } catch (error) {
      console.warn('Failed to fetch post:', error.message);
      return null;
    }
  }

  async fetchFeaturedPosts(limit = 3) {
    return this.fetchPosts({ status: 'published', limit });
  }

  async fetchCategories() {
    try {
      const response = await fetch(`${API_URL}/api/blog/categories`);
      if (!response.ok) throw new Error('API request failed');
      return await response.json();
    } catch (error) {
      console.warn('Failed to fetch categories:', error.message);
      return null;
    }
  }

  clearCache() {
    this.cache.clear();
  }
}

export const blogAPI = new BlogAPI();
export default blogAPI;
