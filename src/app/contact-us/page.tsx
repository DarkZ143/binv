"use client";

import React, { useState } from "react";
import { Loader2, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

export default function ContactPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);
    const [notice, setNotice] = useState<{ type: "error" | "success"; text: string } | null>(null);

    // Simple validation
    const isEmailValid = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim());
    const isNotEmpty = (s: string) => s.trim().length > 0;

    const handleSubmit = (ev?: React.FormEvent) => {
        ev?.preventDefault();
        setNotice(null);

        // validate
        if (!isNotEmpty(name)) {
            setNotice({ type: "error", text: "Please enter your name." });
            return;
        }
        if (!isEmailValid(email)) {
            setNotice({ type: "error", text: "Please enter a valid email address." });
            return;
        }
        if (!isNotEmpty(subject)) {
            setNotice({ type: "error", text: "Please enter a subject." });
            return;
        }
        if (!isNotEmpty(message) || message.trim().length < 10) {
            setNotice({ type: "error", text: "Please enter a message (at least 10 characters)." });
            return;
        }

        // fake processing
        setLoading(true);
        setNotice({ type: "success", text: "Processing..." });

        setTimeout(() => {
            setLoading(false);
            setNotice({ type: "success", text: "Message sent successfully ✅" });

            // clear form (optional)
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
        }, 1400);
    };

    return (
        <>
        <main className="min-h-screen bg-black text-white py-24 px-6 md:px-16">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
                {/* LEFT: Form */}
                <section className="bg-gradient-to-br from-gray-900/60 to-gray-800/50 border border-cyan-400/30 rounded-2xl p-8 shadow-lg">
                    <h1 className="text-4xl font-extrabold mb-3 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 text-transparent bg-clip-text">
                        Contact Us
                    </h1>
                    <p className="text-gray-400 mb-6">
                        We'd love to hear from you — questions, partnerships, or ideas. Fill the form and we'll get back to you soon.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-300 block mb-1">Your Name</label>
                            <input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400"
                                placeholder="Rahul Bhardwaj"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-300 block mb-1">Email</label>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400"
                                placeholder="you@example.com"
                                type="email"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-300 block mb-1">Subject</label>
                            <input
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                className="w-full bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400"
                                placeholder="What is this regarding?"
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-300 block mb-1">Message</label>
                            <textarea
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full min-h-[140px] bg-black/70 border border-cyan-400/30 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 placeholder-gray-400 resize-none"
                                placeholder="Write your message here..."
                            />
                        </div>

                        <div className="flex items-center justify-between gap-4">
                            <motion.button
                                type="submit"
                                whileTap={{ scale: 0.98 }}
                                className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-semibold px-4 py-2 rounded-lg shadow-lg hover:shadow-cyan-400/40 transition"
                                aria-disabled={loading}
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : null}
                                <span>{loading ? "Processing..." : "Send Message"}</span>
                            </motion.button>

                           
                        </div>

                        {notice && (
                            <div
                                role="status"
                                className={`mt-2 text-sm ${notice.type === "error" ? "text-red-400" : "text-green-400"
                                    }`}
                            >
                                {notice.text}
                            </div>
                        )}
                    </form>
                </section>

                {/* RIGHT: Contact Info + Map */}
                <aside className="flex flex-col space-y-6">
                    <div className="bg-gradient-to-br from-gray-900/60 to-gray-800/50 border border-cyan-400/30 rounded-2xl p-6 shadow-lg">
                        <h2 className="text-2xl font-bold text-cyan-400 mb-3">Get in touch</h2>
                        <p className="text-gray-300 mb-4">
                            Prefer direct contact? Use the details below or drop a message using the form.
                        </p>

                        <div className="space-y-3 text-gray-300">
                            <div className="flex items-start gap-3">
                                <MapPin className="mt-1 text-cyan-400" />
                                <div>
                                    <div className="text-sm font-medium text-white">Office</div>
                                    <div className="text-sm">Aliganj, Lucknow, Uttar Pradesh, India</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Phone className="mt-1 text-cyan-400" />
                                <div>
                                    <div className="text-sm font-medium text-white">Phone</div>
                                    <a href="tel:+911123875690" className="text-gray-300 text-sm hover:text-cyan-400 transition">
                                        +91 1123875690
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Mail className="mt-1 text-cyan-400" />
                                <div>
                                    <div className="text-sm font-medium text-white">Email</div>
                                    <a href="mailto:hello@bhardwajinnovations.com" className="text-gray-300 text-sm hover:text-cyan-400 transition">
                                        hello@bhardwajinnovations.com
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div className="rounded-2xl overflow-hidden border border-cyan-400/30 shadow-lg">
                        {/* Using a simple Google Maps embed focused on Aliganj, Lucknow */}
                        <iframe
                            title="Bhardwaj Innovations - Aliganj Lucknow"
                            src="https://www.google.com/maps?q=Aliganj+Lucknow&output=embed"
                            className="w-full h-64 md:h-80 block"
                            loading="lazy"
                        />
                        <div className="p-3 bg-black/70 text-gray-300 text-sm">
                            <span className="text-cyan-400 font-medium">Location:</span> Aliganj, Lucknow — open by appointment.
                        </div>
                    </div>
                </aside>
            </div>
        </main>
     
        </>
    );
}
