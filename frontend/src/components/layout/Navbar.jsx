import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { servicesNavigation } from '../../data/serviceDetails';

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services', hasDropdown: true },
  { name: 'Work', path: '/work' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [location]);

  const menuVariants = {
    closed: {
      clipPath: 'circle(0% at calc(100% - 40px) 40px)',
      transition: { type: 'spring', stiffness: 400, damping: 40, delay: 0.2 }
    },
    open: {
      clipPath: 'circle(150% at calc(100% - 40px) 40px)',
      transition: { type: 'spring', stiffness: 20, restDelta: 2 }
    }
  };

  const linkVariants = {
    closed: { opacity: 0, y: 50 },
    open: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.3 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link to="/" className="relative z-50">
              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                <span className="text-2xl lg:text-3xl font-bold text-white tracking-tighter">UKIYO</span>
                <span className="text-[10px] text-white/60 font-light tracking-widest hidden sm:block">PRODUCTIONS</span>
              </motion.div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              {navigation.map((item) => (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link to={item.path} className="group relative flex items-center gap-1">
                    <span className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
                      location.pathname === item.path || location.pathname.startsWith(item.path + '/')
                        ? 'text-white'
                        : 'text-white/60 hover:text-white'
                    }`}>
                      {item.name}
                    </span>
                    {item.hasDropdown && (
                      <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-300 ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                    )}
                    <motion.span
                      className="absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-white to-gray-400"
                      initial={{ width: 0 }}
                      animate={{ width: location.pathname === item.path || location.pathname.startsWith(item.path + '/') ? '100%' : 0 }}
                      whileHover={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>

                  {/* Dropdown Menu */}
                  {item.hasDropdown && (
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 pt-4"
                        >
                          <div className="w-[600px] bg-black/95 backdrop-blur-xl border border-white/10 p-6 grid grid-cols-2 gap-6">
                            {servicesNavigation.map((category, idx) => (
                              <div key={idx}>
                                <Link 
                                  to={category.path}
                                  className="text-xs font-medium text-white/40 tracking-[0.2em] uppercase mb-3 block hover:text-white/60 transition-colors"
                                >
                                  {category.category}
                                </Link>
                                <div className="space-y-2">
                                  {category.items.map((subItem, subIdx) => (
                                    <Link
                                      key={subIdx}
                                      to={subItem.path}
                                      className="block text-sm text-white/70 hover:text-white hover:translate-x-1 transition-all py-1"
                                    >
                                      {subItem.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group flex items-center gap-2 px-6 py-3 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors duration-300"
                >
                  Start Project
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </motion.button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden relative z-50 w-12 h-12 flex items-center justify-center"
              data-testid="mobile-menu-button"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6 text-white" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center lg:hidden overflow-y-auto py-24"
          >
            <div className="flex flex-col items-center gap-6">
              {navigation.map((item, i) => (
                <motion.div key={item.name} custom={i} variants={linkVariants} className="text-center">
                  <Link
                    to={item.path}
                    className="text-3xl sm:text-4xl font-bold text-white hover:text-gray-300 transition-colors"
                  >
                    {item.name}
                  </Link>
                  
                  {/* Mobile submenu for Services */}
                  {item.hasDropdown && (
                    <div className="mt-4 space-y-3">
                      {servicesNavigation.map((category, idx) => (
                        <div key={idx}>
                          <span className="text-xs text-white/40 tracking-[0.15em] uppercase">{category.category}</span>
                          <div className="mt-2 space-y-2">
                            {category.items.map((subItem, subIdx) => (
                              <Link
                                key={subIdx}
                                to={subItem.path}
                                className="block text-sm text-white/60 hover:text-white transition-colors"
                              >
                                {subItem.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <motion.div custom={navigation.length} variants={linkVariants} className="mt-8">
                <Link
                  to="/contact"
                  className="flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full text-lg font-semibold"
                >
                  Start Project
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
