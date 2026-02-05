// Admin Dashboard - Main Layout
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  LayoutDashboard, FileText, Image, Settings, Search, 
  BarChart3, LogOut, Menu, X, ChevronRight, User, Package
} from 'lucide-react';
import { DigitalProductsList, DigitalProductDetail } from './DigitalProductsPage';
import { BlogPostsList, BlogPostEditor } from './BlogPostsPage';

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

const MediaPage = () => (
  <div className="space-y-6">
    <h1 className="text-2xl font-bold text-white">Media Library</h1>
    <p className="text-white/50">Upload and manage your media files.</p>
  </div>
);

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
              <Route path="/digital-products" element={<DigitalProductsList />} />
              <Route path="/digital-products/:productId" element={<DigitalProductDetail />} />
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
