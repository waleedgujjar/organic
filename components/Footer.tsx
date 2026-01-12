"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, Variants } from 'framer-motion';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';

const FooterSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'SEO', href: '#seo' },
    { name: 'PPC', href: '#ppc' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' }
  ];

  const services = [
    { name: 'SEO Optimization', href: '#seo-optimization' },
    { name: 'Digital Strategy', href: '#digital-strategy' },
    { name: 'PPC Marketing', href: '#ppc-marketing' },
    { name: 'Content Marketing', href: '#content' },
    { name: 'Social Media', href: '#social' }
  ];

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: Mail, label: 'Email', value: 'hello@Organic Growth Labs.com', href: 'mailto:hello@Organic Growth Labs.com' },
    { icon: MapPin, label: 'Address', value: '123 Business Ave, Suite 100, New York, NY 10001', href: '#' }
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

   const itemVariants: Variants = {
     hidden: { opacity: 0, y: 30 },
     visible: {
       opacity: 1,
       y: 0,
       transition: {
         duration: 0.6
       }
     }
   };

  return (
    <footer 
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#0a0f2c] to-[#050510]"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Overlay */}
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-[#3B82F6]/5 to-transparent"></div>
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-gradient-to-tl from-[#8B5CF6]/8 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#6366F1]/6 to-transparent rounded-full blur-3xl"></div>
        
        {/* Subtle Grid */}
        <div className="absolute inset-0 opacity-[0.02]" 
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>

      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16"
        >
          
          {/* Column 1 - Logo & Mission */}
          <motion.div variants={itemVariants} className="space-y-6">
            {/* Logo */}
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-white via-blue-400 to-indigo-500 bg-clip-text text-transparent mb-4">
                Organic Growth Labs
              </h3>
              <p className="text-blue-200/70 leading-relaxed text-sm">
                Empowering businesses with cutting-edge SEO and digital marketing solutions. We turn data into growth, traffic into leads, and clicks into conversions.
              </p>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 group bg-white/5 border border-white/10 hover:border-blue-400/30"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'linear-gradient(135deg, #3B82F6, #6366F1)';
                      e.currentTarget.style.boxShadow = '0 10px 30px rgba(59, 130, 246, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4 text-white" strokeWidth={2} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2 - Quick Links */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-blue-200/70 hover:text-blue-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Services */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-blue-200/70 hover:text-blue-400 transition-colors duration-300 text-sm flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Contact */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <li key={index}>
                    <a 
                      href={contact.href}
                      className="flex items-start gap-3 text-blue-200/70 hover:text-blue-400 transition-colors duration-300 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:border-blue-400/30 transition-all duration-300">
                        <Icon className="w-4 h-4 text-blue-400" strokeWidth={2} />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-blue-300/60 mb-1">{contact.label}</div>
                        <div className="text-sm">{contact.value}</div>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Newsletter Signup */}
            <div className="pt-4">
              <p className="text-xs text-blue-200/70 mb-3">Subscribe to our newsletter</p>
              <div className="flex gap-2">
                <input 
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 rounded-lg text-sm text-white placeholder:text-blue-200/50 transition-all duration-300 outline-none bg-white/5 border border-white/10"
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3B82F6';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 rounded-lg font-semibold text-white text-sm transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
                    boxShadow: '0 5px 20px rgba(59, 130, 246, 0.3)'
                  }}
                >
                  Join
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Divider Line */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="py-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <p className="text-blue-200/70 text-sm">
              © 2025{' '}
              <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent font-semibold">
                Organic Growth Labs
              </span>
              . All Rights Reserved.
            </p>

            {/* Legal Links */}
            <div className="flex items-center gap-6">
              <a href="#privacy" className="text-blue-200/70 hover:text-blue-400 transition-colors duration-300 text-sm">
                Privacy Policy
              </a>
              <a href="#terms" className="text-blue-200/70 hover:text-blue-400 transition-colors duration-300 text-sm">
                Terms of Service
              </a>
              <a href="#cookies" className="text-blue-200/70 hover:text-blue-400 transition-colors duration-300 text-sm">
                Cookie Policy
              </a>
            </div>
          </div>

          {/* Made with love */}
          <motion.p 
            initial={{ opacity: 0 }}
            animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="text-center text-blue-300/60 text-xs mt-6"
          >
            Crafted with{' '}
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              className="inline-block text-red-500"
            >
              ♥
            </motion.span>
            {' '}by the Organic Growth Labs Team
          </motion.p>
        </motion.div>
      </div>

      {/* Floating Decorative Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -15, 0],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5
          }}
          className="absolute w-1 h-1 rounded-full bg-blue-400"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${Math.random() * 100}%`
          }}
        />
      ))}
    </footer>
  );
};

export default FooterSection;