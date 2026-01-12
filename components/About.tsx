"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#0b102f] via-[#070b1f] to-[#050510] py-32">
      
      {/* Noise Texture */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E")`,
        }}
      />

      {/* Radial Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(59,130,246,0.08), transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT – Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/5 border border-blue-400/20 text-blue-300 text-xs tracking-widest uppercase backdrop-blur-xl">
            About The Platform
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              We’re not an agency.
            </span>
            <br />
            <span className="text-white">
              We’re the growth infrastructure behind modern brands.
            </span>
          </h2>

          {/* Description */}
          <p className="text-blue-100/80 text-lg leading-relaxed max-w-xl mb-6">
            We built a single AI-powered system that unifies SEO, backlink
            authority, and software engineering into one scalable growth engine.
            Instead of juggling tools, agencies, and freelancers, companies use
            our platform to grow faster, rank higher, and ship better digital
            products — from one intelligent command center.
          </p>

          <p className="text-blue-200/60 text-sm max-w-lg">
            Our platform is trusted by growth teams, founders, and product
            leaders who demand measurable results — not disconnected services.
          </p>
        </motion.div>

        {/* RIGHT – Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {[
            {
              title: "AI SEO Engine",
              desc: "Real-time keyword, content & ranking optimization",
            },
            {
              title: "Authority Network",
              desc: "High-DA backlink placements powered by data",
            },
            {
              title: "Software Delivery",
              desc: "Custom SaaS platforms, dashboards & web apps",
            },
            {
              title: "Live Analytics",
              desc: "Traffic, authority & revenue in one place",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative group"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 blur-xl opacity-0 group-hover:opacity-100 transition duration-300" />

              <div className="relative bg-white/5 backdrop-blur-xl rounded-xl p-6 border border-white/10 group-hover:border-blue-400/30 transition-all duration-300">
                <div className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </div>
                <p className="text-blue-200/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Glow Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />
    </section>
  );
}
