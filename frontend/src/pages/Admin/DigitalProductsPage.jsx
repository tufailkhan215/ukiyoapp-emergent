// Digital Products Management Page
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, Plus, Search, Filter, MoreVertical, Edit2, Trash2, 
  Eye, Download, Upload, FileText, Image, Video, Archive,
  Check, X, AlertCircle, ArrowLeft, ChevronDown, Clock,
  DollarSign, Tag, Layers, RefreshCw
} from 'lucide-react';
import { api } from './AdminDashboard';

// File type icons
const getFileIcon = (mimeType) => {
  if (!mimeType) return FileText;
  if (mimeType.startsWith('image/')) return Image;
  if (mimeType.startsWith('video/')) return Video;
  if (mimeType.includes('zip') || mimeType.includes('rar')) return Archive;
  return FileText;
};

// Format file size
const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

// Products List Page
export const DigitalProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const navigate = useNavigate();

  const fetchProducts = useCallback(async () => {
    try {
      let url = '/api/digital-products/products?limit=50';
      if (searchTerm) url += `&search=${encodeURIComponent(searchTerm)}`;
      if (categoryFilter) url += `&category=${encodeURIComponent(categoryFilter)}`;
      const data = await api.get(url);
      setProducts(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
    setLoading(false);
  }, [searchTerm, categoryFilter]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (productId) => {
    if (!window.confirm('Are you sure you want to deactivate this product?')) return;
    try {
      await api.delete(`/api/digital-products/products/${productId}`);
      fetchProducts();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  return (
    <div className="space-y-6" data-testid="digital-products-list">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Digital Products</h1>
          <p className="text-white/50 mt-1">Manage your downloadable products</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-colors"
          data-testid="create-product-btn"
        >
          <Plus className="w-5 h-5" />
          New Product
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-white/30 focus:outline-none"
            data-testid="search-input"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
          data-testid="category-filter"
        >
          <option value="">All Categories</option>
          <option value="templates">Templates</option>
          <option value="courses">Courses</option>
          <option value="ai-agents">AI Agents</option>
          <option value="shopify-sections">Shopify Sections</option>
        </select>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16">
          <Package className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <p className="text-white/50 mb-4">No digital products yet</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200"
          >
            Create Your First Product
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-5 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors group cursor-pointer"
              data-testid={`product-card-${product.id}`}
              onClick={() => navigate(`/admin/digital-products/${product.id}`)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold truncate">{product.name}</h3>
                  <p className="text-white/40 text-sm truncate mt-1">{product.short_description || product.description}</p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/admin/digital-products/${product.id}`); }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4 text-white/60" />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(product.id); }}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-400/60" />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center gap-3 text-sm text-white/50 mb-4">
                <span className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  ${product.price?.toFixed(2) || '0.00'}
                </span>
                <span className="flex items-center gap-1">
                  <Tag className="w-4 h-4" />
                  {product.category}
                </span>
                <span className="flex items-center gap-1">
                  <Layers className="w-4 h-4" />
                  {product.asset_count || 0} files
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                  product.is_active 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {product.is_active ? 'Active' : 'Inactive'}
                </span>
                <span className="text-white/30 text-xs">
                  {product.total_downloads || 0} downloads
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <CreateProductModal
            onClose={() => setShowCreateModal(false)}
            onCreated={(newProduct) => {
              setShowCreateModal(false);
              navigate(`/admin/digital-products/${newProduct.id}`);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// Create Product Modal
const CreateProductModal = ({ onClose, onCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    short_description: '',
    price: 0,
    compare_price: '',
    category: 'templates',
    fulfillment_type: 'digital_download',
    tags: '',
    featured_image: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [imagePreview, setImagePreview] = useState('');

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // For now, we'll use a URL input - actual file upload would need backend endpoint
    // Create preview from file
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const data = {
        ...formData,
        price: parseFloat(formData.price) || 0,
        compare_price: formData.compare_price ? parseFloat(formData.compare_price) : null,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        featured_image: formData.featured_image || null
      };
      const result = await api.post('/api/digital-products/products', data);
      onCreated(result);
    } catch (err) {
      setError(err.message || 'Failed to create product');
    }
    setLoading(false);
  };

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-lg bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        data-testid="create-product-modal"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-white">New Digital Product</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Featured Image */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Featured Image</label>
            <div className="space-y-2">
              {(imagePreview || formData.featured_image) && (
                <div className="relative w-full h-32 rounded-xl overflow-hidden bg-white/5">
                  <img 
                    src={imagePreview || formData.featured_image} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => { setImagePreview(''); setFormData({...formData, featured_image: ''}); }}
                    className="absolute top-2 right-2 p-1 bg-black/50 rounded-lg hover:bg-black/70"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}
              <input
                type="url"
                value={formData.featured_image}
                onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                placeholder="https://images.unsplash.com/..."
              />
              <p className="text-white/30 text-xs">Enter an image URL (Unsplash recommended)</p>
            </div>
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Product Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => {
                setFormData({ 
                  ...formData, 
                  name: e.target.value,
                  slug: formData.slug || generateSlug(e.target.value)
                });
              }}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="My Awesome Template"
              required
              data-testid="product-name-input"
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">URL Slug *</label>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: generateSlug(e.target.value) })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="my-awesome-template"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                placeholder="29.99"
                data-testid="product-price-input"
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Compare Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={formData.compare_price}
                onChange={(e) => setFormData({ ...formData, compare_price: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                placeholder="49.99"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
                data-testid="product-category-select"
              >
                <option value="templates">Templates</option>
                <option value="courses">Courses</option>
                <option value="ai-agents">AI Agents</option>
                <option value="shopify-sections">Shopify Sections</option>
              </select>
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Fulfillment Type</label>
              <select
                value={formData.fulfillment_type}
                onChange={(e) => setFormData({ ...formData, fulfillment_type: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              >
                <option value="digital_download">Digital Download</option>
                <option value="gated_content">Gated Content</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Short Description</label>
            <input
              type="text"
              value={formData.short_description}
              onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="A brief summary..."
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none resize-none"
              placeholder="Full product description..."
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Tags (comma-separated)</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="template, automation, business"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50"
              data-testid="create-product-submit"
            >
              {loading ? 'Creating...' : 'Create Product'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

// Product Detail Page
export const DigitalProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState('assets');
  const [saving, setSaving] = useState(false);
  const [editForm, setEditForm] = useState(null);

  const fetchProduct = useCallback(async () => {
    try {
      const [productData, assetsData] = await Promise.all([
        api.get(`/api/digital-products/products/${productId}`),
        api.get(`/api/digital-products/products/${productId}/assets`)
      ]);
      setProduct(productData);
      setAssets(assetsData);
      // Initialize edit form with product data
      setEditForm({
        name: productData.name || '',
        slug: productData.slug || '',
        description: productData.description || '',
        short_description: productData.short_description || '',
        price: productData.price || 0,
        compare_price: productData.compare_price || '',
        category: productData.category || 'templates',
        fulfillment_type: productData.fulfillment_type || 'digital_download',
        tags: (productData.tags || []).join(', '),
        featured_image: productData.featured_image || '',
        is_active: productData.is_active !== false
      });
    } catch (err) {
      console.error('Failed to fetch product:', err);
    }
    setLoading(false);
  }, [productId]);

  useEffect(() => {
    fetchProduct();
  }, [fetchProduct]);

  const handleSaveEdit = async () => {
    if (!editForm) return;
    setSaving(true);
    try {
      const data = {
        ...editForm,
        price: parseFloat(editForm.price) || 0,
        compare_price: editForm.compare_price ? parseFloat(editForm.compare_price) : null,
        tags: editForm.tags.split(',').map(t => t.trim()).filter(Boolean)
      };
      await api.put(`/api/digital-products/products/${productId}`, data);
      await fetchProduct();
      alert('Product saved successfully!');
    } catch (err) {
      alert('Failed to save: ' + (err.message || 'Unknown error'));
    }
    setSaving(false);
  };

  const handleFileUpload = async (e) => {
    const files = e.target.files;
    if (!files?.length) return;

    setUploading(true);
    for (const file of files) {
      try {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('version_label', `v${(assets.length || 0) + 1}`);
        formData.append('version_notes', '');

        const token = localStorage.getItem('admin_token');
        const response = await fetch(
          `${process.env.REACT_APP_BACKEND_URL}/api/digital-products/products/${productId}/assets`,
          {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}` },
            body: formData
          }
        );
        
        if (!response.ok) throw new Error('Upload failed');
      } catch (err) {
        console.error('Upload error:', err);
        alert(`Failed to upload ${file.name}`);
      }
    }
    setUploading(false);
    fetchProduct();
  };

  const handleDownload = async (assetId) => {
    try {
      const result = await api.get(`/api/digital-products/assets/${assetId}/download-url`);
      if (result.url) {
        window.open(result.url, '_blank');
      }
    } catch (err) {
      alert('Failed to generate download URL');
    }
  };

  const handleSetActive = async (assetId) => {
    try {
      await api.put(`/api/digital-products/assets/${assetId}/activate`);
      fetchProduct();
    } catch (err) {
      alert('Failed to set active version');
    }
  };

  const handleDeleteAsset = async (assetId) => {
    if (!window.confirm('Are you sure you want to delete this file?')) return;
    try {
      await api.delete(`/api/digital-products/assets/${assetId}`);
      fetchProduct();
    } catch (err) {
      alert('Failed to delete asset');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-16">
        <p className="text-white/50">Product not found</p>
        <Link to="/admin/digital-products" className="text-white hover:underline mt-4 inline-block">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="product-detail-page">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/admin/digital-products')}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white/60" />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">{product.name}</h1>
          <p className="text-white/50 mt-1">{product.category} • ${product.price?.toFixed(2)}</p>
        </div>
        <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
          product.is_active 
            ? 'bg-emerald-500/20 text-emerald-400' 
            : 'bg-amber-500/20 text-amber-400'
        }`}>
          {product.is_active ? 'Active' : 'Inactive'}
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-white/10 pb-px">
        {['assets', 'edit', 'details', 'downloads'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 text-sm font-medium capitalize transition-colors relative ${
              activeTab === tab ? 'text-white' : 'text-white/50 hover:text-white/70'
            }`}
          >
            {tab}
            {activeTab === tab && (
              <motion.div
                layoutId="activeTab"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-white"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'assets' && (
        <div className="space-y-4">
          {/* Upload Section */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-dashed border-white/20 hover:border-white/30 transition-colors">
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
              disabled={uploading}
            />
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center cursor-pointer py-8"
            >
              {uploading ? (
                <>
                  <RefreshCw className="w-10 h-10 text-white/40 animate-spin mb-3" />
                  <span className="text-white/60">Uploading...</span>
                </>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-white/40 mb-3" />
                  <span className="text-white font-medium">Drop files here or click to upload</span>
                  <span className="text-white/40 text-sm mt-1">Supports all file types</span>
                </>
              )}
            </label>
          </div>

          {/* Assets List */}
          {assets.length === 0 ? (
            <p className="text-center text-white/40 py-8">No files uploaded yet</p>
          ) : (
            <div className="space-y-2">
              {assets.map((asset) => {
                const FileIcon = getFileIcon(asset.mime_type);
                return (
                  <div
                    key={asset.id}
                    className={`p-4 rounded-xl border transition-colors flex items-center gap-4 ${
                      asset.is_active 
                        ? 'bg-emerald-500/5 border-emerald-500/20' 
                        : 'bg-white/[0.02] border-white/10'
                    }`}
                    data-testid={`asset-item-${asset.id}`}
                  >
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      asset.is_active ? 'bg-emerald-500/20' : 'bg-white/10'
                    }`}>
                      <FileIcon className={`w-5 h-5 ${asset.is_active ? 'text-emerald-400' : 'text-white/60'}`} />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-white font-medium truncate">{asset.original_name}</span>
                        {asset.is_active && (
                          <span className="px-2 py-0.5 rounded text-xs bg-emerald-500/20 text-emerald-400">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-white/40 text-sm mt-1">
                        <span>{formatFileSize(asset.size)}</span>
                        <span>{asset.version_label}</span>
                        <span className={`capitalize ${
                          asset.status === 'active' ? 'text-emerald-400' : 
                          asset.status === 'processing' ? 'text-amber-400' : 'text-white/40'
                        }`}>
                          {asset.status}
                        </span>
                        <span>{asset.download_count || 0} downloads</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      {!asset.is_active && asset.status === 'active' && (
                        <button
                          onClick={() => handleSetActive(asset.id)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          title="Set as active version"
                        >
                          <Check className="w-4 h-4 text-white/60" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDownload(asset.id)}
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        title="Download"
                        disabled={asset.status !== 'active'}
                      >
                        <Download className={`w-4 h-4 ${asset.status === 'active' ? 'text-white/60' : 'text-white/20'}`} />
                      </button>
                      <button
                        onClick={() => handleDeleteAsset(asset.id)}
                        className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-400/60" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'edit' && editForm && (
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
          {/* Featured Image */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Featured Image</label>
            {editForm.featured_image && (
              <div className="relative w-full h-40 rounded-xl overflow-hidden bg-white/5 mb-2">
                <img 
                  src={editForm.featured_image} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <input
              type="url"
              value={editForm.featured_image}
              onChange={(e) => setEditForm({ ...editForm, featured_image: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="https://images.unsplash.com/..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Product Name *</label>
              <input
                type="text"
                value={editForm.name}
                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">URL Slug *</label>
              <input
                type="text"
                value={editForm.slug}
                onChange={(e) => setEditForm({ ...editForm, slug: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editForm.price}
                onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Compare Price ($)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={editForm.compare_price}
                onChange={(e) => setEditForm({ ...editForm, compare_price: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-white/70 text-sm mb-2">Category</label>
              <select
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              >
                <option value="templates">Templates</option>
                <option value="courses">Courses</option>
                <option value="ai-agents">AI Agents</option>
                <option value="shopify-sections">Shopify Sections</option>
              </select>
            </div>
            <div>
              <label className="block text-white/70 text-sm mb-2">Status</label>
              <select
                value={editForm.is_active ? 'active' : 'inactive'}
                onChange={(e) => setEditForm({ ...editForm, is_active: e.target.value === 'active' })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Short Description</label>
            <input
              type="text"
              value={editForm.short_description}
              onChange={(e) => setEditForm({ ...editForm, short_description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Description</label>
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={4}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none resize-none"
            />
          </div>

          <div>
            <label className="block text-white/70 text-sm mb-2">Tags (comma-separated)</label>
            <input
              type="text"
              value={editForm.tags}
              onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={() => fetchProduct()}
              className="px-6 py-3 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 transition-colors"
            >
              Reset
            </button>
            <button
              onClick={handleSaveEdit}
              disabled={saving}
              className="flex-1 py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </div>
      )}

      {activeTab === 'details' && (
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-white/40 text-sm">Product ID</span>
              <p className="text-white font-mono text-sm mt-1">{product.id}</p>
            </div>
            <div>
              <span className="text-white/40 text-sm">Slug</span>
              <p className="text-white mt-1">{product.slug}</p>
            </div>
            <div>
              <span className="text-white/40 text-sm">Category</span>
              <p className="text-white mt-1">{product.category}</p>
            </div>
            <div>
              <span className="text-white/40 text-sm">Fulfillment Type</span>
              <p className="text-white mt-1 capitalize">{product.fulfillment_type?.replace('_', ' ')}</p>
            </div>
            <div>
              <span className="text-white/40 text-sm">Price</span>
              <p className="text-white mt-1">${product.price?.toFixed(2)}</p>
            </div>
            <div>
              <span className="text-white/40 text-sm">Compare Price</span>
              <p className="text-white mt-1">{product.compare_price ? `$${product.compare_price.toFixed(2)}` : '-'}</p>
            </div>
          </div>
          <div>
            <span className="text-white/40 text-sm">Description</span>
            <p className="text-white mt-1">{product.description || '-'}</p>
          </div>
          {product.tags?.length > 0 && (
            <div>
              <span className="text-white/40 text-sm">Tags</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {product.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-1 rounded-lg bg-white/10 text-white/70 text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'downloads' && (
        <DownloadsTab productId={productId} />
      )}
    </div>
  );
};

// Downloads Tab Component
const DownloadsTab = ({ productId }) => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const data = await api.get(`/api/digital-products/products/${productId}/downloads`);
        setLogs(data.logs || []);
      } catch (err) {
        console.error('Failed to fetch download logs:', err);
      }
      setLoading(false);
    };
    fetchLogs();
  }, [productId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <div className="text-center py-12">
        <Download className="w-12 h-12 text-white/20 mx-auto mb-3" />
        <p className="text-white/50">No downloads yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {logs.map((log) => (
        <div
          key={log.id}
          className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center gap-4"
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            log.status === 'success' ? 'bg-emerald-500/20' : 'bg-red-500/20'
          }`}>
            {log.status === 'success' ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <X className="w-4 h-4 text-red-400" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm">
              {log.customer_email || 'Anonymous'} • Version {log.asset_version || 1}
            </p>
            <p className="text-white/40 text-xs mt-0.5">
              {new Date(log.requested_at).toLocaleString()} • {formatFileSize(log.file_size)}
            </p>
          </div>
          <span className={`text-xs ${log.status === 'success' ? 'text-emerald-400' : 'text-red-400'}`}>
            {log.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export default DigitalProductsList;
