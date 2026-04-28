"use client";

import { motion } from "framer-motion";
import { Briefcase, ShoppingCart, User, PenTool, Code } from "lucide-react";

const services = [
  {
    title: "For Your Business",
    desc: "Professional websites to establish your brand and attract customers",
    icon: Briefcase,
    mockup: (
      <div className="w-full h-full bg-[#050b14] rounded-t-xl border-t border-x border-[#00d2ff]/20 p-4 flex flex-col relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[#00d2ff] text-xs font-bold">COR</span>
          <div className="flex gap-2 text-[8px] text-gray-400">
            <span>Home</span><span>About</span><span>Services</span><span>Contact</span>
          </div>
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-white mb-1">Grow Your <span className="text-[#00d2ff]">Business</span> With Us</h4>
          <p className="text-[8px] text-gray-400 max-w-[50%] mb-3">Professional website tailored to your goals.</p>
          <div className="px-2 py-1 bg-[#3a7bd5] rounded text-[8px] text-white inline-block">Get Started</div>
        </div>
        {/* Mock Chart */}
        <div className="absolute bottom-4 right-4 w-1/2 h-1/2 flex items-end justify-between gap-1 opacity-50">
          <div className="w-full h-[20%] bg-[#3a7bd5] rounded-t-sm"></div>
          <div className="w-full h-[40%] bg-[#3a7bd5] rounded-t-sm"></div>
          <div className="w-full h-[70%] bg-[#3a7bd5] rounded-t-sm"></div>
          <div className="w-full h-[100%] bg-[#00d2ff] rounded-t-sm shadow-[0_0_10px_#00d2ff]"></div>
        </div>
      </div>
    )
  },
  {
    title: "E-commerce for Your Brand",
    desc: "Sell your products online with a modern and secure store",
    icon: ShoppingCart,
    mockup: (
      <div className="w-full h-full bg-[#050b14] rounded-t-xl border-t border-x border-[#00d2ff]/20 p-4 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <div className="w-3 h-3 border-y-2 border-[#00d2ff]"></div>
          <div className="w-3 h-3 rounded-full border border-gray-500"></div>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-xs font-bold text-white">Shop</span>
          <div className="w-16 h-4 rounded bg-white/5 border border-white/10 flex items-center px-1">
            <span className="text-[6px] text-gray-500">Search...</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[1,2,3].map((i) => (
            <div key={i} className="aspect-square bg-gradient-to-b from-white/5 to-transparent rounded border border-white/5 flex items-center justify-center">
              <div className="w-6 h-6 rounded-full bg-[#00d2ff]/20 shadow-[0_0_10px_rgba(0,210,255,0.2)]"></div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    title: "Personal Portfolio",
    desc: "Showcase your skills, projects, and achievements professionally",
    icon: User,
    mockup: (
      <div className="w-full h-full bg-[#050b14] rounded-t-xl border-t border-x border-[#00d2ff]/20 p-4 flex flex-col relative overflow-hidden">
        <div className="flex justify-between items-center mb-6">
          <span className="text-[#00d2ff] text-xs font-bold">PORT</span>
          <div className="w-4 h-4 rounded-full bg-gray-700"></div>
        </div>
        <div className="flex-1 flex flex-col justify-center">
          <span className="text-[8px] text-gray-400 mb-1">Hello, I'm</span>
          <h4 className="text-sm font-bold text-white mb-1">Creative Developer</h4>
          <p className="text-[6px] text-gray-400 max-w-[60%] mb-2">I build modern responsive web applications.</p>
          <div className="px-2 py-1 bg-transparent border border-[#00d2ff] rounded text-[6px] text-[#00d2ff] inline-block w-fit">View Work</div>
        </div>
        {/* Mock avatar */}
        <div className="absolute bottom-[-10px] right-2 w-16 h-20 bg-gradient-to-t from-[#00d2ff]/30 to-transparent rounded-t-full border border-white/10"></div>
      </div>
    )
  },
  {
    title: "Blogging Websites",
    desc: "Create and share content with clean and engaging blog designs",
    icon: PenTool,
    mockup: (
      <div className="w-full h-full bg-[#050b14] rounded-t-xl border-t border-x border-[#00d2ff]/20 p-4 flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[#00d2ff] text-xs font-bold">BLOG</span>
          <div className="w-3 h-2 border-y border-white/50"></div>
        </div>
        <div className="flex gap-4 h-full">
          <div className="flex-1">
            <h4 className="text-xs font-bold text-white mb-2">Our Blog</h4>
            <p className="text-[6px] text-gray-400 mb-2">Insights and tips to help you grow online.</p>
            <div className="px-2 py-1 bg-white/5 rounded text-[6px] text-white border border-white/10 inline-block">Read More</div>
          </div>
          <div className="w-1/2 h-full bg-gradient-to-br from-[#3a7bd5]/40 to-[#00d2ff]/20 rounded border border-white/10 relative overflow-hidden">
             <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-[#050b14] to-transparent"></div>
          </div>
        </div>
      </div>
    )
  }
];

export default function ServicesGallery() {
  return (
    <section className="relative min-h-screen bg-[#020617] py-32 px-4 md:px-8 overflow-hidden z-10">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-16 h-16 flex items-center justify-center mb-6"
          >
            <Code className="w-12 h-12 text-[#3a7bd5]" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight flex items-center justify-center gap-4"
          >
            Our <span className="text-[#3a7bd5] glow-text">Services</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 font-light"
          >
            Powerful Websites. Modern Design. Real Results.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glow-border bg-[#020617]/50 backdrop-blur-sm p-6 md:p-8 flex flex-col gap-6 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center shrink-0 group-hover:bg-[#00d2ff]/20 transition-colors">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight group-hover:text-[#00d2ff] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
              
              <div className="w-full h-48 md:h-56 mt-4 relative rounded-t-xl overflow-hidden shadow-[0_-10px_20px_rgba(0,0,0,0.5)]">
                 {/* Fake UI rendering */}
                 {service.mockup}
                 
                 {/* Overlay to fade out bottom */}
                 <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-[#020617] to-transparent pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
