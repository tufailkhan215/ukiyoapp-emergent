// Case Studies API Service
// Fetches case studies and brand activations from the backend

const API_URL = process.env.REACT_APP_BACKEND_URL || '';

export const caseStudiesAPI = {
  // Get all published case studies
  async getPublicCaseStudies(options = {}) {
    const { category, featured, limit = 50 } = options;
    let url = `${API_URL}/api/case-studies/public?limit=${limit}`;
    if (category) url += `&category=${category}`;
    if (featured !== undefined) url += `&featured=${featured}`;
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch case studies');
    return response.json();
  },

  // Get a single case study by slug or ID
  async getCaseStudy(slugOrId) {
    const response = await fetch(`${API_URL}/api/case-studies/public/${slugOrId}`);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error('Failed to fetch case study');
    }
    return response.json();
  },

  // Get brand activations for gallery
  async getBrandActivations() {
    const response = await fetch(`${API_URL}/api/case-studies/activations/public`);
    if (!response.ok) throw new Error('Failed to fetch brand activations');
    return response.json();
  },

  // Transform backend case study to frontend format
  transformCaseStudy(backendData) {
    if (!backendData) return null;
    
    return {
      id: backendData.id || backendData.slug,
      slug: backendData.slug,
      client: backendData.client,
      title: backendData.title,
      subtitle: backendData.subtitle,
      category: backendData.category,
      industry: backendData.industry,
      heroImage: backendData.hero_image,
      thumbnailImage: backendData.thumbnail_image,
      galleryImages: backendData.gallery_images || [],
      featured: backendData.featured,
      overview: backendData.overview || { challenge: '', solution: '', results: '' },
      expectations: backendData.expectations || [],
      outcomes: backendData.outcomes || [],
      services: (backendData.services || []).map(s => ({
        title: s.title,
        description: s.description,
        features: s.features || [],
        image: s.image
      })),
      stats: (backendData.stats || []).map(s => ({
        value: s.value,
        label: s.label,
        desc: s.desc
      })),
      testimonial: backendData.testimonial || null,
      relatedCaseStudies: backendData.related_case_studies || []
    };
  },

  // Transform brand activations to frontend format
  transformBrandActivations(backendData) {
    if (!backendData) return { brandShowcase: [], travelExperience: [] };
    
    return {
      brandShowcase: (backendData.brandShowcase || []).map(item => ({
        name: item.name,
        category: item.category,
        image: item.image,
        description: item.description
      })),
      travelExperience: (backendData.travelExperience || []).map(item => ({
        name: item.name,
        category: item.category,
        image: item.image,
        description: item.description
      }))
    };
  }
};

export default caseStudiesAPI;
