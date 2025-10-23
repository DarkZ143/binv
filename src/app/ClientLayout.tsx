"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Loader from "./components/Loader";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { motion } from "framer-motion";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1500); // loader duration
    return () => clearTimeout(timer);
  }, [pathname]); // triggers loader on route change

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {loading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Loader />
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        >
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </motion.div>
      )}

    </div>
  );
}
