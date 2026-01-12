"use client";
import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';

const PremiumHero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const glowControls = useAnimation();

  useEffect(() => {
    setIsLoaded(true);

    // Infinite glow pulse
    const animateGlow = async () => {
      while (true) {
        await glowControls.start({
          opacity: [0.4, 0.8, 0.4],
          scale: [1, 1.05, 1],
          transition: { duration: 6, ease: "easeInOut" }
        });
      }
    };

    animateGlow();
  }, [glowControls]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#050510] via-[#0a0f2c] to-[#0b102f]">
      {/* Noise Texture Overlay */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Animated Radial Glow */}
      <motion.div
        animate={glowControls}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(99, 102, 241, 0.1) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20 pb-32">

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-center mb-6 max-w-6xl leading-tight"
          style={{ letterSpacing: '-0.03em' }}
        >
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent inline-block drop-shadow-[0_0_30px_rgba(59,130,246,0.3)]">
            The AI-Powered Growth Platform
          </span>
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-500 to-blue-500 bg-clip-text text-transparent inline-block">
            for SEO, Authority & Revenue
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-lg md:text-xl text-[#dbeafe] text-center max-w-3xl mb-4 leading-relaxed"
        >
          Manage your SEO, backlink authority, and software growth from one intelligent
          platform — powered by AI and delivered by expert teams.
        </motion.p>

        {/* Trust Line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-sm text-blue-300/60 text-center max-w-2xl mb-10"
        >
          Trusted by fast-growing brands to automate rankings, build authority, and scale digital infrastructure.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 mb-6"
        >
          {/* Primary Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-10 py-4 text-lg font-semibold text-white rounded-xl overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 group-hover:from-blue-500 group-hover:via-indigo-500 group-hover:to-purple-600 transition-all duration-300" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-gradient-to-r from-blue-400 to-indigo-500" />
            <span className="relative z-10">Start Free</span>
          </motion.button>

          {/* Secondary Glass Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-10 py-4 text-lg font-semibold text-white rounded-xl overflow-hidden group backdrop-blur-xl"
          >
            <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-all duration-300" />
            <div className="absolute inset-0 border border-white/10 group-hover:border-blue-400/30 rounded-xl transition-all duration-300 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]" />
            <span className="relative z-10">View Platform</span>
          </motion.button>
        </motion.div>

        {/* SEO Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xs text-blue-200/50 text-center max-w-2xl mb-16 italic"
        >
          An all-in-one AI SaaS for SEO management, backlink building, and custom software development.
        </motion.p>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isLoaded ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-20 max-w-4xl"
        >
          {[
            { icon: '⚡', text: 'AI-Driven SEO Optimization' },
            { icon: '🔗', text: 'High-Authority Backlink Network' },
            { icon: '⚙️', text: 'Custom Software & Web Platforms' },
            { icon: '📊', text: 'Live Performance Analytics' },
            { icon: '🚀', text: 'Automated Growth Workflows' },
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isLoaded ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.7 + i * 0.05 }}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-xl rounded-full border border-white/10 text-sm text-blue-100 hover:bg-white/10 hover:border-blue-400/30 transition-all duration-300 cursor-default group"
            >
              <span className="text-base group-hover:scale-110 transition-transform duration-200">{feature.icon}</span>
              <span>{feature.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Floating AI Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={isLoaded ? {
            opacity: 1,
            y: 0,
            scale: 1,
          } : {}}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-6xl"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            {/* Glow Shadow */}
            <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-indigo-600/20 blur-3xl rounded-3xl transform translate-y-8" />

            {/* Dashboard Container */}
            <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-950/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">

              {/* Dashboard Header */}
              <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex items-center gap-2 text-blue-400 text-sm font-medium">
                  <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  AI Active
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 md:p-8 space-y-6">

                {/* SEO & Growth Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { label: 'Organic Traffic', value: '487K', change: '+142%', color: 'from-blue-500 to-indigo-500' },
                    { label: 'Authority Score', value: '94/100', change: '+28pts', color: 'from-indigo-500 to-purple-500' },
                    { label: 'Active Backlinks', value: '12,847', change: '+1,240', color: 'from-purple-500 to-blue-500' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.6, delay: 1.0 + i * 0.1 }}
                      className="relative group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                        style={{ background: `linear-gradient(to bottom right, ${stat.color})` }}
                      />
                      <div className="relative bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 group-hover:border-blue-400/30 transition-all duration-300">
                        <div className="text-xs text-blue-300/70 mb-1">{stat.label}</div>
                        <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</div>
                        <div className="text-xs text-green-400 font-medium">{stat.change}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* SEO Performance Chart */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1.3 }}
                  className="relative bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-white font-semibold text-lg">SEO Growth Forecast</h3>
                      <p className="text-blue-300/60 text-sm">AI-powered ranking predictions</p>
                    </div>
                    <div className="px-3 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full text-blue-300 text-xs font-medium">
                      96% Accuracy
                    </div>
                  </div>

                  {/* Chart Visualization */}
                  <div className="flex items-end gap-2 h-32">
                    {[35, 42, 55, 48, 68, 72, 65, 85, 78, 92, 88, 100].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={isLoaded ? { height: `${height}%` } : {}}
                        transition={{ duration: 0.8, delay: 1.5 + i * 0.05, ease: "easeOut" }}
                        className="flex-1 bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t relative group cursor-pointer"
                      >
                        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200 rounded-t" />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* AI Growth Insights */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.6 }}
                    className="flex items-start gap-3 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 backdrop-blur-sm rounded-xl p-4 border border-blue-400/20"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm mb-1">Backlink Opportunity</div>
                      <div className="text-blue-200/70 text-sm">42 high-DA sites ready for outreach. Est. +18pts authority boost.</div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isLoaded ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 1.7 }}
                    className="flex items-start gap-3 bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm rounded-xl p-4 border border-purple-400/20"
                  >
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm mb-1">Content Performance</div>
                      <div className="text-blue-200/70 text-sm">Latest blog driving 12K visitors. Scale similar content now.</div>
                    </div>
                  </motion.div>
                </div>

              </div>
            </div>
          </motion.div>
        </motion.div>

      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0b102f] to-transparent pointer-events-none" />
    </div>
  );
};

export default PremiumHero;