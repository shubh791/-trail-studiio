"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UIOnlyModal from "@/components/UIOnlyModal";

const STEPS = [
  {
    num: "01",
    label: "Neural Scan",
    sub: "AI maps body proportions, skin tone, and ambient lighting in milliseconds.",
    status: "done",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor">
        <path d="M4 8V4m0 0h4M4 4l5 5M20 8V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5M20 16v4m0 0h-4m4 0l-5-5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "02",
    label: "Garment Mapping",
    sub: "High-fidelity texture projection wraps every fold and seam to your silhouette.",
    status: "active",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor">
        <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    num: "03",
    label: "Physics Simulation",
    sub: "Gravity, drape, and fabric weight rendered frame-perfect in real time.",
    status: "pending",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5" stroke="currentColor">
        <path d="M12 2v20m0-20l-4 4m4-4l4 4M12 22l-4-4m4 4l4-4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function LiveScanPreview() {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.35 }}
      className="relative w-full rounded-[1.4rem] bg-[#0A0A0C] border border-white/5 p-6 overflow-hidden cursor-pointer"
    >
      {/* Grid mesh */}
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px]" />

      {/* Animated scan line */}
      <motion.div
        animate={{ y: [0, 90, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
        className="absolute left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-amber-500/70 to-transparent z-10"
      />

      {/* Ambient glow that intensifies on hover */}
      <motion.div
        animate={{ opacity: hovered ? 0.25 : 0.1 }}
        transition={{ duration: 0.4 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500 rounded-full blur-[60px] pointer-events-none"
      />

      <div className="relative z-10 flex items-center gap-5">
        {/* Silhouette SVG */}
        <div className="shrink-0 w-14 h-20 relative flex items-center justify-center">
          <svg viewBox="0 0 56 90" fill="none" className="w-full h-full">
            {/* Head */}
            <motion.circle
              cx="28" cy="11" r="8"
              stroke="#C4A35A" strokeWidth="0.8" strokeOpacity="0.6"
              fill="rgba(196,163,90,0.04)"
              animate={{ strokeOpacity: hovered ? 0.9 : 0.4 }}
              transition={{ duration: 0.4 }}
            />
            {/* Body */}
            <motion.path
              d="M12 30 L6 80 L22 80 L28 55 L34 80 L50 80 L44 30 Q28 38 12 30Z"
              stroke="#C4A35A" strokeWidth="0.8" strokeOpacity="0.5"
              fill="rgba(196,163,90,0.03)"
              animate={{ strokeOpacity: hovered ? 0.85 : 0.35 }}
              transition={{ duration: 0.4 }}
            />
            {/* Shoulders line */}
            <motion.line
              x1="12" y1="30" x2="44" y2="30"
              stroke="white" strokeWidth="0.5" strokeOpacity="0.15"
              strokeDasharray="2 3"
            />
            {/* Scan dots */}
            {[38, 50, 62, 72].map((y, i) => (
              <motion.circle
                key={y} cx="28" cy={y} r="1.5"
                fill="#C4A35A"
                initial={{ opacity: 0 }}
                animate={{ opacity: hovered ? [0, 1, 0] : [0, 0.6, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18 }}
              />
            ))}
          </svg>
        </div>

        {/* Info */}
        <div className="flex-1 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.35em] uppercase text-white/50 font-medium">
              Live Preview
            </span>
            <div className="flex items-center gap-1.5">
              <motion.div
                animate={{ opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-emerald-400"
              />
              <span className="text-[8px] tracking-[0.3em] uppercase text-emerald-400/80">Active</span>
            </div>
          </div>

          <div className="space-y-1.5">
            {["Body Mesh", "Drape Layer", "Lighting Rig"].map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <motion.div
                  animate={{ width: hovered ? ["0%", "100%"] : "60%" }}
                  transition={{ duration: hovered ? 0.6 + i * 0.2 : 0 }}
                  className="h-[2px] bg-gradient-to-r from-amber-500/60 to-amber-500/10 rounded-full"
                  style={{ width: "60%" }}
                />
                <span className="text-[8px] text-white/20 tracking-widest whitespace-nowrap">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom status bar */}
      <div className="relative z-10 mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-[8px] tracking-[0.4em] uppercase text-white/20">
          Neural Pass 3 / 3
        </span>
        <span className="font-mono text-[8px] text-amber-500/60">0.04s</span>
      </div>
    </motion.div>
  );
}

function InteractivePanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative p-[1px] rounded-[3rem] overflow-hidden bg-gradient-to-b from-white/10 to-transparent"
    >
      <div className="relative bg-[#0A0A0C] rounded-[2.9rem] p-10 lg:p-14 overflow-hidden">
        {/* Background Mesh */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_800px_at_100%_200px,#C4A35A15,transparent)]" />
        </div>

        {/* Header */}
        <div className="relative z-10 flex justify-between items-start mb-16">
          <div>
            <h4 className="text-white text-xl font-light tracking-tight mb-1">Processing Engine</h4>
            <p className="text-[10px] text-[#C4A35A] uppercase tracking-[0.4em] font-bold">Latency: 0.04s</p>
          </div>
          <div className="h-8 w-8 rounded-full border border-white/10 flex items-center justify-center">
            <motion.div
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="w-1 h-1 rounded-full bg-[#C4A35A]"
            />
          </div>
        </div>

        {/* Steps */}
        <div className="relative z-10 space-y-12">
          {STEPS.map((step, i) => (
            <div key={step.num} className="relative flex gap-8">
              {i !== STEPS.length - 1 && (
                <div className="absolute left-6 top-10 w-px h-16 bg-gradient-to-b from-[#C4A35A]/50 to-transparent" />
              )}
              <div className={`flex items-center justify-center w-12 h-12 rounded-2xl border transition-all duration-500 ${
                step.status === "active"
                  ? "bg-[#C4A35A] border-[#C4A35A] text-black shadow-[0_0_30px_rgba(196,163,90,0.4)]"
                  : step.status === "done"
                  ? "bg-white/5 border-white/10 text-[#C4A35A]"
                  : "bg-transparent border-white/5 text-white/10"
              }`}>
                {step.icon}
              </div>
              <div className="flex-1">
                <p className={`text-[11px] font-mono mb-1 ${step.status === "active" ? "text-[#C4A35A]" : "text-white/20"}`}>
                  STEP_{step.num}
                </p>
                <h5 className={`text-lg transition-colors ${step.status === "pending" ? "text-white/20" : "text-white"}`}>
                  {step.label}
                </h5>
                <p className="text-xs text-white/30 font-light mt-1 max-w-[220px]">{step.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="relative z-10 mt-20 pt-8 border-t border-white/5 flex items-end justify-between">
          <div className="space-y-1">
            <span className="block text-[9px] text-white/20 uppercase tracking-widest">Model Fidelity</span>
            <span className="text-2xl font-extralight text-white">
              4K <span className="text-[#C4A35A] text-xs font-bold">RAW</span>
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[9px] text-white/20 uppercase tracking-widest mb-2">Signal Strength</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((b) => (
                <div key={b} className={`w-1 h-3 rounded-full ${b < 4 ? "bg-[#C4A35A]" : "bg-white/10"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TryOnStudio() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <section className="bg-[#050505] py-32 lg:py-48 px-6 lg:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">

        {/* Left: Processing Panel */}
        <div className="relative">
          <div className="absolute -inset-20 bg-[#C4A35A]/5 blur-[120px] rounded-full pointer-events-none" />
          <InteractivePanel />
        </div>

        {/* Right: Copy + Special Element */}
        <div className="space-y-12">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#C4A35A]/30 bg-[#C4A35A]/5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C4A35A] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C4A35A]" />
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C4A35A] font-black">
                Neural Couture Engine
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extralight tracking-tighter text-white leading-none"
            >
              Feel It Before{" "}
              <span className="italic font-serif text-[#C4A35A]">You Wear</span>
              <br />
              It.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="text-lg text-white/40 font-light leading-relaxed max-w-lg"
            >
              Your next collection, worn before it's sewn. Our AI drapes fabric onto any silhouette — capturing weight, flow, and texture — with{" "}
              <span className="text-white/80 font-medium">photorealistic precision</span> that makes samples obsolete.
            </motion.p>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
            className="grid grid-cols-2 gap-8"
          >
            <div>
              <span className="block text-3xl text-white font-light mb-1 tracking-tight">−42%</span>
              <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Return Rate</span>
            </div>
            <div>
              <span className="block text-3xl text-white font-light mb-1 tracking-tight">99.2%</span>
              <span className="text-[10px] text-white/30 uppercase tracking-[0.2em]">Fit Accuracy</span>
            </div>
          </motion.div>

          {/* Live Scan Preview — the special element */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.35 }}
          >
            <LiveScanPreview />
          </motion.div>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
            className="flex items-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(196,163,90,0.35)" }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setModalOpen(true)}
              className="bg-[#C4A35A] text-black px-10 py-5 text-[11px] font-black tracking-[0.2em] uppercase rounded-full shadow-[0_20px_40px_rgba(196,163,90,0.2)]"
            >
              Try Your Look
            </motion.button>
            <button onClick={() => setModalOpen(true)} className="text-white/40 hover:text-white transition-colors text-[11px] font-bold tracking-[0.2em] uppercase underline decoration-[#C4A35A] underline-offset-8">
              Watch It Work
            </button>
          </motion.div>
        </div>
      </div>
      <UIOnlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
