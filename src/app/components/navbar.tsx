"use client";

import React, { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import logo from "../../../public/binv.png";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // separate refs for desktop and mobile dropdown containers
  const dropdownRefDesktop = useRef<HTMLDivElement | null>(null);
  const dropdownRefMobile = useRef<HTMLDivElement | null>(null);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const toggleDropdown = () => setDropdownOpen((prev) => !prev);

  // Close dropdown if clicked outside (works for both desktop and mobile dropdown refs)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        dropdownRefDesktop.current &&
        !dropdownRefDesktop.current.contains(target) &&
        dropdownRefMobile.current &&
        !dropdownRefMobile.current.contains(target)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Listen for a custom event to open products dropdown (dispatched by Footer)
  useEffect(() => {
    const openHandler = () => {
      // open and ensure mobile menu is visible (optional)
      setDropdownOpen(true);
      // scroll navbar into view if needed
      const navEl = document.querySelector("nav");
      if (navEl) navEl.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener("openProducts", openHandler);
    return () => window.removeEventListener("openProducts", openHandler);
  }, []);

  // framer motion variants for dropdown
  const dropdownVariants = {
    hidden: { opacity: 0, y: -6, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.18 } },
    exit: { opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.12 } },
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black backdrop-blur-md shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Left: Logo */}
        <div className="flex items-center space-x-3">
          <Image src={logo} alt="Bhardwaj Innovations Logo" width={40} height={40} />
        

        {/* Center: Company Name */}
        <h1 className="text-transparent text-2xl md:text-3xl font-extrabold bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-500 to-white tracking-wide drop-shadow-[0_0_10px_rgba(0,255,255,0.6)] text-center">
          Bhardwaj Innovations
        </h1></div>

        {/* Right: Nav Links (Desktop) */}
        <div className="hidden md:flex space-x-8 text-white font-semibold items-center">
          <Link href="/" className="relative group hover:text-cyan-400 transition-colors duration-300">
            Home
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          {/* Dropdown for Products */}
          <div className="relative" ref={dropdownRefDesktop}>
            <button
              onClick={toggleDropdown}
              aria-expanded={dropdownOpen}
              className="flex items-center space-x-1 hover:text-cyan-400 transition-colors duration-300"
            >
              <span>Products</span>
              <ChevronDown size={18} className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={dropdownVariants}
                  className="absolute top-full left-0 mt-3 bg-black/95 border border-cyan-400 rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.5)] p-3 space-y-2 w-56 z-50"
                >
                  <a href="https://docsmagic.netlify.app" target="_blank" rel="noreferrer" className="block hover:text-cyan-400 transition">
                    DocsMagic
                  </a>
                  <a href="#" className="block hover:text-cyan-400 transition">
                    Kloud OS
                  </a>
                  <a href="#" className="block hover:text-cyan-400 transition">
                    Disaster Management App
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/our-technologies" className="relative group hover:text-cyan-400 transition-colors duration-300">
            Our Technologies
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link href="/researches" className="relative group hover:text-cyan-400 transition-colors duration-300">
            Researches
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link href="/about-us" className="relative group hover:text-cyan-400 transition-colors duration-300">
            About Us
            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
          </Link>

          <Link href="/contact-us" className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold shadow-lg hover:shadow-cyan-400/40 transition-all duration-300">
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button onClick={toggleMenu} className="md:hidden text-white">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="md:hidden bg-black/90 text-white flex flex-col items-center space-y-4 py-5 border-t border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.4)]"
          >
            <Link href="/" className="hover:text-cyan-400 transition-colors duration-300">Home</Link>

            {/* Mobile Products Dropdown */}
            <div className="relative w-full flex flex-col items-center" ref={dropdownRefMobile}>
              <button onClick={toggleDropdown} className="flex items-center space-x-1 hover:text-cyan-400">
                <span>Products</span>
                <ChevronDown size={18} className={`transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={dropdownVariants}
                    className="flex flex-col items-center space-y-2 mt-2"
                  >
                    <a href="https://docsmagic.netlify.app" className="hover:text-cyan-400">DocsMagic</a>
                    <a href="#" className="hover:text-cyan-400">Kloud OS</a>
                    <a href="#" className="hover:text-cyan-400">Disaster Management App</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/our-technologies" className="hover:text-cyan-400 transition-colors duration-300">Our Technologies</Link>
            <Link href="/researches" className="hover:text-cyan-400 transition-colors duration-300">Researches</Link>
            <Link href="/about-us" className="hover:text-cyan-400 transition-colors duration-300">About Us</Link>
            <Link href="/contact-us" className="px-5 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold shadow-lg hover:shadow-cyan-400/40 transition-all duration-300">
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
