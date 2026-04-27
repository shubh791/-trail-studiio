"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import UIOnlyModal from "@/components/UIOnlyModal";

// --- Configuration ---
const LINKS = [
  { label: "Home", href: "/" },
  { label: "Collections", href: "#collections" },
  { label: "Digital Studio", href: "#studio-preview" },
  { label: "The Technology", href: "#why" },
  { label: "Client Stories", href: "#testimonials" },
];

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
        <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="10" cy="10" r="3.5" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="14" cy="6" r="0.8" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
        <path d="M3.5 4L8.5 10.5L3.5 16H5.5L9.5 11.5L13 16H16.5L11.2 9.2L16 4H14L9.5 8.5L6.5 4H3.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
        <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M7 9V14M7 6.5V7M10 14V11C10 9.9 10.9 9 12 9C13.1 9 14 9.9 14 11V14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

// --- Shared Styles ---
const borderGlow = {
  background: "linear-gradient(90deg, transparent, rgba(196,163,90,0.3), transparent)",
};

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <footer id="contact" className="relative overflow-hidden bg-[#050505] pt-32 pb-12">
      
      {/* ── Architectural Elements ── */}
      <div className="absolute top-0 left-0 w-full h-px" style={borderGlow} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(196,163,90,0.08)_0%,_transparent_60%)]" />
      </div>

      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]" 
        style={{ 
          backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} 
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* ── Upper Footer: Brand & Navigation ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 pb-24 border-b border-white/5">
          
          {/* Brand Identity (Col 1-4) */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <img src="/icon.svg" alt="Trail Studiio" className="w-9 h-9 opacity-90" />
                <span className="text-xl tracking-[0.3em] font-light text-white uppercase">
                  Trail <span className="font-bold">Studiio</span>
                </span>
              </div>
              <p className="text-sm text-white/30 font-light leading-relaxed max-w-xs">
                A premier digital atelier providing hyper-realistic AI fitting and collection visualization for elite luxury brands.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <button
                  key={s.label}
                  onClick={() => setModalOpen(true)}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-white/10 bg-white/[0.02] text-white/40 hover:text-[#c4a35a] hover:border-[#c4a35a]/40 hover:bg-[#c4a35a]/5 transition-all duration-500"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links (Col 5-8) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="flex flex-col gap-6">
              <span className="text-[10px] tracking-[0.4em] text-[#c4a35a] uppercase font-bold">Platform</span>
              <nav className="flex flex-col gap-4">
                {LINKS.map((link) => (
                  <a 
                    key={link.label} 
                    href={link.href}
                    className="text-sm text-white/40 hover:text-white transition-colors duration-300 font-light"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
            <div className="flex flex-col gap-6">
              <span className="text-[10px] tracking-[0.4em] text-[#c4a35a] uppercase font-bold">Inquiries</span>
              <div className="flex flex-col gap-4 text-sm text-white/40 font-light">
                <a href="mailto:hello@trailstudiio.com" className="hover:text-white transition-colors">hello@trailstudiio.com</a>
                <p>New York • Paris • London</p>
                <p className="text-[#c4a35a]/60 text-[11px] uppercase tracking-widest mt-2">Available for projects</p>
              </div>
            </div>
          </div>

          {/* Call to Action (Col 9-12) */}
          <div className="lg:col-span-4 bg-white/[0.02] border border-white/5 p-8 rounded-[2rem] flex flex-col gap-6">
            <div className="space-y-2">
              <h4 className="text-lg text-white font-light">Join the Atelier</h4>
              <p className="text-xs text-white/30 leading-relaxed font-light">
                Subscribe to receive exclusive insights into the future of digital fashion technology.
              </p>
            </div>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-3.5 text-xs text-white placeholder:text-white/10 focus:outline-none focus:border-[#c4a35a]/40 transition-all"
              />
              <button onClick={() => setModalOpen(true)} className="absolute right-2 top-2 bottom-2 px-4 bg-[#c4a35a] text-black text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* ── Lower Footer: Legal & Meta ── */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-[10px] text-white/20 tracking-wide font-light">
              &copy; 2026 Trail Studiio Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <a key={item} href="#" className="text-[10px] text-white/10 hover:text-[#c4a35a] transition-colors uppercase tracking-widest">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Center visual divider */}
          <div className="hidden lg:flex items-center gap-3 opacity-20">
            <div className="w-12 h-px bg-white" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c4a35a]" />
            <div className="w-12 h-px bg-white" />
          </div>

          {/* System Status / Location */}
          <div className="flex items-center gap-6">
             <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#c4a35a] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#c4a35a]"></span>
                </span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#c4a35a]/60 font-bold">
                  All Systems Operational
                </span>
             </div>
             <div className="px-3 py-1 border border-white/5 rounded-md">
                <span className="text-[9px] text-white/20 font-mono">v4.0.2-LXR</span>
             </div>
          </div>

        </div>

      </div>

      {/* ── Developer Connect ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 mt-16 pt-12 border-t border-white/[0.04]">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">

          {/* Left: built by label */}
          <div className="flex flex-col gap-1">
            <p className="text-[9px] tracking-[0.5em] uppercase text-white/20">Built by</p>
            <p className="text-lg font-light tracking-wide text-white/50">Shubham Panghal</p>
          </div>

          {/* Right: social links */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/shubh791"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 px-5 py-2.5 border border-white/10 rounded-lg hover:border-[#c4a35a]/40 hover:bg-[#c4a35a]/5 transition-all duration-400"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white/35 group-hover:text-[#c4a35a] transition-colors duration-300 flex-shrink-0">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              <span className="text-[10px] tracking-[0.2em] text-white/35 group-hover:text-[#c4a35a] transition-colors duration-300">
                github.com/shubh791
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/shubham-panghal"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 px-5 py-2.5 border border-white/10 rounded-lg hover:border-[#c4a35a]/40 hover:bg-[#c4a35a]/5 transition-all duration-400"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-white/35 group-hover:text-[#c4a35a] transition-colors duration-300 flex-shrink-0">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              <span className="text-[10px] tracking-[0.2em] text-white/35 group-hover:text-[#c4a35a] transition-colors duration-300">
                linkedin.com/in/shubham-panghal
              </span>
            </a>
          </div>

        </div>
      </div>

      {/* ── Bottom Gradient Fade ── */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none opacity-50" />

      <UIOnlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </footer>
  );
}