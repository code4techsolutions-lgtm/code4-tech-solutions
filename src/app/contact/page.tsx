"use client";

import { motion } from "framer-motion";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#020617] pt-32">
      <section className="relative px-4 md:px-8 max-w-6xl mx-auto w-full mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tight">
              Get in <span className="text-[#00d2ff] glow-text">Touch</span>
            </h1>
            <p className="text-xl text-gray-400 mb-12">
              Ready to transform your digital presence? Reach out to our team of experts and let's start building something extraordinary.
            </p>

            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center text-[#00d2ff] group-hover:bg-[#00d2ff]/20 group-hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all">
                  <Mail className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-gray-500 uppercase tracking-widest text-sm mb-1">Email Us</h4>
                  <a href="mailto:hello@code4.tech" className="text-white font-medium text-xl hover:text-[#00d2ff] transition-colors">hello@code4.tech</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center text-[#00d2ff] group-hover:bg-[#00d2ff]/20 group-hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-gray-500 uppercase tracking-widest text-sm mb-1">Call Us</h4>
                  <a href="tel:+123456789" className="text-white font-medium text-xl hover:text-[#00d2ff] transition-colors">+1 (234) 567-890</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-[#00d2ff]/10 border border-[#00d2ff]/30 flex items-center justify-center text-[#00d2ff] group-hover:bg-[#00d2ff]/20 group-hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-gray-500 uppercase tracking-widest text-sm mb-1">Headquarters</h4>
                  <p className="text-white font-medium text-xl">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glow-border p-8 md:p-10"
          >
            <h3 className="text-3xl font-bold text-white mb-8">Send us a message</h3>
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 uppercase tracking-widest">Your Name</label>
                <input type="text" className="w-full bg-[#050b14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00d2ff] focus:ring-1 focus:ring-[#00d2ff] transition-all" placeholder="John Doe" />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 uppercase tracking-widest">Your Email</label>
                <input type="email" className="w-full bg-[#050b14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00d2ff] focus:ring-1 focus:ring-[#00d2ff] transition-all" placeholder="john@company.com" />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm text-gray-400 uppercase tracking-widest">Project Details</label>
                <textarea rows={4} className="w-full bg-[#050b14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00d2ff] focus:ring-1 focus:ring-[#00d2ff] transition-all" placeholder="Tell us about your project..."></textarea>
              </div>

              <button className="mt-4 w-full py-4 rounded-xl bg-gradient-to-r from-[#00d2ff] to-[#3a7bd5] text-white font-bold text-lg flex items-center justify-center gap-2 hover:opacity-90 hover:shadow-[0_0_20px_rgba(0,210,255,0.4)] transition-all">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
