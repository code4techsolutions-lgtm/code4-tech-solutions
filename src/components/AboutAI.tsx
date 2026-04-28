"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function AboutAI() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section ref={containerRef} className="relative min-h-screen bg-black flex items-center justify-center overflow-hidden py-32 px-6">
      
      {/* Background Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] md:w-[20vw] md:h-[20vw] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        style={{ scale, opacity, y }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-8 leading-[1.1]">
          We build <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">anything</span> with AI.
        </h2>
        
        <p className="text-xl md:text-3xl text-neutral-400 font-light leading-relaxed max-w-4xl mx-auto mb-16">
          From cutting-edge web development and bespoke enterprise software, to comprehensive HRMS and gym management systems. 
          Our elite team of developers and designers leverage the latest AI models to deliver pixel-perfect, world-class products.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 border-t border-white/10 pt-16">
          {[
            { value: "10x", label: "Faster Delivery" },
            { value: "99%", label: "Client Satisfaction" },
            { value: "AI", label: "Native Architecture" },
            { value: "∞", label: "Scalability" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-4xl md:text-6xl font-bold text-white mb-2">{stat.value}</span>
              <span className="text-sm md:text-base text-neutral-500 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
