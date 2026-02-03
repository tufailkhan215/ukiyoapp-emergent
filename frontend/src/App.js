import React from 'react';
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AnimatePresence } from 'framer-motion';

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import SmoothScroll from './components/layout/SmoothScroll';

// Pages
import HomePage from './pages/Home/HomePage';
import ServicesPage from './pages/Services/ServicesPage';
import ServiceDetailPage from './pages/Services/details/ServiceDetailPage';
import WorkPage from './pages/Work/WorkPage';
import AboutPage from './pages/About/AboutPage';
import BlogPage from './pages/Blog/BlogPage';
import BlogCategoryPage from './pages/Blog/BlogCategoryPage';
import ContactPage from './pages/Contact/ContactPage';

function App() {
  return (
    <div className="App bg-[#fafafa] min-h-screen">
      <BrowserRouter>
        <SmoothScroll>
          <Navbar />
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              {/* Service Detail Pages */}
              <Route path="/services/:serviceId" element={<ServiceDetailPage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:id" element={<WorkPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/category/:categoryId" element={<BlogCategoryPage />} />
              <Route path="/blog/:id" element={<BlogPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </AnimatePresence>
          <Footer />
        </SmoothScroll>
      </BrowserRouter>
    </div>
  );
}

export default App;
