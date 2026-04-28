"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote: "Code4 built our entire digital infrastructure from scratch. The neon aesthetic and smooth animations blew our clients away.",
    author: "Sarah Jenkins",
    role: "CEO, TechNova"
  },
  {
    quote: "The best agency we've ever worked with. They don't just write code; they craft experiences. True professionals.",
    author: "Marcus Rivera",
    role: "Founder, Elevate App"
  },
  {
    quote: "Their attention to detail and performance is unmatched. Our conversion rates doubled after the redesign.",
    author: "Elena Rodriguez",
    role: "CMO, Horizon"
  }
];

export default function Testimonials() {
  return (
    <section className="relative min-h-[80vh] bg-[#020617] py-24 px-4 md:px-8 overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#3a7bd5]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white mb-16 tracking-tight text-center"
        >
          Client <span className="text-[#00d2ff] glow-text">Success</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          {testimonials.map((test, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="glow-border p-8 bg-[#050b14]/80 backdrop-blur flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star key={star} className="w-5 h-5 fill-[#00d2ff] text-[#00d2ff]" />
                  ))}
                </div>
                <p className="text-gray-300 italic mb-8 leading-relaxed">
                  "{test.quote}"
                </p>
              </div>
              <div>
                <h4 className="text-white font-bold">{test.author}</h4>
                <span className="text-sm text-[#00d2ff]">{test.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
