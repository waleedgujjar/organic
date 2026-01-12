"use client";
import React, { useEffect, useRef, useState } from 'react';
import { motion, Variants } from 'framer-motion';
import { Search, TrendingUp, Target, Users, Share2, FileText, ArrowRight } from 'lucide-react';

const ServicesSection = () => {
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

  const services = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Boost rankings, organic traffic, and website authority with AI-powered strategies.',
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      icon: TrendingUp,
      title: 'Digital Marketing Strategy',
      description: 'Tailored campaigns combining SEO + PPC + content + analytics for maximum ROI.',
      gradient: 'from-indigo-500 to-purple-600'
    },
    {
      icon: Target,
      title: 'PPC Advertising',
      description: 'High-ROI paid ads with advanced targeting and real-time optimization.',
      gradient: 'from-blue-600 to-indigo-500'
    },
    {
      icon: Users,
      title: 'Lead Generation Systems',
      description: 'Pure conversion frameworks and funnel-based acquisition engines.',
      gradient: 'from-purple-500 to-blue-600'
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build awareness + engagement using intelligent content and automation.',
      gradient: 'from-blue-500 to-purple-500'
    },
    {
      icon: FileText,
      title: 'Content Strategy & Copywriting',
      description: 'Premium SEO-optimized content that drives conversions and authority.',
      gradient: 'from-indigo-600 to-blue-500'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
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
         duration: 0.6,
         ease: [0.22, 1, 0.36, 1]
       }
     }
   };

  return (
    <section 
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-[#0b102f] via-[#0a0f2c] to-[#070b1f]"
    >
      {/* Noise Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Background Glow Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(99, 102, 241, 0.1) 40%, transparent 70%)',
          }}
        />
        <motion.div 
          animate={{
            opacity: [0.15, 0.3, 0.15],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, rgba(99, 102, 241, 0.08) 40%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-blue-500/10 backdrop-blur-sm border border-blue-400/20 text-blue-300 font-semibold text-sm">
              WHAT WE DELIVER
            </span>
          </motion.div>
          
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
            Our AI-Powered{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Growth Services
            </span>
          </h2>
          
          <p className="text-lg text-blue-100/70 max-w-2xl mx-auto leading-relaxed">
            Enterprise-grade solutions designed to dominate search rankings, scale authority, and drive measurable revenue growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  y: -4,
                  transition: { duration: 0.3 }
                }}
                className="group relative rounded-2xl p-8 cursor-pointer transition-all duration-500 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/30 hover:bg-white/[0.08]"
              >
                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-blue-500/10 to-indigo-500/10" />
                
                {/* Shadow Glow on Hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 -z-10" />

                {/* Icon Container */}
                <div className="relative mb-6">
                  <div 
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3`}
                  >
                    <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                  </div>
                  
                  {/* Icon Glow Effect */}
                  <div 
                    className={`absolute inset-0 w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}
                  />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-indigo-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-blue-200/70 leading-relaxed text-sm">
                    {service.description}
                  </p>

                  {/* Hover Arrow */}
                  <div className="mt-5 flex items-center gap-2 text-blue-400 font-semibold text-sm opacity-0 group-hover:opacity-100 transform translate-x-0 group-hover:translate-x-2 transition-all duration-300">
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Bottom Gradient Line */}
                <div 
                  className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r ${service.gradient}`}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative inline-flex items-center gap-3 px-10 py-4 rounded-xl font-bold text-white text-base overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 group-hover:from-blue-500 group-hover:via-indigo-500 group-hover:to-purple-600 transition-all duration-300" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-blue-400 to-indigo-500" />
            <span className="relative z-10">Explore All Services</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>

          {/* Decorative Underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-4 h-1 w-32 mx-auto rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500"
            style={{ transformOrigin: 'center' }}
          />
        </motion.div>
      </div>

      {/* Decorative Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </section>
  );
};

export default ServicesSection;