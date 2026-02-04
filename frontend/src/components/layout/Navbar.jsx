import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  }, [location]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const menuVariants = {
    closed: { clipPath: 'circle(0% at calc(100% - 40px) 40px)', transition: { type: 'spring', stiffness: 400, damping: 40, delay: 0.2 } },
    open: { clipPath: 'circle(150% at calc(100% - 40px) 40px)', transition: { type: 'spring', stiffness: 20, restDelta: 2 } }
  };

  const linkVariants = {
    closed: { opacity: 0, y: 50 },
    open: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] } })
  };

  const shopSubcategories = [
    { name: 'Automation Templates', path: '/shop/automation-templates' },
    { name: 'Courses', path: '/shop/courses' },
    { name: 'AI Agents', path: '/shop/ai-agents' },
    { name: 'Shopify Sections', path: '/shop/shopify-sections' }
  ];

  const serviceSubcategories = [
    { name: 'Company Agent Builder', path: '/services/company-agent-builder' },
    { name: 'AI Revenue Concierge', path: '/services/ai-revenue-concierge' },
    { name: 'Partnership & Collaboration', path: '/services/partnership-collaboration' },
    { name: 'Graphic Design', path: '/services/graphic-design' },
    { name: 'Web Development', path: '/services/web-development' },
    { name: 'Mobile App Development', path: '/services/mobile-app-development' }
  ];

  const toggleMobileDropdown = (name) => {
    setMobileDropdown(mobileDropdown === name ? null : name);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}
      >
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            <Link to="/" className="relative z-50">
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                <span className="text-2xl lg:text-3xl font-bold text-white tracking-tighter">UKIYO</span>
                <span className="text-[10px] text-white/50 font-light tracking-widest hidden sm:block">PRODUCTIONS</span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              <NavLink name="Home" path="/" location={location} />
              
              {/* Services Dropdown */}
              <div className="relative" onMouseEnter={() => setActiveDropdown('Services')} onMouseLeave={() => setActiveDropdown(null)}>
                <Link to="/services" className="group relative flex items-center gap-1">
                  <span className={`text-sm font-medium tracking-wide transition-colors duration-300 ${location.pathname.startsWith('/services') ? 'text-white' : 'text-white/60 hover:text-white'}`}>Services</span>
                  <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-300 ${activeDropdown === 'Services' ? 'rotate-180' : ''}`} />
                </Link>
                
                <AnimatePresence>
                  {activeDropdown === 'Services' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }} className="absolute top-full left-0 pt-4">
                      <div className="w-[600px] bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-6 grid grid-cols-2 gap-6">
                        <DropdownCategory title="Brand Strategy" services={[
                          { name: 'Company Agent Builder', path: '/services/company-agent-builder' },
                          { name: 'Partnership & Collaboration', path: '/services/partnership-collaboration' }
                        ]} />
                        <DropdownCategory title="AI Automations" services={[
                          { name: 'AI Revenue Concierge', path: '/services/ai-revenue-concierge' }
                        ]} />
                        <DropdownCategory title="Brand Identity" services={[
                          { name: 'Graphic Design & Brand Identity', path: '/services/graphic-design' }
                        ]} />
                        <DropdownCategory title="Digital Experience" services={[
                          { name: 'Website & Web Development', path: '/services/web-development' },
                          { name: 'Mobile & App Development', path: '/services/mobile-app-development' }
                        ]} />
                        <DropdownCategory title="Content Production" services={[
                          { name: 'Monthly Content Calendar', path: '/services/monthly-content-calendar' },
                          { name: 'Pinterest SEO Services', path: '/services/pinterest-seo' },
                          { name: 'SEO Blog Services', path: '/services/seo-blog' }
                        ]} />
                        <DropdownCategory title="Growth Marketing" services={[
                          { name: 'Klaviyo Flows Services', path: '/services/klaviyo-flows' },
                          { name: 'Paid Ads Creative System', path: '/services/paid-ads-creative' },
                          { name: 'Virtual Assistance', path: '/services/virtual-assistance' }
                        ]} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <NavLink name="Work" path="/work" location={location} />
              <NavLink name="Gallery" path="/gallery" location={location} />
              <NavLink name="About" path="/about" location={location} />
              
              {/* Shop Dropdown */}
              <div className="relative" onMouseEnter={() => setActiveDropdown('Shop')} onMouseLeave={() => setActiveDropdown(null)}>
                <Link to="/membership" className="group relative flex items-center gap-1">
                  <span className={`text-sm font-medium tracking-wide transition-colors duration-300 ${location.pathname.startsWith('/shop') || location.pathname === '/membership' ? 'text-white' : 'text-white/60 hover:text-white'}`}>Shop</span>
                  <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-300 ${activeDropdown === 'Shop' ? 'rotate-180' : ''}`} />
                </Link>
                
                <AnimatePresence>
                  {activeDropdown === 'Shop' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }} className="absolute top-full left-0 pt-4">
                      <div className="w-[280px] bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-4">
                        <Link to="/membership" className="block px-4 py-3 text-white font-medium hover:bg-white/5 rounded-lg transition-colors mb-2">
                          Membership Overview
                        </Link>
                        <div className="h-px bg-white/10 my-2" />
                        <span className="text-[10px] text-white/40 font-medium tracking-[0.2em] uppercase px-4 block mb-2">Categories</span>
                        {shopSubcategories.map((item, i) => (
                          <Link key={i} to={item.path} className="block px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              
              <NavLink name="Contact" path="/contact" location={location} />
            </div>

            <div className="hidden lg:block">
              <Link to="/contact">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="group flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors duration-300">
                  Start Project
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </div>

            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden relative z-50 w-12 h-12 flex items-center justify-center" data-testid="mobile-menu-button">
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <X className="w-6 h-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Menu className="w-6 h-6 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial="closed" 
            animate="open" 
            exit="closed" 
            variants={menuVariants} 
            className="fixed inset-0 z-40 bg-black lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col pt-28 pb-12 px-6 min-h-screen">
              {/* Home */}
              <motion.div custom={0} variants={linkVariants} className="border-b border-white/10 py-4">
                <Link to="/" className="text-2xl font-bold text-white">Home</Link>
              </motion.div>

              {/* Services with Dropdown */}
              <motion.div custom={1} variants={linkVariants} className="border-b border-white/10">
                <button 
                  onClick={() => toggleMobileDropdown('services')}
                  className="w-full flex items-center justify-between py-4"
                >
                  <span className="text-2xl font-bold text-white">Services</span>
                  <motion.div animate={{ rotate: mobileDropdown === 'services' ? 90 : 0 }}>
                    <ChevronRight className="w-6 h-6 text-white/60" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {mobileDropdown === 'services' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-4 space-y-1">
                        <Link to="/services" className="block py-2 text-white/60 hover:text-white transition-colors">
                          All Services →
                        </Link>
                        {serviceSubcategories.map((item, i) => (
                          <Link key={i} to={item.path} className="block py-2 text-white/50 hover:text-white transition-colors text-sm">
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Work */}
              <motion.div custom={2} variants={linkVariants} className="border-b border-white/10 py-4">
                <Link to="/work" className="text-2xl font-bold text-white">Work</Link>
              </motion.div>

              {/* Gallery */}
              <motion.div custom={3} variants={linkVariants} className="border-b border-white/10 py-4">
                <Link to="/gallery" className="text-2xl font-bold text-white">Gallery</Link>
              </motion.div>

              {/* About */}
              <motion.div custom={4} variants={linkVariants} className="border-b border-white/10 py-4">
                <Link to="/about" className="text-2xl font-bold text-white">About</Link>
              </motion.div>

              {/* Shop with Dropdown */}
              <motion.div custom={5} variants={linkVariants} className="border-b border-white/10">
                <button 
                  onClick={() => toggleMobileDropdown('shop')}
                  className="w-full flex items-center justify-between py-4"
                >
                  <span className="text-2xl font-bold text-white">Shop</span>
                  <motion.div animate={{ rotate: mobileDropdown === 'shop' ? 90 : 0 }}>
                    <ChevronRight className="w-6 h-6 text-white/60" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {mobileDropdown === 'shop' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pb-4 pl-4 space-y-1">
                        <Link to="/membership" className="block py-2 text-white/60 hover:text-white transition-colors">
                          Membership Overview →
                        </Link>
                        <div className="pt-2 pb-1">
                          <span className="text-[10px] text-white/30 font-medium tracking-[0.2em] uppercase">Categories</span>
                        </div>
                        {shopSubcategories.map((item, i) => (
                          <Link key={i} to={item.path} className="block py-2 text-white/50 hover:text-white transition-colors text-sm">
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Contact */}
              <motion.div custom={6} variants={linkVariants} className="border-b border-white/10 py-4">
                <Link to="/contact" className="text-2xl font-bold text-white">Contact</Link>
              </motion.div>

              {/* CTA Button */}
              <motion.div custom={7} variants={linkVariants} className="mt-8">
                <Link 
                  to="/contact" 
                  className="flex items-center justify-center gap-2 w-full px-8 py-4 bg-white text-black rounded-full text-lg font-semibold"
                >
                  Start Project <ArrowUpRight className="w-5 h-5" />
                </Link>
              </motion.div>

              {/* Social Links */}
              <motion.div custom={8} variants={linkVariants} className="mt-auto pt-8">
                <div className="flex items-center justify-center gap-4 text-white/40 text-sm">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                  <span>•</span>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                  <span>•</span>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Twitter</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const NavLink = ({ name, path, location }) => (
  <Link to={path} className="group relative">
    <span className={`text-sm font-medium tracking-wide transition-colors duration-300 ${location.pathname === path ? 'text-white' : 'text-white/60 hover:text-white'}`}>{name}</span>
    <motion.span className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-white to-gray-400" initial={{ width: 0 }} animate={{ width: location.pathname === path ? '100%' : 0 }} whileHover={{ width: '100%' }} transition={{ duration: 0.3 }} />
  </Link>
);

const DropdownCategory = ({ title, services }) => (
  <div>
    <span className="text-xs font-medium text-white/40 tracking-[0.2em] uppercase mb-3 block">{title}</span>
    <div className="space-y-2">
      {services.map((service, i) => (
        <Link key={i} to={service.path} className="block text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all py-1">{service.name}</Link>
      ))}
    </div>
  </div>
);

export default Navbar;
