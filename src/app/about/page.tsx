"use client";

import { motion } from "framer-motion";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <main className="flex min-h-screen flex-col bg-[#020617] pt-32">
      <section className="relative px-4 md:px-8 max-w-6xl mx-auto w-full mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight"
        >
          About <span className="text-[#00d2ff] glow-text">Code4</span>
        </motion.h1>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glow-border p-8 md:p-12 mb-16"
        >
          <p className="text-xl md:text-3xl text-gray-300 font-light leading-relaxed mb-8">
            We are a collective of developers, designers, and visionaries dedicated to pushing the boundaries of what's possible on the web.
          </p>
          <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
            Founded with the belief that digital experiences should be as performant as they are beautiful, Code4 Tech Solutions specializes in high-end, animated, and AI-driven web applications. We don't just build websites; we engineer digital ecosystems that drive real results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-[#050b14]/50 border border-[#00d2ff]/20 p-8 rounded-3xl relative overflow-hidden group"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#3a7bd5]/20 blur-[50px] rounded-full group-hover:bg-[#00d2ff]/30 transition-colors" />
             <h3 className="text-3xl font-bold text-white mb-4">Our Vision</h3>
             <p className="text-gray-400 leading-relaxed">To become the global standard for high-performance, visually stunning web experiences, empowering brands to stand out in an increasingly crowded digital landscape.</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-[#050b14]/50 border border-[#00d2ff]/20 p-8 rounded-3xl relative overflow-hidden group"
          >
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#00d2ff]/20 blur-[50px] rounded-full group-hover:bg-[#3a7bd5]/30 transition-colors" />
             <h3 className="text-3xl font-bold text-white mb-4">Our Tech</h3>
             <p className="text-gray-400 leading-relaxed">We leverage Next.js, Framer Motion, GSAP, and Three.js to craft websites that are not only beautiful but blazingly fast and SEO-optimized.</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
