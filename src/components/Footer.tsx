"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#020617] text-white overflow-hidden pb-10 border-t border-[#00d2ff]/20 mt-20">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[50vw] h-1 bg-gradient-to-r from-transparent via-[#00d2ff]/50 to-transparent shadow-[0_0_20px_rgba(0,210,255,0.8)]" />
      
      <div className="container mx-auto px-6 pt-32 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
          <div className="mb-10 md:mb-0">
            <h2 className="text-6xl md:text-8xl font-black tracking-tight mb-6">
              Let's <span className="text-[#00d2ff] glow-text">Build.</span>
            </h2>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-4 text-2xl md:text-4xl text-[#3a7bd5] hover:text-[#00d2ff] transition-colors group"
            >
              Start a project 
              <span className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center group-hover:bg-[#00d2ff]/20 group-hover:shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all">
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </div>
          
          <div className="flex flex-col gap-4 text-lg md:text-xl text-gray-400">
            <a href="mailto:hello@code4.tech" className="hover:text-[#00d2ff] hover:glow-text transition-all">hello@code4.tech</a>
            <a href="tel:+123456789" className="hover:text-[#00d2ff] hover:glow-text transition-all">+1 (234) 567-890</a>
            <p className="mt-4">San Francisco, CA<br/>Global Remote</p>
          </div>
        </div>
        
        <div className="border-t border-[#00d2ff]/20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500">© 2026 Code4 Tech Solutions. All rights reserved.</p>
          
          <div className="flex gap-8">
            {["Twitter", "LinkedIn", "Instagram", "GitHub"].map((social) => (
              <a key={social} href="#" className="text-gray-500 hover:text-[#00d2ff] hover:glow-text transition-all uppercase text-sm tracking-widest">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      {/* Huge subtle text at bottom */}
      <div className="absolute bottom-[-5vw] left-0 right-0 text-center pointer-events-none opacity-[0.02]">
        <span className="text-[25vw] font-black tracking-tighter uppercase whitespace-nowrap">
          CODE4
        </span>
      </div>
    </footer>
  );
}
