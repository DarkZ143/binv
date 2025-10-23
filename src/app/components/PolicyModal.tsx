"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface PolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "privacy" | "terms";
}

export default function PolicyModal({ isOpen, onClose, type }: PolicyModalProps) {
  if (!isOpen) return null;

  const content =
    type === "privacy"
      ? {
          title: "Privacy Policy",
          sections: [
            {
              heading: "1. Information We Collect",
              text: "We may collect personal information such as your name, email address, contact number, and other details provided voluntarily through our website forms or interactions.",
            },
            {
              heading: "2. How We Use Your Information",
              text: "Your data is used solely for communication, service improvement, and providing updates related to Bhardwaj Innovations. We do not sell or share your personal data with third parties.",
            },
            {
              heading: "3. Data Security",
              text: "We implement advanced encryption and cloud security standards to protect your information. However, no transmission over the internet can be guaranteed to be 100% secure.",
            },
            {
              heading: "4. Cookies & Tracking",
              text: "Our website uses cookies to personalize your experience and analyze traffic. You can disable cookies in your browser settings anytime.",
            },
            {
              heading: "5. Your Rights",
              text: "You can request to update or delete your personal information by contacting us directly at support@bhardwajinnovations.com.",
            },
          ],
        }
      : {
          title: "Terms & Conditions",
          sections: [
            {
              heading: "1. Acceptance of Terms",
              text: "By accessing or using our website and services, you agree to comply with these Terms and Conditions.",
            },
            {
              heading: "2. Use of Services",
              text: "You agree not to misuse our website, copy our content, or attempt to access restricted areas or databases without authorization.",
            },
            {
              heading: "3. Intellectual Property",
              text: "All trademarks, logos, and content belong to Bhardwaj Innovations. Unauthorized use is strictly prohibited.",
            },
            {
              heading: "4. Limitation of Liability",
              text: "We are not responsible for any direct or indirect damages resulting from the use or inability to use our services.",
            },
            {
              heading: "5. Updates to Terms",
              text: "We may revise our policies periodically. Continued use of our site means you accept the updated terms.",
            },
          ],
        };

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 px-4"
      >
        <motion.div
          key="modal"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-cyan-400/30 rounded-2xl shadow-xl max-w-3xl w-full max-h-[80vh] overflow-y-auto p-6 relative text-white"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-black/40 border border-cyan-400/30 rounded-full p-2 hover:bg-cyan-400/20 transition"
          >
            <X size={20} className="text-cyan-400" />
          </button>

          {/* Title */}
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text text-center">
            {content.title}
          </h2>

          {/* Content */}
          <div className="space-y-5 text-gray-300 text-sm md:text-base leading-relaxed">
            {content.sections.map((section, index) => (
              <div key={index}>
                <h3 className="text-cyan-400 font-semibold mb-1">{section.heading}</h3>
                <p>{section.text}</p>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-gray-400 text-xs">
            Last updated: {new Date().toLocaleDateString()}  
            <br />
            © {new Date().getFullYear()} Bhardwaj Innovations. All Rights Reserved.
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
