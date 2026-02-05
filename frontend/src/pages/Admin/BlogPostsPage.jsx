// Blog Management Page for Admin CMS
import React, { useState, useEffect, useCallback } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Plus, Search, Filter, MoreVertical, Edit2, Trash2, 
  Eye, Calendar, Clock, Tag, User, Globe, X, AlertCircle,
  ArrowLeft, ChevronDown, Image as ImageIcon, Save, Upload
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
  published: 'bg-emerald-500/20 text-emerald-400',
  scheduled: 'bg-blue-500/20 text-blue-400'
};

// ================== POSTS LIST ==================

export const BlogPostsList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const navigate = useNavigate();

  const fetchPosts = useCallback(async () => {
    try {
      let url = '/api/blog/posts?limit=50';
      if (statusFilter) url += `&status=${statusFilter}`;
      const data = await api.get(url);
      
      // Filter by search term client-side
      let filtered = data;
      if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filtered = data.filter(p => 
          p.title?.toLowerCase().includes(term) || 
          p.excerpt?.toLowerCase().includes(term)
        );
      }
      setPosts(filtered);
    } catch (err) {
      console.error('Failed to fetch posts:', err);
    }
    setLoading(false);
  }, [statusFilter, searchTerm]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const handleDelete = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await api.delete(`/api/blog/posts/${postId}`);
      fetchPosts();
    } catch (err) {
      alert('Failed to delete post');
    }
  };

  return (
    <div className="space-y-6" data-testid="blog-posts-list">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
          <p className="text-white/50 mt-1">Create and manage blog content</p>
        </div>
        <button
          onClick={() => navigate('/admin/posts/new')}
          className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200 transition-colors"
          data-testid="create-post-btn"
        >
          <Plus className="w-5 h-5" />
          New Post
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:border-white/30 focus:outline-none"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
        >
          <option value="">All Status</option>
          <option value="draft">Draft</option>
          <option value="published">Published</option>
          <option value="scheduled">Scheduled</option>
        </select>
      </div>

      {/* Posts List */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-16 h-16 text-white/20 mx-auto mb-4" />
          <p className="text-white/50 mb-4">No blog posts yet</p>
          <button
            onClick={() => navigate('/admin/posts/new')}
            className="px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200"
          >
            Write Your First Post
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-colors group cursor-pointer"
              onClick={() => navigate(`/admin/posts/${post.id}`)}
              data-testid={`post-item-${post.id}`}
            >
              <div className="flex items-start gap-4">
                {/* Featured Image */}
                <div className="w-20 h-20 rounded-xl bg-white/5 overflow-hidden flex-shrink-0">
                  {post.featured_image ? (
                    <img src={post.featured_image} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <FileText className="w-8 h-8 text-white/20" />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-white font-semibold line-clamp-1">{post.title}</h3>
                      <p className="text-white/40 text-sm line-clamp-2 mt-1">{post.excerpt}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium capitalize flex-shrink-0 ${statusColors[post.status] || statusColors.draft}`}>
                      {post.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-3 text-white/40 text-sm">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {post.author_name || 'Unknown'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(post.published_at || post.created_at)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {post.views || 0} views
                    </span>
                    {post.category && (
                      <span className="flex items-center gap-1">
                        <Tag className="w-4 h-4" />
                        {post.category}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/admin/posts/${post.id}`); }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4 text-white/60" />
                  </button>
                  {post.status === 'published' && (
                    <a
                      href={`/blog/${post.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="View Live"
                    >
                      <Globe className="w-4 h-4 text-white/60" />
                    </a>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(post.id); }}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-400/60" />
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

// ================== POST EDITOR ==================

export const BlogPostEditor = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const isNew = postId === 'new';
  
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [mediaTarget, setMediaTarget] = useState(null); // 'featured' or 'content'
  
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featured_image: '',
    category: 'general',
    tags: '',
    status: 'draft',
    meta_title: '',
    meta_description: ''
  });

  useEffect(() => {
    if (!isNew) {
      fetchPost();
    }
  }, [postId, isNew]);

  const fetchPost = async () => {
    try {
      const post = await api.get(`/api/blog/posts/${postId}`);
      setFormData({
        title: post.title || '',
        slug: post.slug || '',
        excerpt: post.excerpt || '',
        content: post.content || '',
        featured_image: post.featured_image || '',
        category: post.category || 'general',
        tags: (post.tags || []).join(', '),
        status: post.status || 'draft',
        meta_title: post.meta_title || '',
        meta_description: post.meta_description || ''
      });
    } catch (err) {
      console.error('Failed to fetch post:', err);
      alert('Failed to load post');
    }
    setLoading(false);
  };

  const generateSlug = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const handleSave = async (publishStatus = null) => {
    setSaving(true);
    try {
      const data = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
        status: publishStatus || formData.status
      };

      if (isNew) {
        const result = await api.post('/api/blog/posts', data);
        navigate(`/admin/posts/${result.id}`);
        alert('Post created successfully!');
      } else {
        await api.put(`/api/blog/posts/${postId}`, data);
        if (publishStatus) setFormData({ ...formData, status: publishStatus });
        alert('Post saved successfully!');
      }
    } catch (err) {
      alert('Failed to save: ' + (err.message || 'Unknown error'));
    }
    setSaving(false);
  };

  const openMediaPicker = (target) => {
    setMediaTarget(target);
    setShowMediaPicker(true);
  };

  const handleMediaSelect = (url) => {
    if (mediaTarget === 'featured') {
      setFormData({ ...formData, featured_image: url });
    } else if (mediaTarget === 'content') {
      // Insert image markdown at cursor position
      setFormData({ ...formData, content: formData.content + `\n![Image](${url})\n` });
    }
    setShowMediaPicker(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6" data-testid="blog-post-editor">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/admin/posts')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white/60" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">
              {isNew ? 'New Post' : 'Edit Post'}
            </h1>
            <p className="text-white/50 mt-1">
              {formData.status === 'published' ? 'Published' : formData.status === 'draft' ? 'Draft' : 'Scheduled'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSave()}
            disabled={saving}
            className="px-4 py-2 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Draft'}
          </button>
          <button
            onClick={() => handleSave('published')}
            disabled={saving}
            className="px-4 py-2 rounded-xl bg-white text-black font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {formData.status === 'published' ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-4">
          {/* Title */}
          <div>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ 
                ...formData, 
                title: e.target.value,
                slug: formData.slug || generateSlug(e.target.value)
              })}
              className="w-full px-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white text-xl font-semibold placeholder-white/30 focus:border-white/30 focus:outline-none"
              placeholder="Post Title"
            />
          </div>

          {/* Slug */}
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-sm">URL:</span>
            <span className="text-white/40 text-sm">/blog/</span>
            <input
              type="text"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: generateSlug(e.target.value) })}
              className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none"
            />
          </div>

          {/* Featured Image */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <label className="block text-white/70 text-sm mb-2">Featured Image</label>
            {formData.featured_image ? (
              <div className="relative">
                <img 
                  src={formData.featured_image} 
                  alt="Featured" 
                  className="w-full h-48 object-cover rounded-xl"
                />
                <button
                  onClick={() => setFormData({ ...formData, featured_image: '' })}
                  className="absolute top-2 right-2 p-1 bg-black/50 rounded-lg hover:bg-black/70"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="url"
                  value={formData.featured_image}
                  onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none"
                  placeholder="Image URL or upload..."
                />
                <button
                  onClick={() => openMediaPicker('featured')}
                  className="px-4 py-3 rounded-xl border border-white/10 text-white hover:bg-white/5 transition-colors"
                >
                  <Upload className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-white/70 text-sm mb-2">Excerpt</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
              rows={2}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none resize-none"
              placeholder="Brief summary of the post..."
            />
          </div>

          {/* Content */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-white/70 text-sm">Content</label>
              <button
                onClick={() => openMediaPicker('content')}
                className="flex items-center gap-1 px-3 py-1 text-sm text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <ImageIcon className="w-4 h-4" />
                Add Image
              </button>
            </div>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              rows={15}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none resize-none font-mono text-sm"
              placeholder="Write your post content here... (Markdown supported)"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Status */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <label className="block text-white/70 text-sm mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="scheduled">Scheduled</option>
            </select>
          </div>

          {/* Category */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <label className="block text-white/70 text-sm mb-2">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
            >
              <option value="general">General</option>
              <option value="tutorials">Tutorials</option>
              <option value="case-studies">Case Studies</option>
              <option value="news">News</option>
              <option value="insights">Insights</option>
            </select>
          </div>

          {/* Tags */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <label className="block text-white/70 text-sm mb-2">Tags</label>
            <input
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none"
              placeholder="ai, automation, tips"
            />
            <p className="text-white/30 text-xs mt-1">Comma-separated</p>
          </div>

          {/* SEO */}
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <h3 className="text-white font-medium mb-3">SEO Settings</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-white/50 text-xs mb-1">Meta Title</label>
                <input
                  type="text"
                  value={formData.meta_title}
                  onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none"
                  placeholder={formData.title || 'Post title'}
                />
              </div>
              <div>
                <label className="block text-white/50 text-xs mb-1">Meta Description</label>
                <textarea
                  value={formData.meta_description}
                  onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm focus:border-white/30 focus:outline-none resize-none"
                  placeholder={formData.excerpt || 'Brief description...'}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Media Picker Modal */}
      <AnimatePresence>
        {showMediaPicker && (
          <MediaPickerModal
            onClose={() => setShowMediaPicker(false)}
            onSelect={handleMediaSelect}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

// ================== MEDIA PICKER MODAL ==================

const MediaPickerModal = ({ onClose, onSelect }) => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState('');

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const data = await api.get('/api/media/?file_type=image&limit=50');
      setMedia(data);
    } catch (err) {
      console.error('Failed to fetch media:', err);
    }
    setLoading(false);
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('alt_text', '');

      const token = localStorage.getItem('admin_token');
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/api/media/upload`,
        {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
          body: formData
        }
      );

      if (!response.ok) throw new Error('Upload failed');
      
      const result = await response.json();
      onSelect(result.url);
    } catch (err) {
      alert('Failed to upload image');
    }
    setUploading(false);
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onSelect(urlInput.trim());
    }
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
        className="w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 max-h-[80vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-white">Select Image</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-lg">
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>

        {/* URL Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-white/30 focus:outline-none"
            placeholder="Paste image URL..."
          />
          <button
            onClick={handleUrlSubmit}
            disabled={!urlInput.trim()}
            className="px-4 py-3 rounded-xl bg-white text-black font-medium hover:bg-gray-200 disabled:opacity-50"
          >
            Use URL
          </button>
        </div>

        {/* Upload */}
        <div className="mb-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
            id="media-upload"
            disabled={uploading}
          />
          <label
            htmlFor="media-upload"
            className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-white/20 text-white/60 cursor-pointer hover:border-white/40 hover:text-white/80 transition-colors ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Upload className="w-5 h-5" />
            {uploading ? 'Uploading...' : 'Upload New Image'}
          </label>
        </div>

        {/* Media Library */}
        <div className="flex-1 overflow-y-auto">
          <p className="text-white/40 text-sm mb-2">Or select from library:</p>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            </div>
          ) : media.length === 0 ? (
            <p className="text-center text-white/40 py-8">No images in library</p>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {media.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.url)}
                  className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-white/40 transition-colors"
                >
                  <img src={item.url} alt={item.alt_text || ''} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default BlogPostsList;
