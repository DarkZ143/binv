"use client";
import { motion, Variants } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

const techStack = [
  { name: "HTML", color: "text-red-400", use: "The foundation of all web pages — structures content for browsers." },
  { name: "CSS", color: "text-blue-400", use: "Used to design, style, and animate modern responsive layouts." },
  { name: "JavaScript", color: "text-yellow-400", use: "Brings interactivity and logic to websites and applications." },
  { name: "TypeScript", color: "text-cyan-400", use: "A powerful superset of JS that adds type safety and scalability." },
  { name: "XML", color: "text-green-400", use: "Structured data markup used in configuration and data storage." },
  { name: "YAML", color: "text-purple-400", use: "Readable data serialization language often used for configs." },
  { name: "JSON", color: "text-orange-400", use: "Lightweight format for data exchange between client and server." },
  { name: "Electron JS", color: "text-cyan-400", use: "Framework to build cross-platform desktop apps with web tech." },
  { name: "React JS", color: "text-blue-400", use: "UI library for building modern, component-based frontends." },
  { name: "Next JS", color: "text-purple-400", use: "React framework for SEO-friendly, fast, full-stack web apps." },
  { name: "MySQL", color: "text-blue-300", use: "Reliable relational database for structured data management." },
  { name: "Firebase", color: "text-yellow-300", use: "Google’s platform for real-time databases, hosting, and auth." },
  { name: "Android Studio", color: "text-green-400", use: "Official IDE for developing and debugging Android apps." },
  { name: "React Native", color: "text-cyan-400", use: "Framework to build native Android/iOS apps using React." },
  { name: "Java", color: "text-orange-400", use: "Versatile OOP language powering enterprise and Android apps." },
  { name: "GitHub", color: "text-white", use: "Platform for version control, collaboration, and code management." },
  { name: "Vercel", color: "text-cyan-300", use: "Cloud platform for deploying high-performance web applications." },
  { name: "Netlify", color: "text-green-300", use: "Modern hosting for web projects with CI/CD integration." },
  { name: "C++", color: "text-blue-300", use: "High-performance language for system and software development." },
  { name: "REST API", color: "text-purple-300", use: "Architecture style for data exchange between systems." },
];

// ✅ Fix: Use a regular object variant with staggered delay logic handled inside style/transition
const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function OurTechnologies() {
  return (
    <>
    <section className="min-h-screen bg-black text-white py-20 px-6 md:px-16">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl md:text-6xl font-extrabold text-center mb-12 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(56,189,248,0.6)] leading-[1.1] pb-1"
      >
        Our Technologies
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-gray-400 max-w-3xl mx-auto mb-16 text-lg"
      >
        We empower innovation using a powerful blend of modern frameworks, programming languages, and cloud technologies to build next-generation digital solutions.
      </motion.p>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {techStack.map((tech, i) => (
          <motion.div
            key={tech.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={cardVariants}
            transition={{ delay: i * 0.07 }}
            className="p-6 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-cyan-500/20 shadow-lg hover:shadow-cyan-400/30 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] cursor-pointer"
          >
            <h3 className={`text-2xl font-bold mb-3 ${tech.color}`}>{tech.name}</h3>
            <p className="text-gray-300 text-sm leading-relaxed">{tech.use}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center text-gray-500 text-sm">
        Powering the future — one technology at a time ⚡
      </div>
    </section>
   
    </>
  );
}
