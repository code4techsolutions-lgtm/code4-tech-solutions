"use client";

import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import { ExternalLink } from "lucide-react";

const projects = [
  { name: "FinTech Dashboard", category: "Web App", color: "from-blue-500 to-cyan-400" },
  { name: "Neon Ecommerce", category: "Storefront", color: "from-purple-500 to-pink-500" },
  { name: "AI Analytics Platform", category: "Enterprise", color: "from-emerald-400 to-teal-500" },
  { name: "Luxury Real Estate", category: "Corporate Website", color: "from-amber-400 to-orange-500" },
  { name: "Crypto Exchange UI", category: "Web3", color: "from-indigo-500 to-blue-500" },
  { name: "Fitness App CMS", category: "Management", color: "from-rose-400 to-red-500" }
];

export default function PortfolioPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#020617] pt-32">
      <section className="relative px-4 md:px-8 max-w-6xl mx-auto w-full mb-24">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight"
          >
            Our <span className="text-[#00d2ff] glow-text">Work</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            A selection of world-class digital experiences engineered by Code4.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="glow-border group cursor-pointer overflow-hidden rounded-2xl flex flex-col h-80"
            >
              {/* Project Preview Area */}
              <div className="flex-1 relative overflow-hidden bg-[#050b14] border-b border-white/10 p-6 flex items-center justify-center">
                <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${project.color} blur-3xl group-hover:opacity-40 transition-opacity duration-500`} />
                <div className="w-full h-full border border-white/10 rounded-lg bg-[#020617]/50 backdrop-blur-sm relative overflow-hidden group-hover:border-[#00d2ff]/30 transition-colors">
                  {/* Fake UI elements */}
                  <div className="h-4 w-full border-b border-white/5 flex items-center px-2 gap-1 bg-white/5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500/50"></div>
                  </div>
                  <div className="p-4 grid grid-cols-2 gap-2 h-full opacity-50 group-hover:opacity-100 transition-opacity">
                     <div className="bg-white/5 rounded w-full h-8"></div>
                     <div className="bg-white/5 rounded w-full h-8"></div>
                     <div className="col-span-2 bg-white/5 rounded w-full h-16"></div>
                  </div>
                </div>
              </div>
              
              {/* Project Info */}
              <div className="p-6 bg-[#020617]/80 backdrop-blur flex justify-between items-center">
                <div>
                  <h3 className="text-white font-bold text-lg group-hover:text-[#00d2ff] transition-colors">{project.name}</h3>
                  <p className="text-[#3a7bd5] text-sm font-medium uppercase tracking-wider">{project.category}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#00d2ff]/20 transition-colors">
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-[#00d2ff]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
