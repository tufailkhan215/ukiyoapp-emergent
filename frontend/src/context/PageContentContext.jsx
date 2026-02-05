// Page Content Context - Provides CMS data to frontend components
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { pageContentAPI } from '../services/pageContentAPI';

// Context
const PageContentContext = createContext(null);

// Hook to use page content
export const usePageContent = () => {
  const context = useContext(PageContentContext);
  if (!context) {
    throw new Error('usePageContent must be used within PageContentProvider');
  }
  return context;
};

// Hook to get a specific section's field value
export const useSectionContent = (pageId, sectionId) => {
  const { pages, loading } = usePageContent();
  
  const page = pages[pageId];
  if (!page || loading) return { fields: {}, loading };
  
  const section = page.sections?.find(s => s.id === sectionId);
  if (!section) return { fields: {}, loading: false };
  
  // Convert fields array to object for easy access
  const fields = {};
  section.fields?.forEach(field => {
    fields[field.id] = field.value;
  });
  
  return { fields, section, loading: false, enabled: section.enabled };
};

// Helper to get field value with fallback
export const getFieldValue = (section, fieldId, fallback = '') => {
  if (!section?.fields) return fallback;
  const field = section.fields.find(f => f.id === fieldId);
  return field?.value || fallback;
};

// Provider component
export const PageContentProvider = ({ children }) => {
  const [pages, setPages] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all pages on mount
  useEffect(() => {
    loadAllPages();
  }, []);

  const loadAllPages = async () => {
    setLoading(true);
    try {
      const allPages = await pageContentAPI.getAllPublicPages();
      const pagesMap = {};
      allPages.forEach(page => {
        pagesMap[page.page_id] = page;
      });
      setPages(pagesMap);
    } catch (err) {
      setError(err.message);
      console.error('Failed to load pages:', err);
    }
    setLoading(false);
  };

  const getPage = useCallback((pageId) => {
    return pages[pageId] || null;
  }, [pages]);

  const getSection = useCallback((pageId, sectionId) => {
    const page = pages[pageId];
    if (!page) return null;
    return page.sections?.find(s => s.id === sectionId) || null;
  }, [pages]);

  const getSectionFields = useCallback((pageId, sectionId) => {
    const section = getSection(pageId, sectionId);
    if (!section) return {};
    
    const fields = {};
    section.fields?.forEach(field => {
      fields[field.id] = field.value;
    });
    return fields;
  }, [getSection]);

  const refreshPage = useCallback(async (pageId) => {
    try {
      const page = await pageContentAPI.getPublicPage(pageId);
      if (page) {
        setPages(prev => ({ ...prev, [pageId]: page }));
      }
    } catch (err) {
      console.error('Failed to refresh page:', err);
    }
  }, []);

  const value = {
    pages,
    loading,
    error,
    getPage,
    getSection,
    getSectionFields,
    refreshPage,
    reload: loadAllPages
  };

  return (
    <PageContentContext.Provider value={value}>
      {children}
    </PageContentContext.Provider>
  );
};

export default PageContentContext;
