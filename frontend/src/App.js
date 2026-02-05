import React from 'react';
import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from 'framer-motion';

// Context Providers
import { PageContentProvider } from './context/PageContentContext';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SmoothScroll from './components/layout/SmoothScroll';

// Pages
import HomePage from './pages/Home/HomePage';
import ServicesPage from './pages/Services/ServicesPage';
import ServiceDetailPage from './pages/Services/details/ServiceDetailPage';
import WorkPage from './pages/Work/WorkPage';
import CaseStudyDetailPage from './pages/Work/CaseStudyDetailPage';
import AboutPage from './pages/About/AboutPage';
import BlogPage from './pages/Blog/BlogPage';
import BlogCategoryPage from './pages/Blog/BlogCategoryPage';
import BlogArticlePage from './pages/Blog/BlogArticlePage';
import ContactPage from './pages/Contact/ContactPage';
import GalleryPage from './pages/Gallery/GalleryPage';
import MembershipPage from './pages/Membership/MembershipPage';
import MembershipSuccessPage from './pages/Membership/MembershipSuccessPage';
import ShopCategoryPage from './pages/Shop/ShopCategoryPage';
import ProductDetailPage from './pages/Shop/ProductDetailPage';
import PrivacyPage from './pages/Legal/PrivacyPage';
import TermsPage from './pages/Legal/TermsPage';

// Admin Dashboard
import AdminDashboard from './pages/Admin/AdminDashboard';

// Layout wrapper to conditionally show navbar/footer
const Layout = ({ children }) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  
  if (isAdmin) {
    return children;
  }
  
  return (
    <SmoothScroll>
      <Navbar />
      <AnimatePresence mode="wait">
        {children}
      </AnimatePresence>
      <Footer />
    </SmoothScroll>
  );
};

function App() {
  return (
    <div className="App bg-black min-h-screen">
      <BrowserRouter>
        <PageContentProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:caseStudyId" element={<CaseStudyDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/category/:categoryId" element={<BlogCategoryPage />} />
              <Route path="/blog/:id" element={<BlogArticlePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/membership" element={<MembershipPage />} />
              <Route path="/membership/success" element={<MembershipSuccessPage />} />
                <Route path="/shop/:categorySlug" element={<ShopCategoryPage />} />
                <Route path="/shop/:categorySlug/:productSlug" element={<ProductDetailPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/terms" element={<TermsPage />} />
                {/* Admin Dashboard */}
                <Route path="/admin/*" element={<AdminDashboard />} />
              </Routes>
          </Layout>
        </PageContentProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
