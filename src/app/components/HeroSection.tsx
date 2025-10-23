"use client";
import React from "react";
import { motion } from "framer-motion";

const HeroSection: React.FC = () => {
    return (
        <section className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden px-6 md:px-12 py-30">

            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-blue-500/10 blur-3xl animate-pulse" />

            {/* Content */}
            <div className="relative z-10 max-w-5xl text-center space-y-16">
                {/* Who Are We */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">
                        Who Are We?
                    </h2>
                    <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-lg">
                        <span className="text-cyan-400 font-semibold">Bhardwaj Innovations</span> is an Indian technology company
                        dedicated to crafting next-generation software, tools, and digital solutions
                        that push the boundaries of performance and design.
                        We combine innovation, efficiency, and creativity to empower users worldwide.
                    </p>
                </motion.div>

                {/* Divider */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: "50%", opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 w-1/2 mx-auto rounded-full"
                />

                {/* Why We */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-cyan-400 to-blue-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.6)]">
                        Why We?
                    </h2>
                    <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-lg">
                        We focus on delivering <span className="text-cyan-400 font-semibold">speed, stability, and innovation</span> in every product.
                        From idea to execution, our approach revolves around precision engineering,
                        futuristic UI design, and complete user satisfaction — with zero compromises.
                    </p>
                </motion.div>

                {/* Divider */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: "50%", opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="h-[2px] bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 w-1/2 mx-auto rounded-full"
                />

                {/* Our Dreams */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-purple-400 to-cyan-400 drop-shadow-[0_0_10px_rgba(255,0,0,0.6)]">
                        Our Dreams
                    </h2>
                    <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed text-lg">
                        To <span className="text-red-400 font-semibold">Make a Successful Indian Product-Based Company</span>
                        recognized globally for innovation, excellence, and integrity.
                        Our mission is to build revolutionary tools that define the digital future —
                        proudly engineered in India 🇮🇳.
                    </p>
                </motion.div>

                {/* Divider */}
                <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    whileInView={{ width: "50%", opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="h-[2px] bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 w-1/2 mx-auto rounded-full"
                />

                {/* Research Section */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-green-400 to-blue-400 drop-shadow-[0_0_10px_rgba(0,255,255,0.6)] leading-tight pb-2">
                        Some Researches (Ongoing)
                    </h2>
                    <ul className="text-gray-300 max-w-3xl mx-auto text-lg space-y-3 text-left list-disc list-inside">
                        <li>
                            <span className="text-cyan-400">AI-Powered Document Systems</span> – enhancing smart document recognition & security.
                        </li>
                        <li>
                            <span className="text-cyan-400">Cloud-Native OS (Kloud OS)</span> – a virtualized operating system for the web.
                        </li>
                        <li>
                            <span className="text-cyan-400">Disaster Management Intelligence</span> – real-time response prediction and analytics.
                        </li>
                        <li>
                            <span className="text-cyan-400">Performance-Driven Compilers</span> – improving software build efficiency through Rust.
                        </li>
                    </ul>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
