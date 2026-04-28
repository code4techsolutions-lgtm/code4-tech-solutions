"use client";

import { motion } from "framer-motion";
import { Code2, MonitorSmartphone, Rocket, HeadphonesIcon } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        staggerChildren: 0.2
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center pt-24 pb-16 px-4 md:px-8 overflow-hidden bg-[#020617]">
      
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[50vw] h-[50vw] bg-[#00d2ff]/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-[#3a7bd5]/10 blur-[120px] rounded-full mix-blend-screen" />
        
        {/* Subtle grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)]" />
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center"
      >
        {/* Main Glowing Card */}
        <motion.div 
          variants={itemVariants}
          className="glow-border w-full aspect-[16/9] max-h-[60vh] flex flex-col items-center justify-center p-8 md:p-16 mb-16 relative overflow-hidden"
        >
          {/* Internal corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#00d2ff]/50 rounded-tl-3xl m-4" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#00d2ff]/50 rounded-tr-3xl m-4" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#00d2ff]/50 rounded-bl-3xl m-4" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#00d2ff]/50 rounded-br-3xl m-4" />

          <h1 className="text-7xl md:text-[9rem] font-black tracking-tight text-white mb-2 leading-none flex items-center justify-center gap-2">
            CODE<span className="text-[#00d2ff] glow-text-intense">4</span>
          </h1>
          
          <div className="flex items-center gap-4 mb-12 w-full max-w-2xl justify-center">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#00d2ff]/50 to-transparent" />
            <h2 className="text-xl md:text-3xl font-light tracking-[0.3em] text-[#e2e8f0] uppercase whitespace-nowrap">
              Tech Solutions
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#00d2ff]/50 to-transparent" />
          </div>

          <p className="text-xl md:text-2xl tracking-[0.2em] font-medium text-center text-[#94a3b8] uppercase flex flex-col gap-2">
            <span>Turning Ideas Into</span>
            <span className="text-[#00d2ff] glow-text font-bold">Powerful Websites</span>
          </p>
        </motion.div>

        {/* Features Row */}
        <motion.div variants={itemVariants} className="w-full grid grid-cols-2 md:grid-cols-4 gap-8 px-4">
          {[
            { icon: Code2, label: "CLEAN CODE" },
            { icon: MonitorSmartphone, label: "RESPONSIVE DESIGN" },
            { icon: Rocket, label: "HIGH PERFORMANCE" },
            { icon: HeadphonesIcon, label: "DEDICATED SUPPORT" }
          ].map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-[#00d2ff] group-hover:bg-[#00d2ff]/10 group-hover:border-[#00d2ff]/50 group-hover:shadow-[0_0_20px_rgba(0,210,255,0.3)] transition-all duration-300">
                <feature.icon className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <span className="text-xs md:text-sm font-medium tracking-[0.15em] text-[#94a3b8] group-hover:text-white transition-colors text-center uppercase">
                {feature.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Futuristic bottom wave/circuit effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#00d2ff]/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00d2ff]/40 to-transparent shadow-[0_-5px_20px_rgba(0,210,255,0.5)]" />
    </section>
  );
}
