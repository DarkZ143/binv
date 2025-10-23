"use client";

import React, { useState } from "react";
import { Send, Loader2, ChevronDown } from "lucide-react";
import Image from "next/image";
import logo from "../../../public/binv.png";
import PolicyModal from "./PolicyModal";

type ModalType = "privacy" | "terms" | null;

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  // Footer state
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [productsOpen, setProductsOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);

  // Modal handlers
  const openModal = (type: "privacy" | "terms") => setModalType(type);
  const closeModal = () => setModalType(null);

  // Email subscription
  const handleSubscribe = (e?: React.FormEvent) => {
    e?.preventDefault();
    setMessage("");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setMessage("⚠️ Please enter a valid email address.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setMessage("✅ Thanks for subscribing to Bhardwaj Innovations!");
      setEmail("");
    }, 1400);
  };

  // Products
  const productLinks = [
    { name: "DocsMagic", href: "https://docsmagic.netlify.app" },
    { name: "Kloud OS", href: "#" },
    { name: "Disaster Management App", href: "#" },
  ];

  const handleProductClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.setTimeout(() => {
      window.dispatchEvent(new CustomEvent("openProducts"));
    }, 500);
  };

  return (
    <>
      <footer className="w-full bg-black/90 text-white py-20 px-6 shadow-[0_-0_30px_rgba(0,255,255,0.5)] border-t border-cyan-400">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">
          {/* LEFT */}
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center space-x-3">
              <Image src={logo} alt="Bhardwaj Innovations Logo" width={40} height={40} />
              <h2 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 text-2xl font-extrabold tracking-wide">
                Bhardwaj Innovations
              </h2>
            </div>
            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
              <span className="text-cyan-400 font-semibold">“</span>
              Innovating the Future with Cutting-Edge Tech Solutions
              <span className="text-cyan-400 font-semibold">”</span>
            </p>
          </div>

          {/* CENTER */}
          <div className="flex flex-col md:flex-row justify-center md:space-x-16 space-y-6 md:space-y-0">
            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-cyan-400 mb-3">Quick Links</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <a href="/" className="hover:text-cyan-400 transition duration-300 relative group">
                    Home
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>

                <li>
                  <a
                    href="#"
                    onClick={handleProductClick}
                    className="hover:text-cyan-400 transition duration-300 relative group flex items-center"
                  >
                    <span>Products</span>
                    <ChevronDown size={14} className="ml-2 opacity-80" />
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </a>

                  <div className={`mt-2 ml-3 space-y-1 ${productsOpen ? "block" : "hidden"}`}>
                    {productLinks.map((p) => (
                      <div key={p.name}>
                        <a
                          href={p.href}
                          target={p.href.startsWith("http") ? "_blank" : "_self"}
                          rel={p.href.startsWith("http") ? "noreferrer" : undefined}
                          className="text-gray-400 hover:text-cyan-400 text-sm block"
                        >
                          ↳ {p.name}
                        </a>
                      </div>
                    ))}
                  </div>
                </li>

                <li>
                  <a href="/our-technologies" className="hover:text-cyan-400 transition duration-300 relative group">
                    Our Technologies
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
                <li>
                  <a href="/researches" className="hover:text-cyan-400 transition duration-300 relative group">
                    Researches
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>

                <li>
                  <a href="/about-us" className="hover:text-cyan-400 transition duration-300 relative group">
                    About Us
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>

                <li>
                  <a href="/contact-us" className="hover:text-cyan-400 transition duration-300 relative group">
                    Contact Us
                    <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Other Links */}
            <div>
              <h3 className="text-lg font-bold text-cyan-400 mb-3">Other Links</h3>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <button
                    onClick={() => openModal("privacy")}
                    className="hover:text-cyan-400 transition duration-300 relative group"
                  >
                    Privacy Policy
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => openModal("terms")}
                    className="hover:text-cyan-400 transition duration-300 relative group"
                  >
                    Terms and Conditions
                  </button>
                </li>

                <li>
                  <a href="/careers" className="hover:text-cyan-400 transition duration-300 relative group">
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLScdM5gmPBpBa4HS9kVcZSfOuDINHRSdJtmUf7ESMRkCXehzQQ/viewform?usp=header"
                    className="hover:text-cyan-400 transition duration-300 relative group"
                  >
                    Have an Idea ?
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-start md:items-end space-y-4">
            <h3 className="text-lg font-bold text-cyan-400">Subscribe to Updates</h3>
            <form onSubmit={handleSubscribe} className="flex items-center space-x-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-black/70 border border-cyan-400 text-white px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 w-52 placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-cyan-400 to-blue-500 px-3 py-2 rounded-lg shadow-[0_0_15px_rgba(0,255,255,0.5)] hover:shadow-[0_0_25px_rgba(0,255,255,0.8)] transition-all duration-300 flex items-center justify-center"
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
              </button>
            </form>
            {message && (
              <p className={`text-sm ${message.includes("⚠️") ? "text-red-400" : "text-green-400"} transition-all duration-300`}>
                {message}
              </p>
            )}
            <p className="text-gray-400 text-sm">Get early access to our latest software and innovations.</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-cyan-400/50 pt-6 text-center text-gray-400 text-sm">
          <p>
            © {year} <span className="text-cyan-400 font-semibold">Bhardwaj Innovations</span>. All Rights Reserved.
          </p>
          <div className="flex justify-center items-center mt-2 space-x-2">
            <span className="text-gray-400">Made with 💙 in</span>
            <span className="text-white font-semibold">INDIA</span>
            <img src="https://flagcdn.com/w20/in.png" alt="India Flag" className="w-5 h-4 rounded-sm shadow-[0_0_5px_rgba(0,255,255,0.5)]" />
          </div>
        </div>
      </footer>

      {/* Modals */}
      {modalType && <PolicyModal isOpen={!!modalType} onClose={closeModal} type={modalType} />}
    </>
  );
};

export default Footer;
