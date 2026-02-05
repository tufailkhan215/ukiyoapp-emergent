// Shop API Service - Fetches products from backend with fallback to mock data
const API_URL = process.env.REACT_APP_BACKEND_URL || '';

// Map backend categories to frontend shop slugs
const categoryMapping = {
  'templates': 'automation-templates',
  'automation-templates': 'automation-templates',
  'courses': 'courses',
  'ai-agents': 'ai-agents',
  'shopify-sections': 'shopify-sections'
};

const reverseMapping = {
  'automation-templates': 'templates',
  'courses': 'courses',
  'ai-agents': 'ai-agents',
  'shopify-sections': 'shopify-sections'
};

class ShopAPI {
  constructor() {
    this.cache = new Map();
    this.cacheExpiry = 5 * 60 * 1000; // 5 minutes
  }

  async fetchProducts(category = null) {
    const cacheKey = `products-${category || 'all'}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
      return cached.data;
    }

    try {
      // Use public endpoint (no auth required)
      let url = `${API_URL}/api/digital-products/public/products?limit=100`;
      if (category) {
        // Map frontend category to backend category
        const backendCategory = reverseMapping[category] || category;
        url += `&category=${encodeURIComponent(backendCategory)}`;
      }

      const response = await fetch(url);
      if (!response.ok) throw new Error('API request failed');
      
      const products = await response.json();
      
      // Transform backend products to frontend format
      const transformed = products.map(p => this.transformProduct(p));
      
      this.cache.set(cacheKey, { data: transformed, timestamp: Date.now() });
      return transformed;
    } catch (error) {
      console.warn('Failed to fetch from backend, will use mock data:', error.message);
      return null; // Return null to signal fallback to mock data
    }
  }

  async fetchProductBySlug(category, slug) {
    try {
      // Use public endpoint to fetch single product
      const response = await fetch(`${API_URL}/api/digital-products/public/products/${slug}`);
      if (!response.ok) {
        // Fallback to list search
        const products = await this.fetchProducts(category);
        if (products) {
          return products.find(p => p.slug === slug || p.id === slug);
        }
        return null;
      }
      const product = await response.json();
      return this.transformProduct(product);
    } catch (error) {
      console.warn('Failed to fetch product:', error.message);
      return null;
    }
  }

  transformProduct(backendProduct) {
    // Transform backend product format to frontend format
    return {
      id: backendProduct.id,
      slug: backendProduct.slug,
      name: backendProduct.name,
      price: backendProduct.price || 0,
      category: categoryMapping[backendProduct.category] || backendProduct.category,
      description: backendProduct.description || backendProduct.short_description || '',
      image: backendProduct.featured_image || this.getDefaultImage(backendProduct.category),
      features: backendProduct.tags || [],
      // Additional fields that might be needed
      short_description: backendProduct.short_description,
      compare_price: backendProduct.compare_price,
      gallery_images: backendProduct.gallery_images || [],
      fulfillment_type: backendProduct.fulfillment_type,
      meta_title: backendProduct.meta_title,
      meta_description: backendProduct.meta_description,
      asset_count: backendProduct.asset_count || 0,
      total_downloads: backendProduct.total_downloads || 0,
      // For backwards compatibility
      includes: backendProduct.tags || [],
      outcomes: backendProduct.tags || [],
      capabilities: backendProduct.tags || [],
      useCases: []
    };
  }

  getDefaultImage(category) {
    const images = {
      'templates': 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
      'automation-templates': 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80',
      'courses': 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
      'ai-agents': 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80',
      'shopify-sections': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop'
    };
    return images[category] || images['templates'];
  }

  clearCache() {
    this.cache.clear();
  }
}

export const shopAPI = new ShopAPI();
export default shopAPI;
