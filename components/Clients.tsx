"use client";
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const sectionRef = useRef(null);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Mitchell',
      role: 'CEO',
      company: 'TechVision Inc.',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      feedback:
        'Working with this agency transformed our digital presence completely. Within 6 months, we saw a 300% increase in organic traffic and our conversion rates doubled. Their strategic approach and attention to detail is unmatched.',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Marketing Director',
      company: 'GrowthLabs',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      feedback:
        "The ROI we've achieved has been phenomenal. Not only did they help us rank #1 for our target keywords, but they also built a complete lead generation system that brings in qualified prospects daily. Highly recommended!",
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Founder',
      company: 'EcoRetail Solutions',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      feedback:
        'Their expertise in e-commerce SEO is exceptional. They helped us scale from $50K to $500K in monthly revenue through strategic content marketing and PPC optimization. The team is professional, responsive, and results-driven.',
      rating: 5
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'VP of Sales',
      company: 'CloudSync Technologies',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      feedback:
        "Best decision we made for our business. The team doesn't just execute campaigns—they become true partners in your growth. Our lead quality improved dramatically, and we're closing deals faster than ever before.",
      rating: 5
    },
    {
      id: 5,
      name: 'Jennifer Park',
      role: 'CMO',
      company: 'FinanceFirst Group',
      photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop',
      feedback:
        'Outstanding results across all channels. They helped us dominate local search, build authority through content, and create a predictable pipeline of high-value clients. The transparency and communication throughout the process was excellent.',
      rating: 5
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      autoPlayRef.current = setInterval(() => {
        paginate(1);
      }, 5000);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isVisible, currentIndex]);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex(prevIndex =>
      newDirection === 1
        ? (prevIndex + 1) % testimonials.length
        : (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    }),
    center: { zIndex: 1, x: 0, opacity: 1, scale: 1 },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9
    })
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number): number =>
    Math.abs(offset) * velocity;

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

      {/* Background Glows */}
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

        {/* Floating Quote Icons */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-[15%] opacity-[0.03]"
        >
          <Quote className="w-32 h-32 text-blue-400" strokeWidth={1} />
        </motion.div>

        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-32 right-[15%] opacity-[0.03]"
        >
          <Quote className="w-40 h-40 text-indigo-400" strokeWidth={1} />
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isVisible ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-blue-500/10 backdrop-blur-sm border border-blue-400/20 text-blue-300 font-semibold text-sm">
              CLIENT TESTIMONIALS
            </span>
          </motion.div>

          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6" style={{ letterSpacing: '-0.02em' }}>
            What{' '}
            <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              Our Clients
            </span>{' '}
            Say
          </h2>

          <p className="text-lg text-blue-100/70 max-w-2xl mx-auto leading-relaxed">
            Real results from real businesses. Here's what industry leaders say about working with us.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative h-[500px] lg:h-[400px] flex items-center justify-center">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.3 }
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={(e, { offset, velocity }) => {
                  const swipe = swipePower(offset.x, velocity.x);
                  if (swipe < -swipeConfidenceThreshold) paginate(1);
                  else if (swipe > swipeConfidenceThreshold) paginate(-1);
                }}
                className="absolute w-full max-w-4xl"
              >
                <div className="relative p-8 lg:p-12 rounded-3xl cursor-grab active:cursor-grabbing bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
                  {/* Quote Icon Background */}
                  <div className="absolute top-8 left-8 opacity-[0.08]">
                    <Quote className="w-16 h-16 text-blue-400" strokeWidth={2} />
                  </div>

                  {/* Subtle Glow */}
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/5 to-indigo-500/5 pointer-events-none" />

                  {/* Content */}
                  <div className="relative flex flex-col lg:flex-row gap-8 items-start lg:items-center">
                    {/* Client Photo */}
                    <div className="flex-shrink-0 relative">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 p-1">
                        <div className="w-full h-full rounded-full bg-[#0a0f2c]"></div>
                      </div>

                      <img
                        src={testimonials[currentIndex].photo}
                        alt={testimonials[currentIndex].name}
                        className="relative w-24 h-24 lg:w-28 lg:h-28 rounded-full object-cover border-4 border-[#0a0f2c] shadow-xl"
                      />

                      <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg border-4 border-[#0a0f2c]">
                        <Star className="w-5 h-5 text-white fill-white" />
                      </div>
                    </div>

                    {/* Text Content */}
                    <div className="flex-1">
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-5 h-5 text-yellow-400 fill-yellow-400"
                          />
                        ))}
                      </div>

                      <p className="text-lg text-blue-100/80 leading-relaxed mb-6">
                        "{testimonials[currentIndex].feedback}"
                      </p>

                      <h4 className="text-xl font-bold text-white">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-blue-200/70 font-medium">
                        {testimonials[currentIndex].role} at{' '}
                        <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent font-semibold">
                          {testimonials[currentIndex].company}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none">
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (autoPlayRef.current) clearInterval(autoPlayRef.current);
                paginate(-1);
              }}
              className="pointer-events-auto w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 backdrop-blur-sm shadow-lg flex items-center justify-center text-blue-400 border border-white/20 hover:bg-white/15 transition-colors -ml-6 lg:-ml-20"
            >
              <ChevronLeft className="w-6 h-6" strokeWidth={3} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                if (autoPlayRef.current) clearInterval(autoPlayRef.current);
                paginate(1);
              }}
              className="pointer-events-auto w-12 h-12 lg:w-14 lg:h-14 rounded-full bg-white/10 backdrop-blur-sm shadow-lg flex items-center justify-center text-blue-400 border border-white/20 hover:bg-white/15 transition-colors -mr-6 lg:-mr-20"
            >
              <ChevronRight className="w-6 h-6" strokeWidth={3} />
            </motion.button>
          </div>

          {/* Dots Navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (autoPlayRef.current) clearInterval(autoPlayRef.current);
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
              >
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'w-8 bg-gradient-to-r from-blue-500 to-indigo-600'
                      : 'w-2 bg-white/20 hover:bg-white/30'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-20 max-w-4xl mx-auto"
        >
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '98%', label: 'Satisfaction Rate' },
            { value: '$50M+', label: 'Revenue Generated' },
            { value: '4.9/5', label: 'Average Rating' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-blue-400/30 transition-all duration-300 hover:bg-white/[0.08]"
            >
              <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-400 bg-clip-text text-transparent mb-2" style={{ letterSpacing: '-0.02em' }}>
                {stat.value}
              </div>
              <div className="text-sm text-blue-200/70 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Border Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </section>
  );
};

export default TestimonialsSection;