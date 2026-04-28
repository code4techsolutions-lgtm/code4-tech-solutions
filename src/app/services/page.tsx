"use client";

import { motion } from "framer-motion";
import ServicesGallery from "@/components/ServicesGallery";
import Footer from "@/components/Footer";

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#020617] pt-32">
      <section className="relative px-4 md:px-8 max-w-6xl mx-auto w-full mb-10 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight"
        >
          What We <span className="text-[#00d2ff] glow-text">Do</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400 max-w-2xl mx-auto"
        >
          Comprehensive digital solutions engineered for growth, performance, and unmatched visual excellence.
        </motion.p>
      </section>

      {/* Reusing our highly detailed services gallery */}
      <div className="-mt-20">
        <ServicesGallery />
      </div>

      <Footer />
    </main>
  );
}
