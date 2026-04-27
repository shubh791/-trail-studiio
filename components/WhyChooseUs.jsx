"use client";

import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";

// --- Data ---
const FEATURES = [
  {
    id: "01",
    title: "Instant Digital Fitting",
    desc: "Upload a portrait and garment — our AI renders a photorealistic preview in under four seconds. No samples, no studios, no waiting.",
    stat: "< 4s",
    statLabel: "Avg. Render Time",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
        <path d="M11.5 2L4 11H10L8.5 18L16 9H10L11.5 2Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Luxury Brand Presentation",
    desc: "Curated digital lookbooks, editorial-grade imagery, and brand-consistent layouts that transform every client meeting.",
    stat: "100%",
    statLabel: "Brand Aligned",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
        <path d="M10 2L13.5 7.5H18L14.5 11L16 17L10 13.5L4 17L5.5 11L2 7.5H6.5L10 2Z" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Faster Client Decisions",
    desc: "Clients visualize exactly what they're buying before committing. Eliminate revision cycles and close collections with complete confidence.",
    stat: "3×",
    statLabel: "Faster Approval",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.1" />
        <path d="M6.5 10L9 12.5L13.5 7.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const STATS = [
  { num: "250+", label: "Active Designers" },
  { num: "12K+", label: "Looks Created" },
  { num: "98%", label: "Satisfaction Rate" },
];

// --- Shared Styles ---
const cardStyle = {
  background: "linear-gradient(155deg, #121216 0%, #08080a 100%)",
  border: "1px solid rgba(255,255,255,0.06)",
};

const gridTex = {
  backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
  backgroundSize: "40px 40px",
};

export default function WhyChooseUs() {
  return (
    <section id="why" className="relative py-32 lg:py-52 overflow-hidden bg-[#050505]">
      
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-40" style={gridTex} />
        {/* Subtle radial glow */}
        <div 
          className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] rounded-full blur-[120px]"
          style={{ background: "radial-gradient(circle, rgba(196,163,90,0.05) 0%, transparent 70%)" }}
        />
        {/* Top dividing line */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-px"
          style={{ background: "linear-gradient(90deg, transparent, rgba(196,163,90,0.2), transparent)" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* ── Header Section ── */}
        <SectionReveal>
          <div className="flex flex-col gap-8 mb-24">
            <div className="flex items-center gap-4">
              <div className="w-10 h-px bg-[#c4a35a]/40" />
              <span className="text-[10px] tracking-[0.5em] text-[#c4a35a]/70 uppercase font-bold">
                Excellence Redefined
              </span>
            </div>
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <h2 className="text-white font-extralight tracking-tight leading-[1.1] max-w-2xl" style={{ fontSize: "clamp(2.5rem, 6vw, 4.2rem)" }}>
                Why Fashion Leaders <br />
                <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(196,163,90,0.3)" }}>
                  Choose Trail Studiio
                </span>
              </h2>
              <p className="text-[#EDEAE4]/40 text-sm leading-relaxed max-w-[320px] font-light">
                Bridging the gap between conceptual design and photorealistic reality with an elite digital toolset.
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* ── Feature Cards ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURES.map((feat, index) => (
            <SectionReveal key={feat.id} delay={0.1 * index}>
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="group relative rounded-[2rem] overflow-hidden flex flex-col h-full"
                style={cardStyle}
              >
                {/* Visual Header of Card */}
                <div className="relative h-44 flex items-center justify-center border-b border-white/5">
                  <div className="absolute inset-0 opacity-20" style={{ ...gridTex, backgroundSize: "20px 20px" }} />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#c4a35a]/5" />
                  
                  <span className="absolute top-6 left-8 text-[9px] font-mono text-[#c4a35a]/30 tracking-widest">
                    MNIFESTO // {feat.id}
                  </span>

                  <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center bg-[#c4a35a]/5 border border-[#c4a35a]/20 text-[#c4a35a] group-hover:scale-110 group-hover:bg-[#c4a35a]/10 transition-all duration-500 shadow-[0_0_30px_rgba(196,163,90,0.05)]">
                    {feat.icon}
                  </div>
                </div>

                {/* Body of Card */}
                <div className="p-8 lg:p-10 flex flex-col flex-1">
                  <h3 className="text-xl font-light text-white/90 mb-4 tracking-tight">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-white/30 leading-relaxed font-light mb-8">
                    {feat.desc}
                  </p>
                  
                  {/* Stats Footer */}
                  <div className="mt-auto pt-6 border-t border-white/5 flex items-baseline gap-4">
                    <span className="text-3xl font-extralight text-[#c4a35a] tracking-tighter">
                      {feat.stat}
                    </span>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/20 font-bold">
                      {feat.statLabel}
                    </span>
                  </div>
                </div>

                {/* Animated Border Glow */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c4a35a]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
            </SectionReveal>
          ))}
        </div>

        {/* ── Industrial Stats Strip ── */}
        <SectionReveal delay={0.4}>
          <div className="mt-24 lg:mt-32 relative rounded-[2.5rem] overflow-hidden p-[1px] bg-gradient-to-b from-white/10 to-transparent">
            <div className="relative bg-[#0a0a0c] rounded-[2.5rem] overflow-hidden px-8 lg:px-20 py-16">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={gridTex} />
              
              <div className="relative grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-0 text-center">
                {STATS.map((s, i) => (
                  <div key={s.label} className="relative flex flex-col items-center gap-4">
                    {/* Vertical Divider for desktop */}
                    {i < STATS.length - 1 && (
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-white/5 hidden md:block" />
                    )}
                    
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="text-5xl lg:text-6xl font-thin text-white tracking-tighter"
                    >
                      {s.num}
                    </motion.p>
                    <p className="text-[10px] tracking-[0.4em] text-[#c4a35a]/60 uppercase font-bold">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

      </div>
    </section>
  );
}