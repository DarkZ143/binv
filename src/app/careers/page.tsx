"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Coffee, DollarSign, Home, Plane, Search, Send } from "lucide-react";
import Image from "next/image";

export default function CareerPage() {
  const [notice, setNotice] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [applying, setApplying] = useState(false);

  const handleViewPositions = () => {
    setNotice("Currently, there are no open positions.");
    setTimeout(() => setNotice(null), 4000);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setApplying(true);
    setNotice("Processing application...");
    setTimeout(() => {
      setApplying(false);
      setNotice("Application submitted successfully ✅");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-black text-white py-28 px-6 md:px-16">
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text drop-shadow-[0_0_15px_rgba(56,189,248,0.6)]">
          Join Our Team
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed">
          Be a part of <span className="text-cyan-400 font-semibold">Bhardwaj Innovations</span> — where creativity meets technology.
          Innovate with passionate minds shaping the future of AI and Cloud.
        </p>
      </motion.section>

      {/* SEARCH + NOTICE */}
      <div className="flex flex-col items-center gap-3 mb-10">
        {/* Search Bar */}
        <div className="flex items-center bg-black/70 border border-cyan-400/30 rounded-lg shadow-lg overflow-hidden w-full md:w-[28rem]">
          <Search size={18} className="text-cyan-400 mx-3" />
          <input
            type="text"
            placeholder="Search job titles or departments..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent focus:outline-none text-gray-300 w-full placeholder-gray-500 py-2"
          />
          <button
            onClick={() =>
              setNotice(
                search.trim()
                  ? `No results found for "${search}".`
                  : "Please enter a keyword to search."
              )
            }
            className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold px-4 py-2 hover:shadow-cyan-400/40 transition-all duration-300"
          >
            Search
          </button>
        </div>

        {/* Notice Message — Below Search */}
        <AnimatePresence>
          {notice && (
            <motion.p
              key={notice}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className={`text-sm font-semibold mt-1 ${
                notice.includes("no open") || notice.includes("No results")
                  ? "text-red-500"
                  : notice.includes("successfully")
                  ? "text-green-400"
                  : "text-cyan-400"
              }`}
            >
              {notice}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* View Positions Button */}
      <div className="flex justify-center mb-16">
        <button
          onClick={handleViewPositions}
          className="px-5 py-2 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold shadow-lg hover:shadow-cyan-400/40 transition-all duration-300"
        >
          View All Open Positions
        </button>
      </div>

      {/* WORK ENVIRONMENT */}
      <section className="grid md:grid-cols-3 gap-8 mb-20">
        {[
          {
            title: "Modern Workspace",
            img: "/workplace.png",
            desc: "A futuristic and collaborative workspace that sparks innovation and focus.",
          },
          {
            title: "Team Collaboration",
            img: "/team.png",
            desc: "Team-driven culture with brainstorming, shared success, and open communication.",
          },
          {
            title: "Continuous Learning",
            img: "/learning.png",
            desc: "Access to online courses, workshops, and career mentorship for every employee.",
          },
        ].map((env) => (
          <motion.div
            key={env.title}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="rounded-2xl overflow-hidden border border-cyan-400/30 bg-gradient-to-br from-gray-900/50 to-gray-800/50 shadow-lg"
          >
            <Image
              src={env.img}
              alt={env.title}
              width={500}
              height={350}
              className="w-full h-52 object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {env.title}
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">{env.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* PERKS AND BENEFITS */}
      <section className="mb-20 text-center">
        <h2 className="text-4xl font-bold mb-10 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text">
          Perks & Benefits
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 text-gray-300">
          {[
            {
              icon: <DollarSign className="text-cyan-400 w-6 h-6" />,
              title: "Competitive Salary",
              desc: "Get paid what you’re worth with performance-based increments.",
            },
            {
              icon: <Home className="text-cyan-400 w-6 h-6" />,
              title: "Hybrid Work Setup",
              desc: "Enjoy flexibility of working from office or home as per project needs.",
            },
            {
              icon: <Plane className="text-cyan-400 w-6 h-6" />,
              title: "Paid Time Off",
              desc: "Plenty of holidays, personal leaves, and annual vacations to recharge.",
            },
            {
              icon: <Coffee className="text-cyan-400 w-6 h-6" />,
              title: "Fun Fridays",
              desc: "Casual Fridays, gaming sessions, and team lunches for bonding.",
            },
            {
              icon: <Briefcase className="text-cyan-400 w-6 h-6" />,
              title: "Career Growth",
              desc: "Mentorship programs and leadership training for ambitious developers.",
            },
            {
              icon: <Send className="text-cyan-400 w-6 h-6" />,
              title: "Project Bonuses",
              desc: "Performance-based bonuses and recognition awards every quarter.",
            },
          ].map((perk) => (
            <motion.div
              key={perk.title}
              whileHover={{ scale: 1.05 }}
              className="bg-gradient-to-br from-gray-900/60 to-gray-800/60 border border-cyan-400/30 rounded-xl p-5 shadow-lg"
            >
              <div className="flex justify-center mb-3">{perk.icon}</div>
              <h3 className="text-lg font-semibold mb-2 text-cyan-400">{perk.title}</h3>
              <p className="text-sm text-gray-400">{perk.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* APPLY FORM */}
      <section className="max-w-2xl mx-auto bg-gradient-to-br from-gray-900/70 to-gray-800/70 border border-cyan-400/30 rounded-2xl p-8 shadow-lg text-center">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text">
          Submit Your Application
        </h2>
        <p className="text-gray-400 mb-6">Even if there are no openings right now, we’d love to know you!</p>

        <form onSubmit={handleApply} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400"
            required
          />
          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400"
            required
          />
          <textarea
            placeholder="Tell us about yourself..."
            className="w-full bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400 resize-none"
            rows={4}
            required
          ></textarea>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold px-4 py-2 rounded-lg shadow-lg hover:shadow-cyan-400/40 transition-all duration-300 flex justify-center items-center gap-2"
          >
            {applying ? (
              <>
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1 }}
                  className="border-2 border-black border-t-transparent rounded-full w-4 h-4"
                ></motion.span>
                Processing...
              </>
            ) : (
              <>
                <Send size={16} /> Submit Application
              </>
            )}
          </motion.button>

          <AnimatePresence>
            {notice && (
              <motion.p
                key={notice}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={`text-sm mt-2 ${
                  notice.includes("successfully") ? "text-green-400" : "text-cyan-400"
                }`}
              >
                {notice}
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </section>
    </main>
  );
}
