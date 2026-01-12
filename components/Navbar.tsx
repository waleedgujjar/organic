"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, TrendingUp } from 'lucide-react';

const PremiumNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = {
    seo: {
      label: 'SEO Services',
      items: [
        { name: 'On-Page SEO', desc: 'Content & technical optimization' },
        { name: 'Off-Page SEO', desc: 'Authority building strategies' },
        { name: 'Local SEO', desc: 'Dominate local search' },
        { name: 'Technical SEO', desc: 'Site performance & indexing' },
        { name: 'SEO Audit', desc: 'Complete site analysis' },
      ]
    },
    backlinks: {
      label: 'Backlink Services',
      items: [
        { name: 'High-DA Backlinks', desc: 'Premium authority links' },
        { name: 'Guest Posting', desc: 'Quality content placement' },
        { name: 'Link Building', desc: 'Strategic link acquisition' },
        { name: 'Niche Edits', desc: 'Contextual link insertion' },
        { name: 'Link Outreach', desc: 'Manual relationship building' },
      ]
    },
    content: {
      label: 'Content Marketing',
      items: [
        { name: 'Content Strategy', desc: 'Data-driven planning' },
        { name: 'SEO Content Writing', desc: 'Optimized blog posts' },
        { name: 'Copywriting', desc: 'Conversion-focused copy' },
        { name: 'Content Optimization', desc: 'Improve existing content' },
        { name: 'Content Calendar', desc: 'Strategic scheduling' },
      ]
    },
    resources: {
      label: 'Resources',
      items: [
        { name: 'SEO Blog', desc: 'Latest strategies & tips' },
        { name: 'Case Studies', desc: 'Real client results' },
        { name: 'SEO Tools', desc: 'Free SEO utilities' },
        { name: 'Knowledge Base', desc: 'Complete SEO guides' },
      ]
    }
  };

  const DropdownMenu = ({ items, isOpen }: { items: typeof navItems.seo.items; isOpen: boolean }) => (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 z-50"
        >
          <div className="bg-[#0a0f2c]/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
            <div className="p-2">
              {items.map((item, i) => (
                <motion.a
                  key={i}
                  href="#"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="block p-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                >
                  <div className="text-white font-medium text-sm mb-0.5 group-hover:text-blue-400 transition-colors">
                    {item.name}
                  </div>
                  <div className="text-blue-200/50 text-xs">{item.desc}</div>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const MobileMenu = () => (
    <AnimatePresence>
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#050510]/98 backdrop-blur-xl border-l border-white/10 z-50 overflow-y-auto lg:hidden"
          >
            <div className="p-6">
              {/* Close Button */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {/* Logo */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">Organic Growth Labs</span>
              </div>

              {/* Mobile Nav Items */}
              <div className="space-y-1 mb-6">
                {Object.entries(navItems).map(([key, section]) => (
                  <div key={key}>
                    <button
                      onClick={() => setActiveDropdown(activeDropdown === key ? null : key)}
                      className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors text-white font-medium"
                    >
                      {section.label}
                      <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === key ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === key && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-4 py-2 space-y-1">
                            {section.items.map((item, i) => (
                              <a
                                key={i}
                                href="#"
                                className="block p-3 rounded-lg hover:bg-white/5 transition-colors"
                              >
                                <div className="text-white text-sm font-medium">{item.name}</div>
                                <div className="text-blue-200/50 text-xs">{item.desc}</div>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                <a href="#" className="block p-4 rounded-xl hover:bg-white/5 transition-colors text-white font-medium">
                  Pricing
                </a>
              </div>

              {/* Mobile CTAs */}
              <div className="space-y-3 pt-6 border-t border-white/10">
                <a
                  href="#"
                  className="block w-full py-3 px-6 text-center text-white font-medium rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                >
                  Login
                </a>
                <a
                  href="#"
                  className="block w-full py-3 px-6 text-center text-white font-semibold rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-purple-600 transition-all duration-300 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                >
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#050510]/80 backdrop-blur-xl border-b border-white/10 shadow-[0_0_30px_rgba(59,130,246,0.1)]' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <a href="#" className="flex items-center gap-3 group">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-all duration-300"
              >
                <TrendingUp className="w-5 h-5 text-white" />
              </motion.div>
              <span className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                Organic Growth Labs
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {Object.entries(navItems).map(([key, section]) => (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(key)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors rounded-lg hover:bg-white/5">
                    {section.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <DropdownMenu items={section.items} isOpen={activeDropdown === key} />
                </div>
              ))}
              <a href="#" className="px-4 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors rounded-lg hover:bg-white/5">
                Pricing
              </a>
            </div>

            {/* Right Side CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="#"
                className="px-5 py-2 text-sm font-medium text-white hover:text-blue-400 transition-colors rounded-lg hover:bg-white/5"
              >
                Login
              </a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                className="relative px-6 py-2.5 text-sm font-semibold text-white rounded-full overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 group-hover:from-blue-500 group-hover:to-purple-600 transition-all duration-300" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-blue-400 to-indigo-500" />
                <span className="relative z-10">Get Started</span>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <Menu className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <MobileMenu />
    </>
  );
};

export default PremiumNavbar;