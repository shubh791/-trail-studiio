"use client";

import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";

// --- Data ---
const TESTIMONIALS = [
  {
    quote: "Trail Studiio completely changed how I present to buyers. The digital fitting process elevated every collection preview — my clients are closing three times faster.",
    name: "Sarah Chen",
    role: "Independent Designer",
    location: "New York",
    initial: "SC",
    stars: 5,
  },
  {
    quote: "We replaced physical sample shoots entirely. Our boutique runs leaner, our turnaround is a third of what it was, and our presentation has never looked this precise.",
    name: "Marcus Bellamy",
    role: "Boutique Founder",
    location: "London",
    initial: "MB",
    stars: 5,
  },
  {
    quote: "The precision of the AI fitting engine is extraordinary. It captures drape, weight, and movement in ways I didn't think were possible digitally.",
    name: "Ariel Fontaine",
    role: "Creative Director",
    location: "Paris",
    initial: "AF",
    stars: 5,
  },
];

// --- Animation Variants ---
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
  }
};

// --- Components ---
function Stars({ count }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" fill="none" className="w-3 h-3">
          <path 
            d="M6 1L7.5 4.5H11L8.5 6.5L9.5 10L6 8L2.5 10L3.5 6.5L1 4.5H4.5L6 1Z"
            fill="#c4a35a" 
            className="opacity-80"
          />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 lg:py-52 overflow-hidden bg-[#050505]">
      
      {/* ── Visual Backdrop ── */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `radial-gradient(#c4a35a 0.5px, transparent 0.5px)`, 
            backgroundSize: '32px 32px' 
          }} 
        />
        <div 
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20"
          style={{ background: "radial-gradient(circle at center, #1a1a20 0%, transparent 70%)" }}
        />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c4a35a]/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* ── Header ── */}
        <SectionReveal>
          <div className="flex flex-col items-center text-center gap-6 mb-24">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#c4a35a]/20 bg-[#c4a35a]/5">
              <span className="text-[9px] tracking-[0.4em] text-[#c4a35a] uppercase font-bold">Client Success</span>
            </div>
            <h2 className="text-white font-extralight tracking-tighter leading-[1.1]" style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}>
              Voices from <br />
              <span className="italic font-light text-[#c4a35a]/80">Modern Fashion</span>
            </h2>
          </div>
        </SectionReveal>

        {/* ── Testimonial Grid ── */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {TESTIMONIALS.map((t, idx) => (
            <motion.div 
              key={t.name}
              variants={cardVariants}
              className="group relative flex flex-col p-10 lg:p-12 rounded-[2.5rem] bg-[#0c0c0e] border border-white/5 hover:border-[#c4a35a]/30 transition-all duration-700"
            >
              {/* Background Grid Accent */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2.5rem] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#c4a35a]/5 to-transparent" />
                <div 
                  className="absolute inset-0 opacity-10" 
                  style={{ 
                    backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
                    backgroundSize: "20px 20px"
                  }} 
                />
              </div>

              {/* Card Content */}
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-center mb-10">
                  <Stars count={t.stars} />
                  <span className="text-[10px] font-mono text-white/10 uppercase tracking-[0.3em]">REF: {t.initial}-2026</span>
                </div>

                <blockquote className="flex-1 mb-12">
                  <p className="text-white/60 text-base lg:text-lg font-light leading-relaxed tracking-tight italic">
                    “{t.quote}”
                  </p>
                </blockquote>

                <div className="flex items-center gap-5 pt-8 border-t border-white/5">
                  <div className="relative group-hover:scale-110 transition-transform duration-500">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#1a1a20] to-[#2a2a35] border border-white/10 flex items-center justify-center shadow-xl">
                      <span className="text-[10px] font-bold text-[#c4a35a] tracking-widest">{t.initial}</span>
                    </div>
                    <div className="absolute -inset-1 rounded-full border border-[#c4a35a]/20 opacity-0 group-hover:opacity-100 animate-spin-slow transition-opacity" />
                  </div>
                  
                  <div>
                    <h4 className="text-white text-sm font-medium tracking-wide mb-1">{t.name}</h4>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#c4a35a]/50 font-bold leading-none">
                      {t.role} <span className="mx-2 opacity-30">|</span> {t.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Social Proof Bar ── */}
        <SectionReveal delay={0.4}>
          <div className="mt-24 lg:mt-32 py-12 px-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
            <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10">
              
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-[#050505] bg-[#1a1a20] overflow-hidden flex items-center justify-center">
                      <span className="text-[8px] text-white/40 font-bold">USR</span>
                    </div>
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-white text-sm font-light">+500 Designers</p>
                  <p className="text-[9px] uppercase tracking-widest text-white/20">Active Daily</p>
                </div>
              </div>

              <div className="h-10 w-px bg-white/5 hidden lg:block" />

              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                   <Stars count={5} />
                   <span className="text-white text-sm font-light">4.9/5.0</span>
                </div>
                <p className="text-[9px] uppercase tracking-widest text-white/20">Community Rating</p>
              </div>

              <div className="h-10 w-px bg-white/5 hidden lg:block" />

              <div className="flex items-center gap-4 group">
                <div className="w-2 h-2 rounded-full bg-[#c4a35a] shadow-[0_0_12px_#c4a35a] animate-pulse" />
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#c4a35a] font-bold group-hover:tracking-[0.4em] transition-all">
                  Global Atelier Network
                </p>
              </div>

            </div>
          </div>
        </SectionReveal>

      </div>

      <style jsx global>{`
        @keyframes accentPulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}