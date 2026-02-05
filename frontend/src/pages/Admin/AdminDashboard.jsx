// Admin Dashboard - Main Layout
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Image, Settings, Search, 
  BarChart3, LogOut, Menu, X, ChevronRight, User, Package, Briefcase, Palette, Layout
} from 'lucide-react';
import { DigitalProductsList, DigitalProductDetail } from './DigitalProductsPage';
import { BlogPostsList, BlogPostEditor } from './BlogPostsPage';
import { CaseStudiesList, CaseStudyEditor, BrandActivationsList } from './CaseStudiesPage';
import PagesPage from './PagesPage';

// Admin Context for auth state
const AdminContext = React.createContext(null);

export const useAdmin = () => React.useContext(AdminContext);

// API helper
const API_URL = process.env.REACT_APP_BACKEND_URL || '';

const api = {
  async fetch(endpoint, options = {}) {
    const token = localStorage.getItem('admin_token');
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { 'Authorization': `Bearer ${token}` }),
        ...options.headers,
      },
    });
    if (response.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = '/admin/login';
      throw new Error('Unauthorized');
    }
    return response.json();
  },
  get: (endpoint) => api.fetch(endpoint),
  post: (endpoint, data) => api.fetch(endpoint, { method: 'POST', body: JSON.stringify(data) }),
  put: (endpoint, data) => api.fetch(endpoint, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (endpoint) => api.fetch(endpoint, { method: 'DELETE' }),
};

export { api };

// Login Page
const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        localStorage.setItem('admin_token', data.access_token);
        localStorage.setItem('admin_user', JSON.stringify(data.user));
        onLogin(data.user);
      } else {
        setError(data.detail || 'Login failed');
      }
    } catch (err) {
      setError('Connection error. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Ukiyo CMS</h1>
          <p className="text-white/50">Sign in to manage your content</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}
          
          <div>
            <label className="block text-white/70 text-sm mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="admin@ukiyoprod.com"
              required
            />
          </div>
          
          <div>
            <label className="block text-white/70 text-sm mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-white/30 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-colors disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <p className="text-center text-white/30 text-sm mt-8">
          Default: admin@ukiyoprod.com / ukiyo2024!
        </p>
      </motion.div>
    </div>
  );
};

