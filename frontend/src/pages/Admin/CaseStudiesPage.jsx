// Case Studies Management Page for Admin CMS
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Briefcase, Plus, Search, Filter, MoreVertical, Edit2, Trash2, 
  Eye, Star, Tag, Globe, X, AlertCircle,
  ArrowLeft, ChevronDown, Image as ImageIcon, Save, Upload, Layers
} from 'lucide-react';
import { api } from './AdminDashboard';

// Format date
const formatDate = (dateString) => {
  if (!dateString) return '-';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Status badge colors
const statusColors = {
  draft: 'bg-amber-500/20 text-amber-400',
  published: 'bg-emerald-500/20 text-emerald-400'
};

// ================== CASE STUDIES LIST ==================

export const CaseStudiesList = () => {
  const [caseStudies, setCaseStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const navigate = useNavigate();

  const fetchCaseStudies = useCallback(async () => {
    try {
      let url = '/api/case-studies/?limit=50';
      if (statusFilter) url += `&status=${statusFilter}`;
      const data = await api.get(url);
      
      // Filter by search term client-side
      let filtered = data;
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = data.filter(cs => 
          cs.client?.toLowerCase().includes(term) || 
          cs.title?.toLowerCase().includes(term)
        );
      }
      setCaseStudies(filtered);
    } catch (err) {
      console.error('Failed to fetch case studies:', err);
    }
    setLoading(false);
  }, [statusFilter, searchTerm]);

  useEffect(() => {
    fetchCaseStudies();
  }, [fetchCaseStudies]);

  const handleDelete = async (caseId) => {
    if (!window.confirm('Are you sure you want to delete this case study?')) return;
    try {
      await api.delete(`/api/case-studies/${caseId}`);
      fetchCaseStudies();
    } catch (err) {
      alert('Failed to delete case study');
    }
  };

  return (
    <div className="space-y-6" data-testid="case-studies-list">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Case Studies</h1>
          <p className="text-white/50 mt-1">Manage your portfolio and case studies</p>
        </div>
        <button
          onClick={() => navigate('/admin/case-studies/new')}
          className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-colors"
          data-testid="create-case-study-btn"
        >
          <Plus className="w-5 h-5" />
          New Case Study
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search case studies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
            data-testid="search-case-studies"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30"
          data-testid="status-filter"
        >
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
        </select>
      </div>

      {/* Case Studies Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="aspect-[4/3] bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : caseStudies.length === 0 ? (
        <div className="text-center py-16">
          <Briefcase className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <p className="text-white/50">No case studies found</p>
          <button
            onClick={() => navigate('/admin/case-studies/new')}
            className="mt-4 px-4 py-2 bg-white/10 text-white rounded-lg hover:bg-white/20"
          >
            Create your first case study
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {caseStudies.map((cs) => (
            <motion.div
              key={cs.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="group relative bg-white/5 rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors"
              data-testid={`case-study-card-${cs.slug}`}
            >
              {/* Thumbnail */}
              <div className="aspect-video relative">
                {cs.thumbnail_image || cs.hero_image ? (
                  <img
                    src={cs.thumbnail_image || cs.hero_image}
                    alt={cs.client}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                    <Briefcase className="w-8 h-8 text-white/20" />
                  </div>
                )}
                
                {/* Status Badge */}
                <div className="absolute top-3 left-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[cs.status] || statusColors.draft}`}>
                    {cs.status || 'draft'}
                  </span>
                </div>
                
                {/* Featured Badge */}
                {cs.featured && (
                  <div className="absolute top-3 right-3">
                    <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  </div>
                )}
              </div>
              
              {/* Content */}
              <div className="p-4">
                <h3 className="text-white font-semibold line-clamp-1">{cs.client}</h3>
                <p className="text-white/50 text-sm mt-1 line-clamp-2">{cs.title}</p>
                
                <div className="flex items-center gap-4 mt-3 text-xs text-white/40">
                  {cs.category && (
                    <span className="flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {cs.category}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {cs.views || 0} views
                  </span>
                </div>
                
                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/10">
                  <button
                    onClick={() => navigate(`/admin/case-studies/${cs.id}`)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors text-sm"
                    data-testid={`edit-case-${cs.slug}`}
                  >
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => window.open(`/work/${cs.slug}`, '_blank')}
                    className="px-3 py-2 bg-white/5 text-white rounded-lg hover:bg-white/10 transition-colors"
                    title="View on site"
                  >
                    <Globe className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(cs.id)}
                    className="px-3 py-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors"
                    title="Delete"
                    data-testid={`delete-case-${cs.slug}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

// ================== CASE STUDY EDITOR ==================

export const CaseStudyEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';
  
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  
  const [formData, setFormData] = useState({
    client: '',
    title: '',
    slug: '',
    subtitle: '',
    category: '',
    industry: '',
    hero_image: '',
    thumbnail_image: '',
    gallery_images: [],
    featured: false,
    status: 'draft',
    overview: { challenge: '', solution: '', results: '' },
    expectations: [],
    outcomes: [],
    services: [],
    stats: [],
    testimonial: { quote: '', author: '', role: '', company: '', image: '' },
    related_case_studies: []
  });
  
  const [newExpectation, setNewExpectation] = useState('');
  const [newOutcome, setNewOutcome] = useState('');
  const [newGalleryImage, setNewGalleryImage] = useState('');

  useEffect(() => {
    if (!isNew) {
      fetchCaseStudy();
    }
  }, [id, isNew]);

  const fetchCaseStudy = async () => {
    try {
      const data = await api.get(`/api/case-studies/${id}`);
      setFormData({
        ...data,
        overview: data.overview || { challenge: '', solution: '', results: '' },
        testimonial: data.testimonial || { quote: '', author: '', role: '', company: '', image: '' },
        expectations: data.expectations || [],
        outcomes: data.outcomes || [],
        services: data.services || [],
        stats: data.stats || [],
        gallery_images: data.gallery_images || [],
        related_case_studies: data.related_case_studies || []
      });
    } catch (err) {
      console.error('Failed to fetch case study:', err);
      alert('Failed to load case study');
    }
    setLoading(false);
  };

  const handleSubmit = async (status = formData.status) => {
    setSaving(true);
    try {
      const payload = { ...formData, status };
      
      if (isNew) {
        await api.post('/api/case-studies/', payload);
      } else {
        await api.put(`/api/case-studies/${id}`, payload);
      }
      
      navigate('/admin/case-studies');
    } catch (err) {
      console.error('Failed to save case study:', err);
      alert('Failed to save case study');
    }
    setSaving(false);
  };

  const addExpectation = () => {
    if (newExpectation.trim()) {
      setFormData({
        ...formData,
        expectations: [...formData.expectations, newExpectation.trim()]
      });
      setNewExpectation('');
    }
  };

  const removeExpectation = (index) => {
    setFormData({
      ...formData,
      expectations: formData.expectations.filter((_, i) => i !== index)
    });
  };

  const addOutcome = () => {
    if (newOutcome.trim()) {
      setFormData({
        ...formData,
        outcomes: [...formData.outcomes, newOutcome.trim()]
      });
      setNewOutcome('');
    }
  };

  const removeOutcome = (index) => {
    setFormData({
      ...formData,
      outcomes: formData.outcomes.filter((_, i) => i !== index)
    });
  };

  const addGalleryImage = () => {
    if (newGalleryImage.trim()) {
      setFormData({
        ...formData,
        gallery_images: [...formData.gallery_images, newGalleryImage.trim()]
      });
      setNewGalleryImage('');
    }
  };

  const removeGalleryImage = (index) => {
    setFormData({
      ...formData,
      gallery_images: formData.gallery_images.filter((_, i) => i !== index)
    });
  };

  const addStat = () => {
    setFormData({
      ...formData,
      stats: [...formData.stats, { value: '', label: '', desc: '' }]
    });
  };

  const updateStat = (index, field, value) => {
    const newStats = [...formData.stats];
    newStats[index][field] = value;
    setFormData({ ...formData, stats: newStats });
  };

  const removeStat = (index) => {
    setFormData({
      ...formData,
      stats: formData.stats.filter((_, i) => i !== index)
    });
  };

  const addService = () => {
    setFormData({
      ...formData,
      services: [...formData.services, { title: '', description: '', features: [], image: '' }]
    });
  };

  const updateService = (index, field, value) => {
    const newServices = [...formData.services];
    newServices[index][field] = value;
    setFormData({ ...formData, services: newServices });
  };

  const removeService = (index) => {
    setFormData({
      ...formData,
      services: formData.services.filter((_, i) => i !== index)
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  const tabs = [
    { id: 'details', label: 'Details', icon: Briefcase },
    { id: 'media', label: 'Media', icon: ImageIcon },
    { id: 'content', label: 'Content', icon: Layers },
    { id: 'stats', label: 'Stats & Services', icon: Star }
  ];

  return (
    <div className="space-y-6" data-testid="case-study-editor">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/case-studies')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {isNew ? 'New Case Study' : `Edit: ${formData.client}`}
            </h1>
            <p className="text-white/50 mt-1">{formData.title || 'Add a title'}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSubmit('draft')}
            disabled={saving}
            className="px-4 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20 transition-colors disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            onClick={() => handleSubmit('published')}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
            data-testid="publish-btn"
          >
            <Save className="w-5 h-5" />
            {saving ? 'Saving...' : 'Publish'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-white text-black'
                : 'bg-white/5 text-white/60 hover:bg-white/10'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white/5 rounded-xl border border-white/10 p-6">
        {/* Details Tab */}
        {activeTab === 'details' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-sm mb-2">Client Name *</label>
                <input
                  type="text"
                  value={formData.client}
                  onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="e.g., Resiklo"
                  data-testid="client-input"
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">Slug</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="auto-generated-from-client"
                />
              </div>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Project Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                placeholder="e.g., E-commerce Website Redesign & UI/UX Improvements"
                data-testid="title-input"
              />
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Subtitle</label>
              <input
                type="text"
                value={formData.subtitle}
                onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                placeholder="e.g., Complete Platform Migration with Automation Integration"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white/60 text-sm mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="e.g., E-commerce"
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">Industry</label>
                <input
                  type="text"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="e.g., Fashion & Apparel"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="w-5 h-5 rounded border-white/20 bg-white/5 text-amber-500 focus:ring-amber-500"
                />
                <span className="text-white">Featured Case Study</span>
              </label>
            </div>
          </div>
        )}

        {/* Media Tab */}
        {activeTab === 'media' && (
          <div className="space-y-6">
            <div>
              <label className="block text-white/60 text-sm mb-2">Hero Image URL</label>
              <input
                type="text"
                value={formData.hero_image}
                onChange={(e) => setFormData({ ...formData, hero_image: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                placeholder="https://example.com/hero-image.jpg"
              />
              {formData.hero_image && (
                <img src={formData.hero_image} alt="Hero" className="mt-3 rounded-lg max-h-48 object-cover" />
              )}
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Thumbnail Image URL</label>
              <input
                type="text"
                value={formData.thumbnail_image}
                onChange={(e) => setFormData({ ...formData, thumbnail_image: e.target.value })}
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                placeholder="https://example.com/thumbnail.jpg"
              />
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Gallery Images</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newGalleryImage}
                  onChange={(e) => setNewGalleryImage(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="Add gallery image URL"
                  onKeyPress={(e) => e.key === 'Enter' && addGalleryImage()}
                />
                <button
                  onClick={addGalleryImage}
                  className="px-4 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {formData.gallery_images.map((img, index) => (
                  <div key={index} className="relative group">
                    <img src={img} alt={`Gallery ${index + 1}`} className="w-full aspect-video object-cover rounded-lg" />
                    <button
                      onClick={() => removeGalleryImage(index)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Content Tab */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            {/* Overview */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Project Overview</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/60 text-sm mb-2">The Challenge</label>
                  <textarea
                    value={formData.overview.challenge}
                    onChange={(e) => setFormData({
                      ...formData,
                      overview: { ...formData.overview, challenge: e.target.value }
                    })}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    placeholder="Describe the client's challenge..."
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Our Solution</label>
                  <textarea
                    value={formData.overview.solution}
                    onChange={(e) => setFormData({
                      ...formData,
                      overview: { ...formData.overview, solution: e.target.value }
                    })}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    placeholder="Describe how you solved it..."
                  />
                </div>
                <div>
                  <label className="block text-white/60 text-sm mb-2">Results</label>
                  <textarea
                    value={formData.overview.results}
                    onChange={(e) => setFormData({
                      ...formData,
                      overview: { ...formData.overview, results: e.target.value }
                    })}
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    placeholder="Describe the results achieved..."
                  />
                </div>
              </div>
            </div>

            {/* Expectations */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Client Expectations</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newExpectation}
                  onChange={(e) => setNewExpectation(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="Add an expectation"
                  onKeyPress={(e) => e.key === 'Enter' && addExpectation()}
                />
                <button
                  onClick={addExpectation}
                  className="px-4 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <ul className="space-y-2">
                {formData.expectations.map((exp, index) => (
                  <li key={index} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg">
                    <span className="flex-1 text-white">{exp}</span>
                    <button onClick={() => removeExpectation(index)} className="text-red-400 hover:text-red-300">
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcomes */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Outcomes Delivered</h3>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={newOutcome}
                  onChange={(e) => setNewOutcome(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="Add an outcome"
                  onKeyPress={(e) => e.key === 'Enter' && addOutcome()}
                />
                <button
                  onClick={addOutcome}
                  className="px-4 py-3 bg-white/10 text-white rounded-xl hover:bg-white/20"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <ul className="space-y-2">
                {formData.outcomes.map((out, index) => (
                  <li key={index} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg">
                    <span className="flex-1 text-white">{out}</span>
                    <button onClick={() => removeOutcome(index)} className="text-red-400 hover:text-red-300">
                      <X className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Testimonial */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Client Testimonial</h3>
              <div className="space-y-4">
                <textarea
                  value={formData.testimonial.quote}
                  onChange={(e) => setFormData({
                    ...formData,
                    testimonial: { ...formData.testimonial, quote: e.target.value }
                  })}
                  rows={3}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                  placeholder="Client quote..."
                />
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={formData.testimonial.author}
                    onChange={(e) => setFormData({
                      ...formData,
                      testimonial: { ...formData.testimonial, author: e.target.value }
                    })}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    placeholder="Author name"
                  />
                  <input
                    type="text"
                    value={formData.testimonial.role}
                    onChange={(e) => setFormData({
                      ...formData,
                      testimonial: { ...formData.testimonial, role: e.target.value }
                    })}
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30"
                    placeholder="Role (e.g., CEO)"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats & Services Tab */}
        {activeTab === 'stats' && (
          <div className="space-y-8">
            {/* Stats */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Project Statistics</h3>
                <button
                  onClick={addStat}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/10 text-white rounded-lg hover:bg-white/20 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Stat
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {formData.stats.map((stat, index) => (
                  <div key={index} className="p-4 bg-white/5 rounded-xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Stat {index + 1}</span>
                      <button onClick={() => removeStat(index)} className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={stat.value}
                      onChange={(e) => updateStat(index, 'value', e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 text-lg font-bold"
                      placeholder="340%"
                    />
                    <input
                      type="text"
                      value={stat.label}
                      onChange={(e) => updateStat(index, 'label', e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40"
                      placeholder="Conversion Increase"
                    />
                    <input
                      type="text"
                      value={stat.desc}
                      onChange={(e) => updateStat(index, 'desc', e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 text-sm"
                      placeholder="Month over month growth"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">Services Provided</h3>
                <button
                  onClick={addService}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/10 text-white rounded-lg hover:bg-white/20 text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Add Service
                </button>
              </div>
              <div className="space-y-4">
                {formData.services.map((service, index) => (
                  <div key={index} className="p-4 bg-white/5 rounded-xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/60 text-sm">Service {index + 1}</span>
                      <button onClick={() => removeService(index)} className="text-red-400 hover:text-red-300">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={service.title}
                      onChange={(e) => updateService(index, 'title', e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 font-semibold"
                      placeholder="Service Title"
                    />
                    <textarea
                      value={service.description}
                      onChange={(e) => updateService(index, 'description', e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40"
                      placeholder="Service description..."
                    />
                    <input
                      type="text"
                      value={service.image || ''}
                      onChange={(e) => updateService(index, 'image', e.target.value)}
                      className="w-full px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 text-sm"
                      placeholder="Image URL"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ================== BRAND ACTIVATIONS ==================

export const BrandActivationsList = () => {
  const [activations, setActivations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', category: '', image: '', description: '', section: 'brand_showcase' });

  const fetchActivations = async () => {
    try {
      const data = await api.get('/api/case-studies/activations/all');
      setActivations(data);
    } catch (err) {
      console.error('Failed to fetch activations:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchActivations();
  }, []);

  const handleSave = async () => {
    try {
      if (editingId === 'new') {
        await api.post('/api/case-studies/activations', editForm);
      } else {
        await api.put(`/api/case-studies/activations/${editingId}`, editForm);
      }
      setEditingId(null);
      fetchActivations();
    } catch (err) {
      alert('Failed to save activation');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this brand activation?')) return;
    try {
      await api.delete(`/api/case-studies/activations/${id}`);
      fetchActivations();
    } catch (err) {
      alert('Failed to delete activation');
    }
  };

  return (
    <div className="space-y-6" data-testid="brand-activations-list">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Brand Activations</h1>
          <p className="text-white/50 mt-1">Manage gallery brands and travel experiences</p>
        </div>
        <button
          onClick={() => {
            setEditForm({ name: '', category: '', image: '', description: '', section: 'brand_showcase', order: activations.length + 1 });
            setEditingId('new');
          }}
          className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200"
        >
          <Plus className="w-5 h-5" />
          Add Brand
        </button>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingId && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
            onClick={() => setEditingId(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-zinc-900 rounded-xl p-6 max-w-lg w-full border border-white/10"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-white mb-4">
                {editingId === 'new' ? 'Add Brand' : 'Edit Brand'}
              </h2>
              <div className="space-y-4">
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  placeholder="Brand Name"
                />
                <input
                  type="text"
                  value={editForm.category}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  placeholder="Category"
                />
                <input
                  type="text"
                  value={editForm.image}
                  onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  placeholder="Image URL"
                />
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  placeholder="Description"
                />
                <select
                  value={editForm.section}
                  onChange={(e) => setEditForm({ ...editForm, section: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                >
                  <option value="brand_showcase">Brand Showcase</option>
                  <option value="travel_experience">Travel & Experience</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setEditingId(null)}
                  className="flex-1 px-4 py-2 bg-white/10 text-white rounded-xl hover:bg-white/20"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {activations.map(activation => (
            <div key={activation.id} className="group relative aspect-square rounded-xl overflow-hidden border border-white/10">
              {activation.image ? (
                <img src={activation.image} alt={activation.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-white/5 flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-white/20" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <span className="text-white font-medium text-center px-2">{activation.name}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditForm(activation);
                      setEditingId(activation.id);
                    }}
                    className="p-2 bg-white/20 rounded-lg hover:bg-white/30"
                  >
                    <Edit2 className="w-4 h-4 text-white" />
                  </button>
                  <button
                    onClick={() => handleDelete(activation.id)}
                    className="p-2 bg-red-500/20 rounded-lg hover:bg-red-500/30"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
              <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 rounded text-xs text-white/60">
                {activation.section === 'travel_experience' ? 'Travel' : 'Brand'}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CaseStudiesList;
