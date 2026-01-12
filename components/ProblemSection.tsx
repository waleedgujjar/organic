'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ProblemSection = () => {
    const problems = [
        {
            id: 1,
            title: 'SEO Takes Months',
            pain: 'Rankings take too long and competitors keep passing you.',
            position: 'top-[15%] left-[10%]',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
        },
        {
            id: 2,
            title: 'Agencies Are Slow',
            pain: 'You wait weeks just to get simple changes done.',
            position: 'top-[25%] right-[12%]',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        {
            id: 3,
            title: 'Developers Are Expensive',
            pain: 'Every feature costs time, money, and coordination.',
            position: 'bottom-[20%] left-[15%]',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        {
            id: 4,
            title: 'Backlinks Are Risky',
            pain: 'Low-quality links damage your site instead of helping it.',
            position: 'bottom-[15%] right-[10%]',
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
            ),
        },
        {
            id: 5,
            title: 'Disconnected Workflows',
            pain: 'Your SEO, links, and development never talk to each other.',
            position: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
            ),
        },
    ];

    return (
        <section className="relative w-full bg-[#050510] py-32 px-4 overflow-hidden border-t border-white/5">
            {/* Background Gradient - Transitioning from near-black to dark navy */}
            <div className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-[#050510] via-[#0a0f2c] to-[#0b102f] opacity-100" />

            {/* Subtle Grid - Matching Hero */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

            {/* AI Glow - Matching Hero Palette */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none opacity-25"
                style={{
                    background: 'radial-gradient(circle, rgba(59, 130, 246, 0.2) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 80%)',
                    filter: 'blur(80px)',
                }}
            />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-indigo-600 mb-8 tracking-tight leading-tight"
                    >
                        Why Most Businesses Struggle <br className="hidden md:block" /> to Grow Online
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-lg md:text-xl text-blue-100/40 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Current workflows are fragmented, expensive, and painfully slow. <br className="hidden md:block" />
                        You're not growing because your foundation is broken.
                    </motion.p>
                </div>

                {/* Central Visualization: The "Dashboard of Inefficiency" */}
                <div className="relative max-w-5xl mx-auto px-4 perspective-1000">
                    <motion.div
                        initial={{ opacity: 0, y: 50, rotateX: 10 }}
                        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        className="relative p-1 rounded-3xl bg-gradient-to-b from-blue-500/20 via-transparent to-transparent shadow-[0_0_80px_rgba(59,130,246,0.1)]"
                    >
                        <div className="relative bg-[#050510]/90 backdrop-blur-3xl rounded-[22px] border border-white/5 overflow-hidden">
                            {/* Fake "Broken" Dashboard Content */}
                            <div className="p-8 md:p-12 space-y-8 grayscale opacity-[0.05] select-none pointer-events-none">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="h-24 rounded-2xl border border-white/5 bg-white/[0.02]" />
                                    ))}
                                </div>
                                <div className="h-64 rounded-2xl border border-white/5 bg-white/[0.01]" />
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="h-32 rounded-2xl border border-white/5 bg-white/[0.02]" />
                                    <div className="h-32 rounded-2xl border border-white/5 bg-white/[0.02]" />
                                </div>
                            </div>

                            {/* Overlay: The Pain Point Annotations */}
                            <div className="absolute inset-0 z-20">
                                {problems.map((problem) => (
                                    <motion.div
                                        key={problem.id}
                                        className={`absolute ${problem.position} group cursor-default`}
                                        initial={{ scale: 0, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.6 + problem.id * 0.1, duration: 0.5 }}
                                    >
                                        {/* Pulsing Marker - Blue/Indigo System */}
                                        <div className="relative">
                                            <div className="absolute inset-0 rounded-full bg-blue-500/40 animate-ping" />
                                            <button className="relative flex items-center justify-center w-10 h-10 rounded-full bg-[#050510] border border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.4)] text-blue-400 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]">
                                                {problem.icon}
                                            </button>

                                            {/* Tooltip / Annotation */}
                                            <div className="absolute top-1/2 left-full ml-6 -translate-y-1/2 w-64 p-6 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/10 opacity-0 group-hover:opacity-100 invisible group-hover:visible translate-x-4 group-hover:translate-x-0 transition-all duration-300 pointer-events-none z-50 shadow-2xl">
                                                <div className="relative">
                                                    <div className="text-[10px] text-blue-400 font-black uppercase mb-2 tracking-[0.2em]">SaaS Inefficiency #0{problem.id}</div>
                                                    <h3 className="text-white text-lg font-black mb-2 leading-tight">{problem.title}</h3>
                                                    <p className="text-sm text-blue-100/40 leading-relaxed font-light">{problem.pain}</p>

                                                    {/* Decorative corner */}
                                                    <div className="absolute -top-2 -left-2 w-2 h-2 border-t border-l border-white/10" />
                                                </div>

                                                {/* Connector Line */}
                                                <div className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-6 h-px bg-gradient-to-r from-blue-500/50 to-transparent" />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Central Connection Lines (Simulating Tools Don't Talk) */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03]">
                                <line x1="20%" y1="20%" x2="50%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="80%" y1="25%" x2="50%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="25%" y1="75%" x2="50%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                                <line x1="75%" y1="80%" x2="50%" y2="50%" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                            </svg>
                        </div>

                        {/* Warning Message */}
                        <motion.div
                            animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.02, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute -bottom-6 left-1/2 -translate-x-1/2 px-8 py-2.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-black tracking-[0.3em] uppercase backdrop-blur-md shadow-[0_0_20px_rgba(59,130,246,0.1)]"
                        >
                            Analyzing System Growth Impediments
                        </motion.div>
                    </motion.div>
                </div>

                {/* Closing emotional prompt */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="mt-32 text-center"
                >
                    <div className="w-px h-16 bg-gradient-to-b from-blue-500/30 to-transparent mx-auto mb-8" />
                    <p className="text-xs font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600 tracking-[0.4em] uppercase">
                        Solving the growth puzzle, one connection at a time.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default ProblemSection;