// Sidebar Navigation
const Sidebar = ({ user, onLogout, isOpen, setIsOpen }) => {
  const location = useLocation();
  
  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
    { path: '/admin/digital-products', icon: Package, label: 'Digital Products' },
    { path: '/admin/case-studies', icon: Briefcase, label: 'Case Studies' },
    { path: '/admin/pages', icon: Layout, label: 'Page Editor' },
    { path: '/admin/brand-activations', icon: Palette, label: 'Brand Activations' },
    { path: '/admin/posts', icon: FileText, label: 'Blog Posts' },
    { path: '/admin/media', icon: Image, label: 'Media Library' },
    { path: '/admin/seo', icon: Search, label: 'SEO Settings' },
    { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/admin/settings', icon: Settings, label: 'Site Settings' },
  ];
  
  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
      
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#0a0a0a] border-r border-white/10 transform transition-transform lg:transform-none ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/10">
            <Link to="/admin" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                <span className="text-black font-bold text-lg">U</span>
              </div>
              <div>
                <div className="font-bold text-white">Ukiyo CMS</div>
                <div className="text-white/40 text-xs">Content Manager</div>
              </div>
            </Link>
          </div>
          
          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive(item.path, item.exact)
                    ? 'bg-white text-black'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
          
          {/* User section */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3 px-4 py-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <User className="w-5 h-5 text-white/60" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-medium truncate">{user?.name}</div>
                <div className="text-white/40 text-xs truncate">{user?.email}</div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-3 px-4 py-3 w-full text-white/60 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors mt-2"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

// Dashboard Home
const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsRes, postsRes] = await Promise.all([
          api.get('/api/analytics/summary?days=30'),
          api.get('/api/blog/posts?limit=5')
        ]);
        setStats(analyticsRes);
        setRecentPosts(postsRes);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-white/50">Welcome back! Here's what's happening.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
          <div className="text-white/40 text-sm mb-2">Total Page Views</div>
          <div className="text-3xl font-bold text-white">{stats?.total_views || 0}</div>
          <div className="text-white/40 text-xs mt-1">Last 30 days</div>
        </div>
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
          <div className="text-white/40 text-sm mb-2">Unique Visitors</div>
          <div className="text-3xl font-bold text-white">{stats?.unique_visitors || 0}</div>
          <div className="text-white/40 text-xs mt-1">Last 30 days</div>
        </div>
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
          <div className="text-white/40 text-sm mb-2">Blog Posts</div>
          <div className="text-3xl font-bold text-white">{recentPosts?.length || 0}</div>
          <div className="text-white/40 text-xs mt-1">Published</div>
        </div>
        <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
          <div className="text-white/40 text-sm mb-2">Top Referrer</div>
          <div className="text-xl font-bold text-white truncate">{stats?.referrer_stats?.[0]?.source || 'Direct'}</div>
          <div className="text-white/40 text-xs mt-1">{stats?.referrer_stats?.[0]?.count || 0} visits</div>
        </div>
      </div>
      
      {/* Recent Posts */}
      <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-white">Recent Posts</h2>
          <Link to="/admin/posts" className="text-white/50 hover:text-white text-sm flex items-center gap-1">
            View all <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        
        {recentPosts.length === 0 ? (
          <p className="text-white/40 text-center py-8">No posts yet. Create your first post!</p>
        ) : (
          <div className="space-y-3">
            {recentPosts.map((post) => (
              <Link
                key={post.id}
                to={`/admin/posts/${post.id}`}
                className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
              >
                <div>
                  <div className="text-white font-medium">{post.title}</div>
                  <div className="text-white/40 text-sm">{post.category} • {post.views} views</div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  post.status === 'published' ? 'bg-emerald-500/20 text-emerald-400' :
                  post.status === 'draft' ? 'bg-amber-500/20 text-amber-400' :
                  'bg-blue-500/20 text-blue-400'
                }`}>
                  {post.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Placeholder pages (to be expanded)
const PostsPage = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-white">Blog Posts</h1>
      <Link to="/admin/posts/new" className="px-4 py-2 bg-white text-black rounded-xl font-medium hover:bg-gray-200">
        New Post
      </Link>
    </div>
    <p className="text-white/50">Manage your blog posts here.</p>
  </div>
);

const MediaPage = () => {
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [stats, setStats] = useState(null);

  const fetchMedia = async () => {
    try {
      const [mediaData, statsData] = await Promise.all([
        api.get('/api/media/?limit=50'),
        api.get('/api/media/library/stats')
      ]);
      setMedia(mediaData);
      setStats(statsData);
    } catch (err) {
      console.error('Failed to fetch media:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMedia();
  }, []);

  const handleUpload = async (files) => {
    if (!files?.length) return;
    setUploading(true);

    for (const file of files) {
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
      } catch (err) {
        console.error('Upload error:', err);
      }
    }
    
    setUploading(false);
    fetchMedia();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const files = [...e.dataTransfer.files];
    handleUpload(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDelete = async (mediaId) => {
    if (!window.confirm('Delete this file?')) return;
    try {
      await api.delete(`/api/media/${mediaId}`);
      fetchMedia();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  const copyUrl = (url) => {
    navigator.clipboard.writeText(url);
    alert('URL copied!');
  };

  const formatSize = (bytes) => {
    if (!bytes) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6" data-testid="media-library">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Media Library</h1>
          <p className="text-white/50 mt-1">
            {stats ? `${stats.total_files} files • ${stats.total_size_mb} MB used` : 'Loading...'}
          </p>
        </div>
      </div>

      {/* Upload Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`p-8 rounded-2xl border-2 border-dashed transition-colors ${
          dragActive 
            ? 'border-white/40 bg-white/5' 
            : 'border-white/10 hover:border-white/20'
        }`}
      >
        <input
          type="file"
          multiple
          accept="image/*,video/*,application/pdf"
          onChange={(e) => handleUpload([...e.target.files])}
          className="hidden"
          id="media-upload-input"
          disabled={uploading}
        />
        <label
          htmlFor="media-upload-input"
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          {uploading ? (
            <>
              <div className="w-10 h-10 border-2 border-white/20 border-t-white rounded-full animate-spin mb-3" />
              <span className="text-white">Uploading...</span>
            </>
          ) : (
            <>
              <svg className="w-12 h-12 text-white/40 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="text-white font-medium">Drop files here or click to upload</span>
              <span className="text-white/40 text-sm mt-1">Images, videos, and PDFs up to 50MB</span>
            </>
          )}
        </label>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
        </div>
      ) : media.length === 0 ? (
        <div className="text-center py-12">
          <svg className="w-16 h-16 text-white/20 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-white/50">No media files yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {media.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-xl overflow-hidden bg-white/5 border border-white/10"
            >
              {item.file_type === 'image' ? (
                <img src={item.url} alt={item.alt_text || ''} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              )}
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                <button
                  onClick={() => copyUrl(item.url)}
                  className="px-3 py-1.5 bg-white text-black text-sm rounded-lg hover:bg-gray-200"
                >
                  Copy URL
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="px-3 py-1.5 bg-red-500/80 text-white text-sm rounded-lg hover:bg-red-500"
                >
                  Delete
                </button>
                <span className="text-white/60 text-xs mt-1">{formatSize(item.size)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const SEOPage = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-white">SEO Settings</h1>
    <p className="text-white/50">Optimize your pages for search engines.</p>
  </div>
);

const AnalyticsPage = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-white">Analytics</h1>
    <p className="text-white/50">View your website analytics.</p>
  </div>
);

const SettingsPage = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-white">Site Settings</h1>
    <p className="text-white/50">Configure your website settings.</p>
  </div>
);

// Main Admin Layout
const AdminDashboard = () => {
  const [user, setUser] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    const savedUser = localStorage.getItem('admin_user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    navigate('/admin');
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <AdminContext.Provider value={{ user, api }}>
      <div className="min-h-screen bg-black flex">
        <Sidebar 
          user={user} 
          onLogout={handleLogout}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
        
        <div className="flex-1 flex flex-col min-h-screen">
          {/* Mobile header */}
          <header className="lg:hidden flex items-center justify-between p-4 border-b border-white/10">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 text-white/60 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <span className="text-white font-bold">Ukiyo CMS</span>
            <div className="w-10" />
          </header>
          
          {/* Main content */}
          <main className="flex-1 p-6 lg:p-8 overflow-auto">
            <Routes>
              <Route path="/" element={<DashboardHome />} />
              <Route path="/pages" element={<PagesPage />} />
              <Route path="/digital-products" element={<DigitalProductsList />} />
              <Route path="/digital-products/:productId" element={<DigitalProductDetail />} />
              <Route path="/case-studies" element={<CaseStudiesList />} />
              <Route path="/case-studies/:id" element={<CaseStudyEditor />} />
              <Route path="/brand-activations" element={<BrandActivationsList />} />
              <Route path="/posts" element={<BlogPostsList />} />
              <Route path="/posts/:postId" element={<BlogPostEditor />} />
              <Route path="/media" element={<MediaPage />} />
              <Route path="/seo" element={<SEOPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </AdminContext.Provider>
  );
};

export default AdminDashboard;
