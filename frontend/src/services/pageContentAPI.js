// Page Content API Service
const API_URL = process.env.REACT_APP_BACKEND_URL || '';

export const pageContentAPI = {
  // Get public page content (for frontend display)
  async getPublicPage(pageId) {
    try {
      const response = await fetch(`${API_URL}/api/pages/public/${pageId}`);
      if (!response.ok) throw new Error('Page not found');
      return await response.json();
    } catch (error) {
      console.warn(`Failed to fetch page content for ${pageId}:`, error);
      return null;
    }
  },

  // Get all public pages
  async getAllPublicPages() {
    try {
      const response = await fetch(`${API_URL}/api/pages/public`);
      if (!response.ok) throw new Error('Failed to fetch pages');
      return await response.json();
    } catch (error) {
      console.warn('Failed to fetch pages:', error);
      return [];
    }
  },

  // Get page for admin editing
  async getPage(pageId, token) {
    const response = await fetch(`${API_URL}/api/pages/${pageId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Page not found');
    return await response.json();
  },

  // Update page content
  async updatePage(pageId, data, token) {
    const response = await fetch(`${API_URL}/api/pages/${pageId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update page');
    return await response.json();
  },

  // Update page sections
  async updateSections(pageId, sections, token) {
    const response = await fetch(`${API_URL}/api/pages/${pageId}/sections`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(sections)
    });
    if (!response.ok) throw new Error('Failed to update sections');
    return await response.json();
  },

  // Publish page
  async publishPage(pageId, token) {
    const response = await fetch(`${API_URL}/api/pages/${pageId}/publish`, {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!response.ok) throw new Error('Failed to publish');
    return await response.json();
  }
};

export default pageContentAPI;
