"use client";

import { motion, Variants } from "framer-motion";


// Research data
const researches = [
  {
    title: "Kloud OS (Expected Release: 2026)",
    color: "from-cyan-400 via-blue-400 to-purple-500",
    description: `
Kloud OS is our most ambitious project — a fully web-based operating system designed to redefine how users interact with cloud technology. 
It provides a seamless online environment where users can create, store, and manage files, run applications, and collaborate securely in real-time. 
Our team is currently developing a virtualization layer that enables software execution entirely within the browser, reducing local hardware dependency while maintaining performance stability. 
The research primarily focuses on integrating efficient cloud synchronization protocols, cross-platform compatibility, and an advanced UI layer that mirrors a native desktop experience.
    `,
  },
  {
    title: "DocsMagic",
    color: "from-green-400 via-cyan-400 to-blue-500",
    description: `
DocsMagic represents our breakthrough in lightweight, high-performance document conversion and editing. 
Built using Electron and optimized with advanced caching and parallel processing techniques, DocsMagic completes PDF and image transformations within fractions of a second — fully offline. 
The ongoing research focuses on AI-driven layout analysis, allowing the software to automatically detect and preserve document formatting across formats. 
We are also exploring a version control mechanism for offline editors, merging the convenience of Git-style changes with everyday document use.
    `,
  },
  {
    title: "AI Implementation in Photo Editor Software",
    color: "from-pink-400 via-purple-400 to-blue-400",
    description: `
This research explores the intersection of artificial intelligence and image processing, aiming to build a self-learning photo editor that understands user intent. 
Our model trains on user preferences — from lighting corrections to artistic filters — using reinforcement learning to deliver highly personalized output. 
By leveraging neural style transfer, edge detection, and adaptive tone mapping, the editor intelligently refines photos with minimal manual input. 
The next phase of research includes developing an AI-powered retouching system capable of restoring damaged images and auto-balancing colors using contextual scene awareness.
    `,
  },
  {
    title: "AI-Handled Task Manager for PC",
    color: "from-yellow-400 via-orange-400 to-red-500",
    description: `
The AI-Handled Task Manager is a next-generation system monitoring tool that predicts, optimizes, and automates PC performance in real time. 
Instead of passively showing usage statistics, our AI model interprets system behavior to preemptively close background processes that drain resources. 
The research includes dynamic process prioritization, temperature-aware throttling, and predictive task scheduling based on machine learning algorithms. 
Ultimately, the goal is to build a self-adaptive performance manager that ensures stability, responsiveness, and longevity for modern computing devices.
    `,
  },
];

// ✅ Properly typed Framer Motion variants
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
  }),
};

// ✅ Main Component
export default function Researches() {
  return (
    <>
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-16">
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-12 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]"
      >
        Our Researches
      </motion.h2>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-gray-400 max-w-3xl mx-auto mb-16 text-lg"
      >
        We at <span className="text-cyan-400 font-semibold">Bhardwaj Innovations</span> continuously explore the
        boundaries of technology — developing advanced AI systems, cloud computing architectures, and high-performance
        software designed to empower India’s next wave of innovation.
      </motion.p>

      {/* Research Cards */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-10">
        {researches.map((item, i) => (
          <motion.div
            key={item.title}
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            className="p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-cyan-400/30 shadow-lg hover:shadow-cyan-400/40 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02]"
          >
            <h3
              className={`text-3xl font-bold mb-4 bg-gradient-to-r ${item.color} text-transparent bg-clip-text drop-shadow-[0_0_8px_rgba(0,255,255,0.6)]`}
            >
              {item.title}
            </h3>
            <p className="text-gray-300 text-justify leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Footer text */}
      <div className="mt-16 text-center text-gray-500 text-sm">
        Innovating through research — where imagination meets execution 🚀
      </div>
    </section>
   
    </>
  );
}
