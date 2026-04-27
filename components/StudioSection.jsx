"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, animate, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import SectionReveal from "@/components/SectionReveal";
import UIOnlyModal from "@/components/UIOnlyModal";

// ─── Data ───────────────────────────────────────────────

const MALE_GARMENTS = [
  { id: "suit",   label: "Suit",        sub: "Two-piece · Tailored",    tag: "PRO" },
  { id: "jacket", label: "Jacket",      sub: "Structured · Formal",     tag: null  },
  { id: "shirt",  label: "Dress Shirt", sub: "Oxford · Slim fit",       tag: null  },
  { id: "casual", label: "Casual Set",  sub: "Relaxed · Streetwear",    tag: "NEW" },
  { id: "coat",   label: "Overcoat",    sub: "Long · Double-breasted",  tag: null  },
];

const FEMALE_GARMENTS = [
  { id: "evening",  label: "Evening Gown",  sub: "Floor-length · Satin",    tag: "PRO" },
  { id: "blazer",   label: "Power Blazer",  sub: "Tailored · Contemporary", tag: null  },
  { id: "mini",     label: "Mini Dress",    sub: "Fitted · Stretch",        tag: "NEW" },
  { id: "jumpsuit", label: "Jumpsuit",      sub: "Wide-leg · Belted",       tag: null  },
  { id: "trench",   label: "Trench Coat",   sub: "Belted · Classic",        tag: null  },
];

const MALE_FABRICS = {
  suit:   { material: "Super 120s Wool",    origin: "England",  weight: "280gsm", drape: "Structured", fit: 97, base: "#1a1a2e", hi: "#2d2d4a", mid: "#0f0f1e", seam: "rgba(196,163,90,0.35)", light: "rgba(80,80,160,0.12)"  },
  jacket: { material: "Italian Silk Blend", origin: "Milan",    weight: "220gsm", drape: "Fluid",      fit: 98, base: "#1e1410", hi: "#3a2818", mid: "#120e0a", seam: "rgba(196,163,90,0.3)",  light: "rgba(196,163,90,0.12)" },
  shirt:  { material: "Egyptian Cotton",    origin: "Egypt",    weight: "180gsm", drape: "Crisp",      fit: 94, base: "#e8e4dc", hi: "#f4f0e8", mid: "#d4d0c8", seam: "rgba(100,100,100,0.3)",  light: "rgba(200,200,200,0.15)"},
  casual: { material: "Raw Selvedge Denim", origin: "Japan",    weight: "14oz",   drape: "Structured", fit: 91, base: "#1a2a3a", hi: "#2a3a4e", mid: "#0e1a28", seam: "rgba(120,150,200,0.3)",  light: "rgba(60,100,180,0.12)" },
  coat:   { material: "Cashmere Blend",     origin: "Scotland", weight: "420gsm", drape: "Draped",     fit: 96, base: "#1e1818", hi: "#2e2424", mid: "#121010", seam: "rgba(180,160,140,0.3)",  light: "rgba(140,100,80,0.1)"  },
};

const FEMALE_FABRICS = {
  evening:  { material: "Duchess Satin",     origin: "France",  weight: "320gsm", drape: "Fluid",      fit: 99, base: "#1a0e22", hi: "#30183c", mid: "#0c0814", seam: "rgba(196,163,90,0.3)",  light: "rgba(140,60,200,0.12)" },
  blazer:   { material: "Italian Crepe",     origin: "Milan",   weight: "240gsm", drape: "Structured", fit: 97, base: "#1e1a14", hi: "#342c1e", mid: "#120e0a", seam: "rgba(196,163,90,0.3)",  light: "rgba(196,163,90,0.1)"  },
  mini:     { material: "Stretch Jersey",    origin: "France",  weight: "180gsm", drape: "Clinging",   fit: 96, base: "#0e0e16", hi: "#1c1c2e", mid: "#080810", seam: "rgba(120,120,200,0.3)", light: "rgba(80,80,200,0.1)"   },
  jumpsuit: { material: "Linen Crepe",       origin: "Belgium", weight: "200gsm", drape: "Relaxed",    fit: 93, base: "#1c1a08", hi: "#302c10", mid: "#0e0c04", seam: "rgba(200,180,100,0.3)", light: "rgba(180,160,80,0.1)"  },
  trench:   { material: "Cotton Gabardine",  origin: "England", weight: "340gsm", drape: "Structured", fit: 95, base: "#c4a46e", hi: "#d8b880", mid: "#9a7c4c", seam: "rgba(60,40,10,0.5)",    light: "rgba(196,163,90,0.15)" },
};

const MALE_SWATCHES = {
  suit:   ["#1a1a2e","#2c1810","#1a2818","#1e1818","#2a2020"],
  jacket: ["#1e1410","#1a1a2e","#1a2818","#2a2020","#0e1428"],
  shirt:  ["#e8e4dc","#dce4f0","#f0dce4","#e8f0dc","#1e1414"],
  casual: ["#1a2a3a","#1a1a1a","#2a1a0e","#0e1a0e","#2a2a0e"],
  coat:   ["#1e1818","#141414","#1a180e","#0e1418","#281e14"],
};

const FEMALE_SWATCHES = {
  evening:  ["#1a0e22","#220a10","#0a0e22","#1a180a","#081a12"],
  blazer:   ["#1e1a14","#14141e","#141e14","#141414","#201410"],
  mini:     ["#0e0e16","#160e0e","#0e160e","#16160e","#0e1416"],
  jumpsuit: ["#1c1a08","#181818","#0e1810","#18100a","#141418"],
  trench:   ["#c4a46e","#8c7252","#d4c498","#6a5034","#e8d4a8"],
};

const MALE_MEASUREMENTS = [
  { key: "Chest",    val: "96 cm"  },
  { key: "Shoulder", val: "44 cm"  },
  { key: "Waist",    val: "82 cm"  },
  { key: "Hip",      val: "98 cm"  },
  { key: "Inseam",   val: "78 cm"  },
  { key: "Height",   val: "182 cm" },
];

const FEMALE_MEASUREMENTS = [
  { key: "Bust",     val: "86 cm"  },
  { key: "Shoulder", val: "38 cm"  },
  { key: "Waist",    val: "66 cm"  },
  { key: "Hip",      val: "94 cm"  },
  { key: "Inseam",   val: "72 cm"  },
  { key: "Height",   val: "172 cm" },
];

const cardStyle = {
  background: "linear-gradient(155deg, #141418 0%, #0c0c10 100%)",
  border: "1px solid rgba(255,255,255,0.08)",
};
const gridTex = {
  backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)",
  backgroundSize: "24px 24px",
};

// ─── Helpers ────────────────────────────────────────────

function lighten(hex, amt) {
  try {
    const n = parseInt(hex.replace("#", ""), 16);
    const r = Math.min(255, (n >> 16) + Math.round(amt * 255));
    const g = Math.min(255, ((n >> 8) & 0xff) + Math.round(amt * 255));
    const b = Math.min(255, (n & 0xff) + Math.round(amt * 255));
    return `rgb(${r},${g},${b})`;
  } catch { return hex; }
}

function darken(hex, amt) {
  try {
    const n = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, (n >> 16) - Math.round(amt * 255));
    const g = Math.max(0, ((n >> 8) & 0xff) - Math.round(amt * 255));
    const b = Math.max(0, (n & 0xff) - Math.round(amt * 255));
    return `rgb(${r},${g},${b})`;
  } catch { return hex; }
}

// ─── Scan Animation ─────────────────────────────────────

function ScanAnimation() {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="absolute inset-0 z-30 overflow-hidden pointer-events-none"
      style={{ borderRadius: "inherit", background: "rgba(6,6,8,0.84)" }}>
      {/* Sweeping scan line */}
      <motion.div
        animate={{ top: ["2%", "98%", "2%"] }}
        transition={{ duration: 2.0, ease: "linear", repeat: Infinity }}
        className="absolute left-0 right-0"
        style={{ height: "2px", background: "rgba(196,163,90,1)", boxShadow: "0 0 18px 5px rgba(196,163,90,0.55), 0 0 40px 12px rgba(196,163,90,0.22)" }} />
      {/* Horizontal data grid lines */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div key={i}
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: i % 5 === 0 ? 0.22 : 0.07 }}
          transition={{ duration: 0.3, delay: i * 0.055 }}
          className="absolute left-0 right-0 h-px origin-left"
          style={{ top: `${(i + 1) * 3.2}%`, background: "rgba(196,163,90,1)" }} />
      ))}
      {/* Corner scan brackets */}
      <svg className="absolute inset-0 w-full h-full" fill="none" preserveAspectRatio="none">
        <motion.path d="M14 14 L14 42 M14 14 L42 14" stroke="rgba(196,163,90,0.75)" strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4 }} />
        <motion.path d="M246 14 L246 42 M246 14 L218 14" stroke="rgba(196,163,90,0.75)" strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.05 }} />
        <motion.path d="M14 586 L14 558 M14 586 L42 586" stroke="rgba(196,163,90,0.75)" strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.1 }} />
        <motion.path d="M246 586 L246 558 M246 586 L218 586" stroke="rgba(196,163,90,0.75)" strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.4, delay: 0.15 }} />
      </svg>
      {/* Center label */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center px-5 py-3 rounded-xl"
        style={{ background: "rgba(8,8,12,0.92)", border: "1px solid rgba(196,163,90,0.25)", backdropFilter: "blur(8px)" }}>
        <motion.p animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 0.8, repeat: Infinity }}
          style={{ fontSize: "8px", letterSpacing: "0.5em", color: "rgba(196,163,90,0.9)", textTransform: "uppercase" }}>
          Generating Look
        </motion.p>
        <div className="flex items-center justify-center gap-2 mt-2">
          {[0, 1, 2].map(i => (
            <motion.div key={i} className="w-1 h-1 rounded-full"
              style={{ background: "rgba(196,163,90,0.8)" }}
              animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.2, 0.8] }}
              transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.22 }} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── 3D Model Viewer ────────────────────────────────────

function ModelViewer({ children }) {
  const rotY = useMotionValue(0);
  const smoothY = useSpring(rotY, { stiffness: 52, damping: 20 });
  const scaleX = useTransform(smoothY, r => Math.max(0.08, Math.cos((r * Math.PI) / 180)));
  const lightX = useTransform(smoothY, [-50, 0, 50], ["92%", "48%", "8%"]);
  const rimDark = useTransform(smoothY, r => `rgba(0,0,0,${Math.min(0.52, Math.max(0, (Math.abs(r) - 8) / 40) * 0.52)})`);
  const rimSheen = useTransform(smoothY, r => {
    const side = r > 0 ? "right" : "left";
    const str = Math.min(0.18, Math.abs(r) / 50 * 0.18);
    return `linear-gradient(to ${side}, rgba(255,255,255,${str}) 0%, transparent 30%)`;
  });

  const [drag, setDrag] = useState(false);
  const drag0 = useRef({ x: 0, r: 0 });

  useEffect(() => {
    if (drag) return;
    const ctrl = animate(rotY, [0, 32, 0, -32, 0], {
      duration: 10,
      repeat: Infinity,
      ease: "easeInOut",
    });
    return () => ctrl.stop();
  }, [drag]);

  const start = (clientX) => { setDrag(true); drag0.current = { x: clientX, r: rotY.get() }; };
  const move  = (clientX) => { if (!drag) return; rotY.set(drag0.current.r + (clientX - drag0.current.x) * 0.65); };
  const end   = () => setDrag(false);

  return (
    <div
      className="w-full h-full flex items-center justify-center select-none relative"
      style={{ perspective: "560px", cursor: drag ? "grabbing" : "grab" }}
      onMouseDown={e => start(e.clientX)}
      onMouseMove={e => move(e.clientX)}
      onMouseUp={end} onMouseLeave={end}
      onTouchStart={e => start(e.touches[0].clientX)}
      onTouchMove={e => { e.preventDefault(); move(e.touches[0].clientX); }}
      onTouchEnd={end}
    >
      <motion.div style={{ rotateY: smoothY, scaleX, width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
      {/* Side darkening as model turns */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: rimDark }} />
      {/* Rim light sheen on leading edge */}
      <motion.div className="absolute inset-0 pointer-events-none" style={{ background: rimSheen }} />
      {/* Primary light glow */}
      <motion.div className="absolute inset-0 pointer-events-none rounded-xl"
        style={{ background: useTransform(lightX, x => `radial-gradient(ellipse 50% 70% at ${x} 25%, rgba(255,255,255,0.065) 0%, transparent 65%)`) }} />
      {/* Drag hint */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 pointer-events-none">
        <svg viewBox="0 0 32 10" className="w-8 h-2.5 opacity-35">
          <path d="M2 5 Q16 1 30 5" stroke="rgba(196,163,90,0.9)" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
          <path d="M26 3 L30 5 L26 7" stroke="rgba(196,163,90,0.9)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M6 3 L2 5 L6 7" stroke="rgba(196,163,90,0.9)" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span style={{ fontSize: "6.5px", letterSpacing: "0.32em", color: "rgba(196,163,90,0.38)", textTransform: "uppercase" }}>Drag to rotate</span>
      </div>
    </div>
  );
}

// ─── Male Face ──────────────────────────────────────────

function MaleFace() {
  return (
    <g>
      {/* Neck */}
      <path d="M120 68 L119 86 Q124 91 130 91 Q136 91 141 86 L140 68 Q135 73 130 73 Q125 73 120 68Z" fill="#c09070" />
      {/* Face */}
      <path d="M107 32 Q107 8 130 6 Q153 8 153 32 L155 57 Q154 77 130 81 Q106 77 105 57Z" fill="#c8a072" />
      {/* Jaw shadow */}
      <path d="M109 63 Q109 77 130 81 Q151 77 151 63" fill="#b08860" opacity="0.45" />
      {/* Hair top */}
      <path d="M107 30 Q107 6 130 4 Q153 6 153 30 Q147 14 130 12 Q113 14 107 30Z" fill="#1a1008" />
      <path d="M107 24 Q106 10 112 6 Q120 2 130 2 Q140 2 148 6 Q154 10 153 24" fill="#1a1008" />
      {/* Hair side fade left */}
      <path d="M107 30 Q104 40 105 52" stroke="#1a1008" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Hair side fade right */}
      <path d="M153 30 Q156 40 155 52" stroke="#1a1008" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Left ear */}
      <ellipse cx="104" cy="50" rx="4.5" ry="6" fill="#b89060" />
      <path d="M104 45 Q102 50 104 57" stroke="rgba(0,0,0,0.15)" strokeWidth="1" fill="none" />
      {/* Right ear */}
      <ellipse cx="156" cy="50" rx="4.5" ry="6" fill="#b89060" />
      <path d="M156 45 Q158 50 156 57" stroke="rgba(0,0,0,0.15)" strokeWidth="1" fill="none" />
      {/* Left brow — thick */}
      <path d="M112 33 Q120 28 128 31" stroke="#2a1a08" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Right brow */}
      <path d="M132 31 Q140 28 148 33" stroke="#2a1a08" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* Left eye */}
      <ellipse cx="120" cy="42" rx="8" ry="5.5" fill="white" />
      <circle cx="120" cy="42" r="4" fill="#4a3020" />
      <circle cx="120" cy="42" r="2" fill="#100800" />
      <circle cx="121.5" cy="40.5" r="1" fill="white" opacity="0.9" />
      <path d="M112 40 Q120 34 128 40" stroke="rgba(30,15,5,0.75)" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M112 45 Q120 49 128 45" stroke="rgba(160,120,80,0.2)" strokeWidth="0.7" fill="none" />
      {/* Right eye */}
      <ellipse cx="140" cy="42" rx="8" ry="5.5" fill="white" />
      <circle cx="140" cy="42" r="4" fill="#4a3020" />
      <circle cx="140" cy="42" r="2" fill="#100800" />
      <circle cx="141.5" cy="40.5" r="1" fill="white" opacity="0.9" />
      <path d="M132 40 Q140 34 148 40" stroke="rgba(30,15,5,0.75)" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M132 45 Q140 49 148 45" stroke="rgba(160,120,80,0.2)" strokeWidth="0.7" fill="none" />
      {/* Nose */}
      <path d="M127 44 L126 54" stroke="rgba(100,70,40,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <path d="M133 44 L134 54" stroke="rgba(100,70,40,0.4)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <ellipse cx="126" cy="55" rx="2.5" ry="1.8" fill="rgba(60,30,10,0.18)" />
      <ellipse cx="134" cy="55" rx="2.5" ry="1.8" fill="rgba(60,30,10,0.18)" />
      {/* Lips */}
      <path d="M121 61 Q126 58 130 59 Q134 58 139 61" fill="#b08060" />
      <path d="M121 61 Q126 66 130 66 Q134 66 139 61" fill="#c09070" />
      <path d="M121 61 Q130 58 139 61" stroke="rgba(80,40,15,0.5)" strokeWidth="0.5" fill="none" />
    </g>
  );
}

// ─── Female Face ────────────────────────────────────────

function FemaleFace() {
  return (
    <g>
      {/* Neck — slender */}
      <path d="M122 65 L122 86 Q127 91 130 91 Q133 91 138 86 L138 65 Q133 70 130 70 Q127 70 122 65Z" fill="#d4aa80" />
      {/* Face shape */}
      <path d="M110 30 Q110 8 130 6 Q150 8 150 30 L152 54 Q151 75 130 79 Q109 75 108 54Z" fill="#e0b888" />
      {/* Cheek blush */}
      <ellipse cx="114" cy="54" rx="11" ry="7" fill="rgba(220,100,80,0.1)" />
      <ellipse cx="146" cy="54" rx="11" ry="7" fill="rgba(220,100,80,0.1)" />
      {/* Long hair left */}
      <path d="M110 28 Q104 52 98 92 Q94 122 97 158 Q101 178 106 192 L114 190 Q109 174 108 152 Q105 120 109 92 Q113 66 114 44" fill="#180e04" />
      {/* Long hair right */}
      <path d="M150 28 Q156 52 162 92 Q166 122 163 158 Q159 178 154 192 L146 190 Q151 174 152 152 Q155 120 151 92 Q147 66 146 44" fill="#180e04" />
      {/* Hair top */}
      <path d="M110 28 Q110 6 130 4 Q150 6 150 28 Q144 12 130 10 Q116 12 110 28Z" fill="#180e04" />
      <path d="M110 22 Q109 8 116 5 Q122 2 130 2 Q138 2 144 5 Q151 8 150 22" fill="#180e04" />
      {/* Hair highlights */}
      <path d="M100 62 Q98 92 100 124" stroke="rgba(55,32,12,0.35)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M160 62 Q162 92 160 124" stroke="rgba(55,32,12,0.35)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Left ear */}
      <ellipse cx="108" cy="50" rx="4" ry="5.5" fill="#caa070" />
      <circle cx="108" cy="56" r="2.8" fill="none" stroke="rgba(196,163,90,0.9)" strokeWidth="1.5" />
      {/* Right ear */}
      <ellipse cx="152" cy="50" rx="4" ry="5.5" fill="#caa070" />
      <circle cx="152" cy="56" r="2.8" fill="none" stroke="rgba(196,163,90,0.9)" strokeWidth="1.5" />
      {/* Left brow — arched, thin */}
      <path d="M113 32 Q121 27 129 30" stroke="#2a1408" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Right brow */}
      <path d="M131 30 Q139 27 147 32" stroke="#2a1408" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Left eye */}
      <ellipse cx="121" cy="41" rx="9" ry="6" fill="white" />
      <circle cx="121" cy="41" r="5" fill="#5a3820" />
      <circle cx="121" cy="41" r="2.5" fill="#100600" />
      <circle cx="122.5" cy="39.5" r="1.2" fill="white" opacity="0.9" />
      <path d="M112 38 Q121 32 130 38" stroke="#100600" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="113" y1="38" x2="111" y2="33" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="117" y1="35" x2="116" y2="30" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="121" y1="33" x2="121" y2="27" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="125" y1="35" x2="126" y2="30" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="129" y1="38" x2="131" y2="33" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <path d="M112 46 Q121 50 130 46" stroke="rgba(100,60,20,0.28)" strokeWidth="0.7" fill="none" />
      {/* Right eye */}
      <ellipse cx="139" cy="41" rx="9" ry="6" fill="white" />
      <circle cx="139" cy="41" r="5" fill="#5a3820" />
      <circle cx="139" cy="41" r="2.5" fill="#100600" />
      <circle cx="140.5" cy="39.5" r="1.2" fill="white" opacity="0.9" />
      <path d="M130 38 Q139 32 148 38" stroke="#100600" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="131" y1="38" x2="129" y2="33" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="135" y1="35" x2="134" y2="30" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="139" y1="33" x2="139" y2="27" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="143" y1="35" x2="144" y2="30" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <line x1="147" y1="38" x2="149" y2="33" stroke="#100600" strokeWidth="1" strokeLinecap="round" />
      <path d="M130 46 Q139 50 148 46" stroke="rgba(100,60,20,0.28)" strokeWidth="0.7" fill="none" />
      {/* Nose */}
      <path d="M130 43 L129 52" stroke="rgba(120,80,50,0.32)" strokeWidth="0.7" fill="none" strokeLinecap="round" />
      <ellipse cx="127.5" cy="53.5" rx="2" ry="1.2" fill="rgba(0,0,0,0.09)" />
      <ellipse cx="132.5" cy="53.5" rx="2" ry="1.2" fill="rgba(0,0,0,0.09)" />
      {/* Lips */}
      <path d="M121 60 Q126 56 130 57 Q134 56 139 60" fill="#c04868" />
      <path d="M121 60 Q126 65 130 66 Q134 65 139 60" fill="#d05878" />
      <path d="M125 62 Q130 60 135 62" stroke="rgba(255,200,210,0.35)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M121 60 Q130 57 139 60" stroke="#a03050" strokeWidth="0.5" fill="none" />
    </g>
  );
}

// ─── Male Model SVG ─────────────────────────────────────

function MaleModel({ garment, swatch }) {
  const fab = MALE_FABRICS[garment] || MALE_FABRICS.suit;
  const color = swatch || fab.base;
  const hiColor = swatch ? lighten(swatch, 0.15) : fab.hi;
  const midColor = swatch ? darken(swatch, 0.15) : fab.mid;
  const id = `m-${garment}`;

  return (
    <svg viewBox="0 0 260 580" fill="none" className="w-full h-full" style={{ maxHeight: "520px" }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={hiColor} /><stop offset="50%" stopColor={color} /><stop offset="100%" stopColor={midColor} />
        </linearGradient>
        <linearGradient id={`${id}-leg`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={midColor} /><stop offset="40%" stopColor={color} /><stop offset="100%" stopColor={midColor} />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-5%" width="140%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="rgba(0,0,0,0.6)" />
        </filter>
      </defs>

      <MaleFace />

      {garment === "suit" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M116 78 L123 68 L130 74 L137 68 L144 78" fill="rgba(240,238,232,0.95)" stroke="rgba(200,198,192,0.8)" strokeWidth="0.7" />
          <path d="M68 88 L58 280 L202 280 L192 88 Q160 78 130 76 Q100 78 68 88Z" fill={`url(#${id}-body)`} />
          <path d="M68 88 L58 280 L128 280 L128 88 Q98 82 68 88Z" fill={midColor} opacity="0.6" />
          <path d="M132 88 L132 280 L202 280 L192 88 Q162 82 132 88Z" fill={midColor} opacity="0.4" />
          <line x1="130" y1="88" x2="130" y2="280" stroke={fab.seam} strokeWidth="0.8" />
          <path d="M116 78 L96 108 L116 132 L130 88Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M144 78 L164 108 L144 132 L130 88Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M102 76 L116 78 L130 88 L144 78 L158 76 Q130 64 102 76Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M68 88 L50 230 Q48 242 55 244 L70 246 Q78 244 80 232 L82 140" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <path d="M192 88 L210 230 Q212 242 205 244 L190 246 Q182 244 180 232 L178 140" fill={`url(#${id}-body)`} stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
          <path d="M48 234 Q52 244 62 244 Q72 244 78 236" stroke={fab.seam} strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M182 236 Q188 244 198 244 Q208 244 212 234" stroke={fab.seam} strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M50 230 Q54 240 62 240 Q70 240 74 232" stroke="rgba(240,238,232,0.5)" strokeWidth="1.2" fill="none" />
          <path d="M186 232 Q190 240 198 240 Q206 240 210 230" stroke="rgba(240,238,232,0.5)" strokeWidth="1.2" fill="none" />
          {[165, 195, 228, 260].map(y => (<g key={y}><circle cx="130" cy={y} r="4" fill="rgba(196,163,90,0.55)" stroke="rgba(196,163,90,0.35)" strokeWidth="0.7" /><circle cx="130" cy={y} r="1.8" fill="rgba(196,163,90,0.25)" /></g>))}
          <rect x="78" y="126" width="30" height="22" rx="2" fill="rgba(0,0,0,0.18)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M83 126 Q88 118 93 126" fill="rgba(196,163,90,0.5)" stroke="rgba(196,163,90,0.6)" strokeWidth="0.5" />
          <rect x="152" y="128" width="28" height="18" rx="2" fill="rgba(0,0,0,0.14)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M74 242 L108 238 L108 246 L74 250Z" fill="rgba(0,0,0,0.2)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M152 238 L186 242 L186 250 L152 246Z" fill="rgba(0,0,0,0.2)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M58 276 Q130 272 202 276" stroke={fab.seam} strokeWidth="1" fill="none" />
          <path d="M68 276 L192 276 L196 292 L64 292Z" fill={color} stroke={fab.seam} strokeWidth="0.7" />
          <rect x="80" y="284" width="100" height="7" rx="1" fill="rgba(30,20,10,0.8)" stroke="rgba(196,163,90,0.4)" strokeWidth="0.7" />
          <rect x="126" y="284" width="8" height="7" rx="1" fill="rgba(196,163,90,0.6)" />
          <path d="M64 292 L58 480 Q58 492 68 494 L102 494 Q112 492 114 480 L118 292Z" fill={`url(#${id}-leg)`} />
          <path d="M142 292 L146 480 Q148 492 158 494 L192 494 Q202 492 202 480 L196 292Z" fill={`url(#${id}-leg)`} />
          <line x1="88" y1="292" x2="84" y2="490" stroke={fab.seam} strokeWidth="0.7" />
          <line x1="172" y1="292" x2="176" y2="490" stroke={fab.seam} strokeWidth="0.7" />
          <ellipse cx="82" cy="500" rx="26" ry="9" fill="#141010" />
          <path d="M56 496 Q58 506 82 508 Q106 506 108 496" fill="#141010" />
          <path d="M56 496 Q58 492 82 492 Q106 492 108 496" fill="#1e1818" />
          <ellipse cx="178" cy="500" rx="26" ry="9" fill="#141010" />
          <path d="M152 496 Q154 506 178 508 Q202 506 204 496" fill="#141010" />
          <path d="M152 496 Q154 492 178 492 Q202 492 204 496" fill="#1e1818" />
          <path d="M60 494 Q66 490 78 492" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          <path d="M156 494 Q162 490 174 492" stroke="rgba(255,255,255,0.12)" strokeWidth="0.8" fill="none" strokeLinecap="round" />
          {/* LEFT HAND */}
          <path d="M46 244 Q44 256 48 264 Q54 270 62 268 Q68 264 70 254 Q70 246 66 244Z" fill="#c0906a"/>
          <line x1="50" y1="264" x2="48" y2="280" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="56" y1="266" x2="55" y2="283" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="62" y1="266" x2="62" y2="281" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="68" y1="264" x2="69" y2="278" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M46 250 Q38 248 36 254 Q36 260 42 262 Q47 262 47 256" fill="#c0906a"/>
          {/* RIGHT HAND */}
          <path d="M190 244 Q190 254 190 264 Q192 270 200 270 Q206 266 214 254 Q216 246 214 244Z" fill="#c0906a"/>
          <line x1="192" y1="264" x2="190" y2="280" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="198" y1="266" x2="198" y2="281" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="204" y1="266" x2="205" y2="283" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="210" y1="264" x2="212" y2="278" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <path d="M214 250 Q222 248 224 254 Q224 260 218 262 Q213 262 213 256" fill="#c0906a"/>
        </g>
      )}

      {garment === "jacket" && (
        <g filter={`url(#${id}-shadow)`}>
          {/* Shirt collar */}
          <path d="M117 80 L123 67 L130 74 L137 67 L143 80" fill="rgba(248,246,240,0.96)" stroke="rgba(200,198,190,0.7)" strokeWidth="0.7"/>
          {/* Shirt placket at V opening */}
          <path d="M117 80 L130 102 L143 80 Q136 92 130 92 Q124 92 117 80Z" fill="rgba(248,246,240,0.9)"/>
          {/* Jacket body — structured shape */}
          <path d="M76 92 L60 270 L200 270 L184 92 Q158 79 130 77 Q102 79 76 92Z" fill={`url(#${id}-body)`}/>
          {/* Left body panel shadow */}
          <path d="M76 92 L60 270 L128 270 L128 92 Q102 83 76 92Z" fill={midColor} opacity="0.52"/>
          {/* Right body panel shadow */}
          <path d="M132 92 L132 270 L200 270 L184 92 Q160 83 132 92Z" fill={midColor} opacity="0.35"/>
          {/* Center seam */}
          <line x1="130" y1="96" x2="130" y2="270" stroke={fab.seam} strokeWidth="0.8"/>
          {/* Shoulder seams */}
          <path d="M76 92 L94 83" stroke={fab.seam} strokeWidth="0.9"/>
          <path d="M184 92 L166 83" stroke={fab.seam} strokeWidth="0.9"/>
          {/* Left lapel — wide, realistic roll */}
          <path d="M117 80 L92 114 L114 142 L130 96Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7"/>
          <path d="M117 80 L116 142" stroke={fab.seam} strokeWidth="0.45" opacity="0.6"/>
          {/* Right lapel */}
          <path d="M143 80 L168 114 L146 142 L130 96Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7"/>
          <path d="M143 80 L144 142" stroke={fab.seam} strokeWidth="0.45" opacity="0.6"/>
          {/* Collar */}
          <path d="M103 76 L117 80 L130 96 L143 80 L157 76 Q130 62 103 76Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7"/>
          {/* Lapel notch */}
          <path d="M114 96 L102 114 L116 106Z" fill={color}/>
          <path d="M146 96 L158 114 L144 106Z" fill={color}/>
          {/* Tie */}
          <path d="M127 92 L124 164 L130 174 L136 164 L133 92 Q130 103 127 92Z" fill="#7a1820" opacity="0.9"/>
          <path d="M128 94 L126 106 L130 114 L134 106 L132 94" fill="#5a1018" opacity="0.55"/>
          <path d="M128 164 L130 174 L132 164" stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" fill="none"/>
          {/* Sleeves */}
          <path d="M76 92 L52 234 Q50 246 58 248 L74 250 Q82 248 84 236 L88 144" fill={`url(#${id}-body)`}/>
          <path d="M184 92 L208 234 Q210 246 202 248 L186 250 Q178 248 176 236 L172 144" fill={`url(#${id}-body)`}/>
          {/* Cuffs */}
          <path d="M48 234 Q52 248 62 248 Q72 248 78 236" stroke={fab.seam} strokeWidth="1.7" fill="none" strokeLinecap="round"/>
          <path d="M180 236 Q184 248 194 248 Q204 248 210 234" stroke={fab.seam} strokeWidth="1.7" fill="none" strokeLinecap="round"/>
          {/* Shirt peek at cuffs */}
          <path d="M50 232 Q54 244 62 244 Q70 244 76 234" stroke="rgba(248,246,240,0.55)" strokeWidth="1.2" fill="none"/>
          <path d="M182 234 Q186 244 194 244 Q202 244 208 232" stroke="rgba(248,246,240,0.55)" strokeWidth="1.2" fill="none"/>
          {/* 2-button closure */}
          {[174, 216].map(y => (<g key={y}><circle cx="130" cy={y} r="4.5" fill="rgba(196,163,90,0.58)" stroke="rgba(196,163,90,0.35)" strokeWidth="0.7"/><circle cx="130" cy={y} r="2" fill="rgba(196,163,90,0.22)"/></g>))}
          {/* Breast pocket + pocket square */}
          <rect x="80" y="128" width="28" height="20" rx="2" fill="rgba(0,0,0,0.16)" stroke={fab.seam} strokeWidth="0.6"/>
          <path d="M83 128 Q87 119 91 128" fill="rgba(248,246,240,0.75)" stroke="rgba(220,218,212,0.5)" strokeWidth="0.4"/>
          {/* Right chest pocket */}
          <rect x="152" y="130" width="26" height="17" rx="2" fill="rgba(0,0,0,0.12)" stroke={fab.seam} strokeWidth="0.55"/>
          {/* Side pockets with flaps */}
          <path d="M74 234 L108 230 L108 238 L74 242Z" fill="rgba(0,0,0,0.18)" stroke={fab.seam} strokeWidth="0.6"/>
          <path d="M74 230 Q91 224 108 230" stroke={fab.seam} strokeWidth="0.7" fill="none"/>
          <path d="M152 230 L186 234 L186 242 L152 238Z" fill="rgba(0,0,0,0.18)" stroke={fab.seam} strokeWidth="0.6"/>
          <path d="M152 230 Q169 224 186 230" stroke={fab.seam} strokeWidth="0.7" fill="none"/>
          {/* Jacket hem */}
          <path d="M60 266 Q130 262 200 266" stroke={fab.seam} strokeWidth="1" fill="none"/>
          {/* Trousers */}
          <path d="M70 268 L190 268 L194 284 L66 284Z" fill="#0e0e14"/>
          <rect x="82" y="276" width="96" height="7" rx="1" fill="#080808" stroke="rgba(255,255,255,0.1)" strokeWidth="0.6"/>
          <path d="M66 284 L60 480 Q60 492 70 494 L104 494 Q114 492 116 480 L120 284Z" fill="#141420"/>
          <path d="M140 284 L144 480 Q146 492 156 494 L190 494 Q200 492 200 480 L194 284Z" fill="#141420"/>
          <line x1="86" y1="284" x2="82" y2="490" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7"/>
          <line x1="174" y1="284" x2="178" y2="490" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7"/>
          {/* Oxford shoes */}
          <ellipse cx="82" cy="500" rx="26" ry="9" fill="#100c0c"/>
          <path d="M56 496 Q58 506 82 508 Q106 506 108 496" fill="#100c0c"/>
          <path d="M56 496 Q58 492 82 492 Q106 492 108 496" fill="#1a1414"/>
          <path d="M60 494 Q68 490 80 492" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" fill="none"/>
          <ellipse cx="178" cy="500" rx="26" ry="9" fill="#100c0c"/>
          <path d="M152 496 Q154 506 178 508 Q202 506 204 496" fill="#100c0c"/>
          <path d="M152 496 Q154 492 178 492 Q202 492 204 496" fill="#1a1414"/>
          <path d="M156 494 Q164 490 176 492" stroke="rgba(255,255,255,0.1)" strokeWidth="0.7" fill="none"/>
          {/* LEFT HAND */}
          <path d="M48 248 Q46 260 50 268 Q56 274 64 272 Q70 268 72 258 Q72 250 68 248Z" fill="#c0906a"/>
          <line x1="52" y1="268" x2="50" y2="284" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="58" y1="270" x2="57" y2="287" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="64" y1="270" x2="64" y2="285" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="70" y1="268" x2="71" y2="282" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M48 254 Q40 252 38 258 Q38 264 44 266 Q49 266 49 260" fill="#c0906a"/>
          <path d="M52 268 Q58 266 64 268 Q67 268 70 268" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none"/>
          {/* RIGHT HAND */}
          <path d="M188 248 Q188 258 188 268 Q190 274 198 274 Q204 270 212 258 Q214 250 212 248Z" fill="#c0906a"/>
          <line x1="190" y1="268" x2="188" y2="284" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="196" y1="270" x2="196" y2="285" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="202" y1="270" x2="203" y2="287" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="208" y1="268" x2="210" y2="282" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <path d="M212 254 Q220 252 222 258 Q222 264 216 266 Q211 266 211 260" fill="#c0906a"/>
          <path d="M190 268 Q196 266 202 268 Q206 268 208 268" stroke="rgba(0,0,0,0.08)" strokeWidth="0.8" fill="none"/>
        </g>
      )}

      {garment === "shirt" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M112 82 L120 68 L130 76 L140 68 L148 82 L138 88 L130 82 L122 88Z" fill={color} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M72 92 L64 274 L196 274 L188 92 Q160 82 130 80 Q100 82 72 92Z" fill={color} />
          <path d="M72 92 L64 274 L128 274 L128 92 Q100 86 72 92Z" fill={midColor} opacity="0.5" />
          <rect x="124" y="88" width="12" height="186" rx="0" fill={hiColor} stroke={fab.seam} strokeWidth="0.5" />
          {[110, 136, 162, 188, 220, 252].map(y => (<circle key={y} cx="130" cy={y} r="3" fill="rgba(180,178,172,0.6)" stroke="rgba(160,158,152,0.4)" strokeWidth="0.5" />))}
          <path d="M72 92 L52 232 Q50 244 58 246 L72 248 Q80 246 82 234 L84 142" fill={color} />
          <path d="M188 92 L208 232 Q210 244 202 246 L188 248 Q180 246 178 234 L176 142" fill={color} />
          <path d="M50 232 L54 248 Q62 252 72 248 Q80 244 82 232" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M178 232 L180 248 Q188 252 198 248 Q206 244 208 232" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          <rect x="76" y="122" width="28" height="22" rx="1" fill={midColor} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M70 272 L190 272 L194 288 L66 288Z" fill="#141820" />
          <rect x="82" y="280" width="96" height="7" rx="1" fill="#0a0c14" stroke="rgba(255,255,255,0.08)" strokeWidth="0.6" />
          <path d="M64 288 L58 480 Q58 492 68 494 L104 494 Q114 492 116 480 L120 288Z" fill="#141820" />
          <path d="M140 288 L144 480 Q146 492 156 494 L190 494 Q200 492 200 480 L196 288Z" fill="#141820" />
          <ellipse cx="82" cy="500" rx="26" ry="9" fill="#0e0e12" />
          <path d="M56 496 Q58 506 82 508 Q106 506 108 496" fill="#0e0e12" />
          <path d="M56 496 Q58 492 82 492 Q106 492 108 496" fill="#181820" />
          <ellipse cx="178" cy="500" rx="26" ry="9" fill="#0e0e12" />
          <path d="M152 496 Q154 506 178 508 Q202 506 204 496" fill="#0e0e12" />
          <path d="M152 496 Q154 492 178 492 Q202 492 204 496" fill="#181820" />
          {/* LEFT HAND */}
          <path d="M48 248 Q46 260 50 268 Q56 274 64 272 Q70 268 72 258 Q72 250 68 248Z" fill="#c0906a"/>
          <line x1="52" y1="268" x2="50" y2="284" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="58" y1="270" x2="57" y2="287" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="64" y1="270" x2="64" y2="285" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="70" y1="268" x2="71" y2="282" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M48 254 Q40 252 38 258 Q38 264 44 266 Q49 266 49 260" fill="#c0906a"/>
          {/* RIGHT HAND */}
          <path d="M186 248 Q186 258 186 268 Q188 274 196 274 Q202 270 210 258 Q212 250 210 248Z" fill="#c0906a"/>
          <line x1="188" y1="268" x2="186" y2="284" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="194" y1="270" x2="194" y2="285" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="200" y1="270" x2="201" y2="287" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="206" y1="268" x2="208" y2="282" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <path d="M210 254 Q218 252 220 258 Q220 264 214 266 Q209 266 209 260" fill="#c0906a"/>
        </g>
      )}

      {garment === "casual" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M66 90 L54 276 L206 276 L194 90 Q162 78 130 76 Q98 78 66 90Z" fill={color} />
          <path d="M66 90 L54 276 L128 276 L128 90 Q96 82 66 90Z" fill={midColor} opacity="0.5" />
          <path d="M98 80 Q100 56 130 54 Q160 56 162 80 L148 82 L130 76 L112 82Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M122 80 L118 104" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeLinecap="round" />
          <path d="M138 80 L142 104" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeLinecap="round" />
          <path d="M92 200 Q130 196 168 200 L168 238 Q130 242 92 238Z" fill={midColor} stroke={fab.seam} strokeWidth="0.8" />
          <line x1="130" y1="200" x2="130" y2="238" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M66 90 L44 234 Q42 246 50 248 L66 250 Q74 248 76 236 L78 142" fill={color} />
          <path d="M194 90 L216 234 Q218 246 210 248 L194 250 Q186 248 184 236 L182 142" fill={color} />
          <path d="M42 230 L46 250 Q56 256 68 250 Q78 244 78 232" fill={midColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M182 232 L184 250 Q192 256 204 250 Q214 244 216 230" fill={midColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M54 268 L206 268 L206 278 Q130 282 54 278Z" fill={midColor} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M70 278 L190 278 L194 296 L66 296Z" fill={hiColor} />
          <rect x="102" y="282" width="56" height="8" rx="3" fill={color} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M64 296 L56 486 Q56 498 66 500 L100 500 Q110 498 112 486 L116 296Z" fill={color} />
          <path d="M144 296 L148 486 Q150 498 160 500 L194 500 Q204 498 204 486 L196 296Z" fill={color} />
          <path d="M50 498 Q52 510 82 512 Q112 510 114 498" fill="#e8e4dc" />
          <path d="M50 498 Q52 494 82 492 Q112 494 114 498" fill="#f0ece4" />
          <path d="M148 498 Q150 510 178 512 Q208 510 210 498" fill="#e8e4dc" />
          <path d="M148 498 Q150 494 178 492 Q208 494 210 498" fill="#f0ece4" />
          <path d="M56 500 Q70 494 90 498" stroke="rgba(196,163,90,0.6)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M154 500 Q168 494 188 498" stroke="rgba(196,163,90,0.6)" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          {/* LEFT HAND — casual, relaxed */}
          <path d="M40 250 Q38 262 42 270 Q48 276 56 274 Q62 270 64 260 Q64 252 60 250Z" fill="#c0906a"/>
          <line x1="44" y1="270" x2="42" y2="286" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="50" y1="272" x2="49" y2="289" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="56" y1="272" x2="56" y2="287" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="62" y1="270" x2="63" y2="284" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M40 256 Q32 254 30 260 Q30 266 36 268 Q41 268 41 262" fill="#c0906a"/>
          {/* RIGHT HAND */}
          <path d="M196 250 Q196 260 196 270 Q198 276 206 276 Q212 272 220 260 Q222 252 220 250Z" fill="#c0906a"/>
          <line x1="198" y1="270" x2="196" y2="286" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="204" y1="272" x2="204" y2="287" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="210" y1="272" x2="211" y2="289" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="216" y1="270" x2="218" y2="284" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <path d="M220 256 Q228 254 230 260 Q230 266 224 268 Q219 268 219 262" fill="#c0906a"/>
        </g>
      )}

      {garment === "coat" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M118 80 L125 70 L130 75 L135 70 L142 80" fill="rgba(240,238,232,0.9)" />
          <path d="M62 86 L50 430 L210 430 L198 86 Q164 74 130 72 Q96 74 62 86Z" fill={`url(#${id}-body)`} />
          <path d="M62 86 L50 430 L126 430 L126 86 Q94 78 62 86Z" fill={midColor} opacity="0.55" />
          <line x1="130" y1="86" x2="130" y2="430" stroke={fab.seam} strokeWidth="0.8" />
          <path d="M114 78 L86 116 L112 148 L130 90Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M146 78 L174 116 L148 148 L130 90Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M96 74 L114 78 L130 90 L146 78 L164 74 Q130 60 96 74Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M62 86 L40 248 Q38 262 46 265 L62 268 Q72 265 74 250 L78 148" fill={`url(#${id}-body)`} />
          <path d="M198 86 L220 248 Q222 262 214 265 L198 268 Q188 265 186 250 L182 148" fill={`url(#${id}-body)`} />
          <path d="M38 248 L42 268 Q52 274 64 268 Q74 262 76 248" fill={hiColor} stroke={fab.seam} strokeWidth="0.9" />
          <path d="M184 248 L186 268 Q194 274 206 268 Q216 262 222 248" fill={hiColor} stroke={fab.seam} strokeWidth="0.9" />
          {[176, 214, 254, 294, 334].map(y => (<g key={`bl-${y}`}><circle cx="116" cy={y} r="4.5" fill="rgba(196,163,90,0.55)" stroke="rgba(196,163,90,0.35)" strokeWidth="0.7" /><circle cx="116" cy={y} r="2" fill="rgba(196,163,90,0.25)" /></g>))}
          {[176, 214, 254, 294, 334].map(y => (<g key={`br-${y}`}><circle cx="144" cy={y} r="4.5" fill="rgba(196,163,90,0.55)" stroke="rgba(196,163,90,0.35)" strokeWidth="0.7" /><circle cx="144" cy={y} r="2" fill="rgba(196,163,90,0.25)" /></g>))}
          <path d="M68 300 L100 296 L100 308 L68 312Z" fill="rgba(0,0,0,0.18)" stroke={fab.seam} strokeWidth="0.7" />
          <path d="M160 296 L192 300 L192 312 L160 308Z" fill="rgba(0,0,0,0.18)" stroke={fab.seam} strokeWidth="0.7" />
          <path d="M50 424 Q130 420 210 424" stroke={fab.seam} strokeWidth="1.2" fill="none" />
          <path d="M74 428 L126 428 L124 490 Q110 500 96 494 Q64 490 64 480Z" fill="#141014" />
          <path d="M134 428 L186 428 L196 480 Q196 490 184 494 Q168 498 150 500 Q136 498 136 490Z" fill="#141014" />
          <ellipse cx="88" cy="504" rx="24" ry="8" fill="#0e0a0a" />
          <path d="M64 500 Q66 510 88 512 Q110 510 112 500" fill="#0e0a0a" />
          <ellipse cx="172" cy="504" rx="24" ry="8" fill="#0e0a0a" />
          <path d="M148 500 Q150 510 172 512 Q194 510 196 500" fill="#0e0a0a" />
          {/* LEFT HAND — coat, gloved look */}
          <path d="M36 268 Q34 280 38 288 Q44 294 52 292 Q58 288 60 278 Q60 270 56 268Z" fill="#c0906a"/>
          <line x1="40" y1="288" x2="38" y2="304" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="46" y1="290" x2="45" y2="307" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="52" y1="290" x2="52" y2="305" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="58" y1="288" x2="59" y2="302" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <path d="M36 274 Q28 272 26 278 Q26 284 32 286 Q37 286 37 280" fill="#c0906a"/>
          {/* RIGHT HAND */}
          <path d="M200 268 Q200 278 200 288 Q202 294 210 294 Q216 290 224 278 Q226 270 224 268Z" fill="#c0906a"/>
          <line x1="202" y1="288" x2="200" y2="304" stroke="#c0906a" strokeWidth="3.5" strokeLinecap="round"/>
          <line x1="208" y1="290" x2="208" y2="305" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <line x1="214" y1="290" x2="215" y2="307" stroke="#c0906a" strokeWidth="4.5" strokeLinecap="round"/>
          <line x1="220" y1="288" x2="222" y2="302" stroke="#c0906a" strokeWidth="4" strokeLinecap="round"/>
          <path d="M224 274 Q232 272 234 278 Q234 284 228 286 Q223 286 223 280" fill="#c0906a"/>
        </g>
      )}

      {/* Neck visible above collar — renders on top of all garments */}
      <path d="M121 62 L120 82 Q125 89 130 89 Q135 89 140 82 L139 62 Q134 68 130 68 Q126 68 121 62Z" fill="#c09070" />
      <ellipse cx="130" cy="530" rx="72" ry="10" fill="rgba(0,0,0,0.4)" />
    </svg>
  );
}

// ─── Female Model SVG ────────────────────────────────────

function FemaleModel({ garment, swatch }) {
  const fab = FEMALE_FABRICS[garment] || FEMALE_FABRICS.evening;
  const color = swatch || fab.base;
  const hiColor = swatch ? lighten(swatch, 0.15) : fab.hi;
  const midColor = swatch ? darken(swatch, 0.15) : fab.mid;
  const id = `f-${garment}`;

  return (
    <svg viewBox="0 0 260 580" fill="none" className="w-full h-full" style={{ maxHeight: "520px" }} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={hiColor} /><stop offset="50%" stopColor={color} /><stop offset="100%" stopColor={midColor} />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-20%" y="-5%" width="140%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="rgba(0,0,0,0.55)" />
        </filter>
      </defs>

      <FemaleFace />

      {/* ── Evening Gown ── */}
      {garment === "evening" && (
        <g filter={`url(#${id}-shadow)`}>
          {/* Bare arms — rendered before bodice so bodice edge overlaps shoulder */}
          <path d="M76 100 Q65 170 67 234 Q68 244 76 246 Q84 246 85 236 Q87 170 86 100Z" fill="#d4aa80" />
          <path d="M174 100 Q173 170 175 236 Q176 246 184 246 Q192 246 193 234 Q195 170 184 100Z" fill="#d4aa80" />
          {/* Arm shadow/shading */}
          <path d="M76 100 Q67 155 68 220" stroke="rgba(0,0,0,0.07)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M184 100 Q193 155 192 220" stroke="rgba(0,0,0,0.07)" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Spaghetti straps */}
          <path d="M114 78 L111 100" stroke={color} strokeWidth="7" strokeLinecap="round" />
          <path d="M146 78 L149 100" stroke={color} strokeWidth="7" strokeLinecap="round" />
          {/* Bodice fitted */}
          <path d="M82 100 Q78 178 80 238 Q104 248 130 250 Q156 248 180 238 Q182 178 178 100 Q154 91 130 89 Q106 91 82 100Z" fill={`url(#${id}-body)`} />
          <path d="M82 100 Q76 178 80 238 Q104 248 128 250 L128 100 Q104 93 82 100Z" fill={midColor} opacity="0.48" />
          <path d="M82 100 Q130 96 178 100" stroke={fab.seam} strokeWidth="0.7" fill="none" />
          <path d="M80 194 Q130 188 180 194" stroke={fab.seam} strokeWidth="0.7" fill="none" />
          {/* Waist ribbon */}
          <rect x="82" y="196" width="96" height="9" rx="2" fill="rgba(196,163,90,0.14)" stroke="rgba(196,163,90,0.28)" strokeWidth="0.6" />
          {/* Full skirt */}
          <path d="M80 238 Q50 316 32 500 L228 500 Q210 316 180 238 Q154 248 130 250 Q106 248 80 238Z" fill={`url(#${id}-body)`} />
          <path d="M130 250 L106 500" stroke={fab.seam} strokeWidth="0.5" opacity="0.42" />
          <path d="M130 250 L154 500" stroke={fab.seam} strokeWidth="0.5" opacity="0.42" />
          <path d="M118 242 L74 500" stroke={fab.seam} strokeWidth="0.4" opacity="0.26" />
          <path d="M142 242 L186 500" stroke={fab.seam} strokeWidth="0.4" opacity="0.26" />
          <path d="M100 238 L50 500" stroke={fab.seam} strokeWidth="0.35" opacity="0.16" />
          <path d="M160 238 L210 500" stroke={fab.seam} strokeWidth="0.35" opacity="0.16" />
          {/* Satin sheen */}
          <path d="M104 240 Q94 320 84 450" stroke="rgba(255,255,255,0.055)" strokeWidth="22" fill="none" strokeLinecap="round" />
          <path d="M32 498 Q130 494 228 498" stroke={fab.seam} strokeWidth="1.2" fill="none" />
          {/* Hands — evening gown */}
          <path d="M69 242 Q65 247 64 255 Q66 261 72 261 Q77 261 78 255 Q79 247 74 242Z" fill="#cca878" />
          <line x1="67" y1="247" x2="65" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="71" y1="246" x2="70" y2="260" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="75" y1="246" x2="75" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M64 251 Q60 249 60 253 Q60 257 64 257" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.7" />
          <path d="M191 242 Q195 247 196 255 Q194 261 188 261 Q183 261 182 255 Q181 247 186 242Z" fill="#cca878" />
          <line x1="193" y1="247" x2="195" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="189" y1="246" x2="190" y2="260" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="185" y1="246" x2="185" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M196 251 Q200 249 200 253 Q200 257 196 257" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.7" />
          <ellipse cx="130" cy="524" rx="94" ry="10" fill="rgba(0,0,0,0.35)" />
        </g>
      )}

      {/* ── Power Blazer ── */}
      {garment === "blazer" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M119 80 L125 70 L130 75 L135 70 L141 80" fill="rgba(240,238,232,0.9)" />
          <path d="M78 92 L70 270 L190 270 L182 92 Q156 80 130 78 Q104 80 78 92Z" fill={`url(#${id}-body)`} />
          <path d="M78 92 L70 270 L128 270 L128 92 Q102 84 78 92Z" fill={midColor} opacity="0.5" />
          <line x1="130" y1="92" x2="130" y2="270" stroke={fab.seam} strokeWidth="0.8" />
          <path d="M119 80 L100 112 L118 136 L130 94Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M141 80 L160 112 L142 136 L130 94Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.6" />
          <path d="M106 78 L119 80 L130 94 L141 80 L154 78 Q130 66 106 78Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M78 92 L58 230 Q56 242 64 244 L78 246 Q86 244 88 232 L90 144" fill={`url(#${id}-body)`} />
          <path d="M182 92 L202 230 Q204 242 196 244 L182 246 Q174 244 172 232 L170 144" fill={`url(#${id}-body)`} />
          <path d="M54 230 Q58 244 68 244 Q78 244 82 232" stroke={fab.seam} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M168 232 Q172 244 182 244 Q192 244 206 230" stroke={fab.seam} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="130" cy="198" r="4.5" fill="rgba(196,163,90,0.6)" stroke="rgba(196,163,90,0.35)" strokeWidth="0.7" />
          <circle cx="130" cy="198" r="2" fill="rgba(196,163,90,0.25)" />
          <rect x="82" y="126" width="28" height="20" rx="2" fill="rgba(0,0,0,0.16)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M70 266 Q130 262 190 266" stroke={fab.seam} strokeWidth="1" fill="none" />
          {/* Wide-leg trousers */}
          <path d="M70 268 L190 268 L196 286 L64 286Z" fill={darken(color, 0.1) || "#0e0e14"} />
          <rect x="84" y="276" width="92" height="8" rx="2" fill="rgba(10,10,20,0.8)" stroke="rgba(255,255,255,0.08)" strokeWidth="0.5" />
          <path d="M64 286 L48 490 L130 490 L122 286Z" fill={darken(color, 0.08) || "#141420"} />
          <path d="M138 286 L138 490 L212 490 L196 286Z" fill={darken(color, 0.08) || "#141420"} />
          <line x1="88" y1="286" x2="80" y2="488" stroke={fab.seam} strokeWidth="0.6" opacity="0.5" />
          <line x1="174" y1="286" x2="182" y2="488" stroke={fab.seam} strokeWidth="0.6" opacity="0.5" />
          <ellipse cx="84" cy="498" rx="22" ry="8" fill="#0e0e12" />
          <path d="M62 494 Q64 504 84 506 Q104 504 106 494" fill="#0e0e12" />
          <path d="M62 494 Q64 490 84 488 Q104 490 106 494" fill="#181820" />
          <rect x="80" y="504" width="8" height="14" rx="2" fill="#0a0a10" />
          <ellipse cx="176" cy="498" rx="22" ry="8" fill="#0e0e12" />
          <path d="M154 494 Q156 504 176 506 Q196 504 198 494" fill="#0e0e12" />
          <path d="M154 494 Q156 490 176 488 Q196 490 198 494" fill="#181820" />
          <rect x="172" y="504" width="8" height="14" rx="2" fill="#0a0a10" />
          {/* Female hands — blazer */}
          {/* Left hand */}
          <path d="M60 240 Q56 244 54 252 Q56 258 62 258 Q66 258 68 252 Q68 244 64 240Z" fill="#cca878" />
          <line x1="58" y1="244" x2="56" y2="256" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="62" y1="243" x2="61" y2="257" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="66" y1="243" x2="66" y2="256" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M54 248 Q50 246 50 250 Q50 254 54 254" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.8" />
          {/* Right hand */}
          <path d="M200 240 Q204 244 206 252 Q204 258 198 258 Q194 258 192 252 Q192 244 196 240Z" fill="#cca878" />
          <line x1="202" y1="244" x2="204" y2="256" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="198" y1="243" x2="199" y2="257" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="194" y1="243" x2="194" y2="256" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M206 248 Q210 246 210 250 Q210 254 206 254" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.8" />
          <ellipse cx="130" cy="524" rx="72" ry="9" fill="rgba(0,0,0,0.35)" />
        </g>
      )}

      {/* ── Mini Dress ── */}
      {garment === "mini" && (
        <g filter={`url(#${id}-shadow)`}>
          {/* Bare arms — rendered before dress body */}
          <path d="M74 100 Q62 185 63 312 Q64 322 72 324 Q80 324 82 314 Q84 186 84 100Z" fill="#d4aa80" />
          <path d="M176 100 Q176 186 178 314 Q180 324 188 324 Q196 324 197 312 Q198 185 186 100Z" fill="#d4aa80" />
          <path d="M74 100 Q63 180 64 290" stroke="rgba(0,0,0,0.07)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M186 100 Q197 180 196 290" stroke="rgba(0,0,0,0.07)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M112 78 L110 100" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <path d="M148 78 L150 100" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <path d="M80 100 Q76 198 78 330 Q104 340 130 342 Q156 340 182 330 Q184 198 180 100 Q154 90 130 88 Q106 90 80 100Z" fill={`url(#${id}-body)`} />
          <path d="M80 100 Q74 198 78 330 Q104 340 128 342 L128 100 Q102 92 80 100Z" fill={midColor} opacity="0.44" />
          <path d="M80 100 Q130 96 180 100" stroke={fab.seam} strokeWidth="0.7" fill="none" />
          <path d="M78 196 Q130 190 182 196" stroke={fab.seam} strokeWidth="0.65" fill="none" />
          <path d="M78 330 Q130 324 182 330" stroke={fab.seam} strokeWidth="1" fill="none" />
          {/* Bare legs */}
          <path d="M78 334 L66 492 Q70 502 84 502 Q98 502 100 492 L96 334Z" fill="#d4aa80" />
          <path d="M164 334 L160 492 Q162 502 176 502 Q190 502 194 492 L182 334Z" fill="#d4aa80" />
          <path d="M78 334 L66 480" stroke="rgba(0,0,0,0.07)" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M164 334 L160 480" stroke="rgba(0,0,0,0.07)" strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* Heeled shoes */}
          <ellipse cx="84" cy="502" rx="18" ry="7" fill="#141010" />
          <path d="M66 498 Q68 508 84 510 Q100 508 102 498" fill="#141010" />
          <path d="M66 498 Q68 494 84 492 Q100 494 102 498" fill="#1e1818" />
          <rect x="81" y="508" width="7" height="13" rx="2" fill="#0e0a0a" />
          <ellipse cx="176" cy="502" rx="18" ry="7" fill="#141010" />
          <path d="M158 498 Q160 508 176 510 Q192 508 194 498" fill="#141010" />
          <path d="M158 498 Q160 494 176 492 Q192 494 194 498" fill="#1e1818" />
          <rect x="173" y="508" width="7" height="13" rx="2" fill="#0e0a0a" />
          {/* Hands — mini dress */}
          <path d="M66 318 Q62 323 61 331 Q63 337 69 337 Q74 337 75 331 Q76 323 71 318Z" fill="#cca878" />
          <line x1="64" y1="323" x2="62" y2="335" stroke="rgba(0,0,0,0.08)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="68" y1="322" x2="67" y2="336" stroke="rgba(0,0,0,0.08)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="72" y1="322" x2="72" y2="335" stroke="rgba(0,0,0,0.08)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M61 326 Q57 324 57 328 Q57 332 61 332" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.7" />
          <path d="M194 318 Q198 323 199 331 Q197 337 191 337 Q186 337 185 331 Q184 323 189 318Z" fill="#cca878" />
          <line x1="196" y1="323" x2="198" y2="335" stroke="rgba(0,0,0,0.08)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="192" y1="322" x2="193" y2="336" stroke="rgba(0,0,0,0.08)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="188" y1="322" x2="188" y2="335" stroke="rgba(0,0,0,0.08)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M199 326 Q203 324 203 328 Q203 332 199 332" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.7" />
          <ellipse cx="130" cy="524" rx="72" ry="9" fill="rgba(0,0,0,0.35)" />
        </g>
      )}

      {/* ── Jumpsuit ── */}
      {garment === "jumpsuit" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M113 82 L130 108 L147 82" fill={color} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M76 92 L70 236 Q106 250 130 252 Q154 250 190 236 L184 92 Q156 80 130 78 Q104 80 76 92Z" fill={`url(#${id}-body)`} />
          <path d="M76 92 L70 236 Q106 250 128 252 L128 92 Q102 84 76 92Z" fill={midColor} opacity="0.44" />
          <path d="M76 92 L56 232 Q54 244 62 246 L76 248 Q84 246 86 234 L88 144" fill={`url(#${id}-body)`} />
          <path d="M184 92 L204 232 Q206 244 198 246 L184 248 Q176 246 174 234 L172 144" fill={`url(#${id}-body)`} />
          <path d="M52 232 Q56 246 66 246 Q76 246 80 234" stroke={fab.seam} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M170 234 Q174 246 184 246 Q194 246 208 232" stroke={fab.seam} strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* Belt */}
          <rect x="72" y="196" width="116" height="11" rx="2.5" fill="rgba(0,0,0,0.4)" stroke="rgba(196,163,90,0.45)" strokeWidth="0.7" />
          <rect x="125" y="196" width="10" height="11" rx="1.5" fill="rgba(196,163,90,0.65)" stroke="rgba(196,163,90,0.3)" strokeWidth="0.5" />
          {/* Wide legs */}
          <path d="M70 236 Q50 340 38 492 L120 492 L130 254 L140 492 L222 492 Q210 340 190 236 Q152 250 130 252 Q108 250 70 236Z" fill={`url(#${id}-body)`} />
          <line x1="82" y1="240" x2="58" y2="490" stroke={fab.seam} strokeWidth="0.55" opacity="0.5" />
          <line x1="178" y1="240" x2="202" y2="490" stroke={fab.seam} strokeWidth="0.55" opacity="0.5" />
          <path d="M38 480 L120 480 L120 494 Q79 498 38 494Z" fill={midColor} stroke={fab.seam} strokeWidth="0.5" />
          <path d="M140 480 L222 480 L222 494 Q181 498 140 494Z" fill={midColor} stroke={fab.seam} strokeWidth="0.5" />
          <ellipse cx="78" cy="500" rx="20" ry="7" fill="#c8a878" />
          <path d="M58 496 Q60 506 78 508 Q96 506 98 496" fill="#c8a878" />
          <path d="M58 496 Q60 492 78 490 Q96 492 98 496" fill="#d4b484" />
          <path d="M60 494 Q70 490 82 492" stroke="rgba(196,163,90,0.5)" strokeWidth="1" fill="none" strokeLinecap="round" />
          <ellipse cx="182" cy="500" rx="20" ry="7" fill="#c8a878" />
          <path d="M162 496 Q164 506 182 508 Q200 506 202 496" fill="#c8a878" />
          <path d="M162 496 Q164 492 182 490 Q200 492 202 496" fill="#d4b484" />
          <path d="M164 494 Q174 490 186 492" stroke="rgba(196,163,90,0.5)" strokeWidth="1" fill="none" strokeLinecap="round" />
          {/* Hands — jumpsuit */}
          <path d="M57 242 Q53 247 52 255 Q54 261 60 261 Q65 261 66 255 Q67 247 62 242Z" fill="#cca878" />
          <line x1="55" y1="247" x2="53" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="59" y1="246" x2="58" y2="260" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="63" y1="246" x2="63" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M52 250 Q48 248 48 252 Q48 256 52 256" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.7" />
          <path d="M203 242 Q207 247 208 255 Q206 261 200 261 Q195 261 194 255 Q193 247 198 242Z" fill="#cca878" />
          <line x1="205" y1="247" x2="207" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="201" y1="246" x2="202" y2="260" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="197" y1="246" x2="197" y2="259" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M208 250 Q212 248 212 252 Q212 256 208 256" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.7" />
          <ellipse cx="130" cy="524" rx="82" ry="10" fill="rgba(0,0,0,0.35)" />
        </g>
      )}

      {/* ── Trench Coat ── */}
      {garment === "trench" && (
        <g filter={`url(#${id}-shadow)`}>
          <path d="M121 80 L127 70 L130 74 L133 70 L139 80" fill="rgba(240,238,232,0.85)" />
          <path d="M72 90 L62 374 L198 374 L188 90 Q158 78 130 76 Q102 78 72 90Z" fill={`url(#${id}-body)`} />
          <path d="M72 90 L62 374 L128 374 L128 90 Q100 82 72 90Z" fill={midColor} opacity="0.44" />
          <line x1="130" y1="90" x2="130" y2="374" stroke={fab.seam} strokeWidth="0.7" />
          <path d="M119 80 L98 118 L117 144 L130 92Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M141 80 L162 118 L143 144 L130 92Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.7" />
          <path d="M104 76 L119 80 L130 92 L141 80 L156 76 Q130 62 104 76Z" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M72 90 L48 250 Q46 262 54 265 L70 268 Q80 265 82 252 L86 150" fill={`url(#${id}-body)`} />
          <path d="M188 90 L212 250 Q214 262 206 265 L190 268 Q180 265 178 252 L174 150" fill={`url(#${id}-body)`} />
          <path d="M44 250 L48 268 Q58 274 70 268 Q80 262 84 250" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          <path d="M174 250 L176 268 Q186 274 198 268 Q208 262 214 250" fill={hiColor} stroke={fab.seam} strokeWidth="0.8" />
          {/* Belt */}
          <rect x="70" y="210" width="120" height="11" rx="2" fill="rgba(60,40,15,0.55)" stroke="rgba(100,70,30,0.5)" strokeWidth="0.6" />
          <rect x="124" y="210" width="12" height="11" rx="1.5" fill="rgba(100,80,40,0.75)" stroke="rgba(196,163,90,0.4)" strokeWidth="0.5" />
          {[170, 202, 236, 270, 306, 342].map(y => (<g key={`bl-${y}`}><circle cx="118" cy={y} r="4" fill="rgba(196,163,90,0.5)" stroke="rgba(196,163,90,0.28)" strokeWidth="0.6" /><circle cx="118" cy={y} r="1.8" fill="rgba(196,163,90,0.2)" /></g>))}
          {[170, 202, 236, 270, 306, 342].map(y => (<g key={`br-${y}`}><circle cx="142" cy={y} r="4" fill="rgba(196,163,90,0.5)" stroke="rgba(196,163,90,0.28)" strokeWidth="0.6" /><circle cx="142" cy={y} r="1.8" fill="rgba(196,163,90,0.2)" /></g>))}
          <path d="M74 292 L104 288 L104 300 L74 304Z" fill="rgba(0,0,0,0.14)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M74 288 Q89 282 104 288" stroke={fab.seam} strokeWidth="0.7" fill="none" />
          <path d="M156 288 L186 292 L186 304 L156 300Z" fill="rgba(0,0,0,0.14)" stroke={fab.seam} strokeWidth="0.6" />
          <path d="M156 288 Q171 282 186 288" stroke={fab.seam} strokeWidth="0.7" fill="none" />
          <path d="M62 370 Q130 366 198 370" stroke={fab.seam} strokeWidth="1.2" fill="none" />
          {/* Legs below coat */}
          <path d="M78 372 L66 492 Q70 502 82 502 Q94 502 96 492 L90 372Z" fill="#d4aa80" />
          <path d="M170 372 L170 492 Q172 502 184 502 Q196 502 198 492 L182 372Z" fill="#d4aa80" />
          <ellipse cx="82" cy="504" rx="20" ry="7" fill="#141010" />
          <path d="M62 500 Q64 510 82 512 Q100 510 102 500" fill="#141010" />
          <path d="M62 500 Q64 496 82 494 Q100 496 102 500" fill="#1e1818" />
          <rect x="79" y="510" width="7" height="13" rx="2" fill="#0e0a0a" />
          <ellipse cx="182" cy="504" rx="20" ry="7" fill="#141010" />
          <path d="M162 500 Q164 510 182 512 Q200 510 202 500" fill="#141010" />
          <path d="M162 500 Q164 496 182 494 Q200 496 202 500" fill="#1e1818" />
          <rect x="179" y="510" width="7" height="13" rx="2" fill="#0e0a0a" />
          {/* Female hands — trench */}
          {/* Left hand */}
          <path d="M56 260 Q52 264 50 273 Q52 279 58 279 Q62 279 64 273 Q64 264 60 260Z" fill="#cca878" />
          <line x1="54" y1="264" x2="52" y2="277" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="58" y1="263" x2="57" y2="278" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="62" y1="263" x2="62" y2="276" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M50 268 Q46 266 46 271 Q46 275 50 275" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.8" />
          {/* Right hand */}
          <path d="M204 260 Q208 264 210 273 Q208 279 202 279 Q198 279 196 273 Q196 264 200 260Z" fill="#cca878" />
          <line x1="206" y1="264" x2="208" y2="277" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="202" y1="263" x2="203" y2="278" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="198" y1="263" x2="198" y2="276" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M210 268 Q214 266 214 271 Q214 275 210 275" fill="#cca878" stroke="rgba(0,0,0,0.07)" strokeWidth="0.8" />
          <ellipse cx="130" cy="526" rx="72" ry="9" fill="rgba(0,0,0,0.35)" />
        </g>
      )}
      {/* Female neck visible above collar — renders on top of all garments */}
      <path d="M123 62 L122 82 Q126 89 130 89 Q134 89 138 82 L137 62 Q133 68 130 68 Q127 68 123 62Z" fill="#d4aa80" />
    </svg>
  );
}

// ─── Gender Switcher ────────────────────────────────────

function GenderSwitcher({ gender, onChange }) {
  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
      {[{ id: "male", label: "Male" }, { id: "female", label: "Female" }].map(g => (
        <motion.button key={g.id} onClick={() => onChange(g.id)}
          className="relative px-5 py-2 rounded-xl"
          style={{ border: gender === g.id ? "1px solid rgba(196,163,90,0.3)" : "1px solid transparent" }}
          transition={{ duration: 0.2 }}
        >
          {gender === g.id && (
            <motion.div layoutId="gender-bg" className="absolute inset-0 rounded-xl" style={{ background: "rgba(196,163,90,0.1)" }} transition={{ type: "spring", bounce: 0.2, duration: 0.45 }} />
          )}
          <span className="relative z-10" style={{ fontSize: "9px", letterSpacing: "0.22em", textTransform: "uppercase", color: gender === g.id ? "rgba(196,163,90,0.9)" : "rgba(237,234,228,0.28)" }}>
            {g.label}
          </span>
        </motion.button>
      ))}
    </div>
  );
}

// ─── Corner Brackets ────────────────────────────────────

function CornerBrackets() {
  const c = "rgba(196,163,90,0.3)";
  const L = 18;
  return (
    <>
      {[
        { cls: "top-4 left-4",     d: `M1 ${L+1}L1 1L${L+1} 1`            },
        { cls: "top-4 right-4",    d: `M1 1L${L+1} 1L${L+1} ${L+1}`       },
        { cls: "bottom-4 left-4",  d: `M1 1L1 ${L+1}L${L+1} ${L+1}`       },
        { cls: "bottom-4 right-4", d: `M${L+1} 1L${L+1} ${L+1}L1 ${L+1}`  },
      ].map((b, i) => (
        <div key={i} className={`absolute ${b.cls} pointer-events-none`}>
          <svg width={L+2} height={L+2} viewBox={`0 0 ${L+2} ${L+2}`} fill="none">
            <path d={b.d} stroke={c} strokeWidth="1.5" />
          </svg>
        </div>
      ))}
    </>
  );
}

// ─── Sidebar ─────────────────────────────────────────────

function Sidebar({ active, onSelect, garments, fabrics }) {
  return (
    <div className="relative rounded-2xl overflow-hidden flex flex-col" style={cardStyle}>
      <div className="absolute inset-0 pointer-events-none" style={gridTex} />
      <div className="relative px-5 pt-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <p style={{ fontSize: "8px", letterSpacing: "0.45em", color: "rgba(196,163,90,0.55)", textTransform: "uppercase", marginBottom: "4px" }}>Wardrobe</p>
        <p style={{ fontSize: "13px", color: "rgba(237,234,228,0.65)", fontWeight: 300 }}>Garments</p>
      </div>
      <div className="relative flex flex-col gap-1.5 p-3 flex-1">
        {garments.map(g => {
          const sel = active === g.id;
          return (
            <button key={g.id} onClick={() => onSelect(g.id)} className="w-full text-left rounded-xl px-3.5 py-3 transition-all duration-300 relative overflow-hidden"
              style={{ background: sel ? "rgba(196,163,90,0.07)" : "rgba(255,255,255,0.015)", border: sel ? "1px solid rgba(196,163,90,0.28)" : "1px solid rgba(255,255,255,0.06)" }}>
              {sel && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-full" style={{ background: "rgba(196,163,90,0.9)" }} />}
              <div className="flex items-center justify-between pl-1.5">
                <span style={{ fontSize: "12px", fontWeight: 300, color: sel ? "rgba(237,234,228,0.92)" : "rgba(237,234,228,0.38)" }}>{g.label}</span>
                <div className="flex items-center gap-2">
                  {g.tag && <span style={{ fontSize: "7px", letterSpacing: "0.18em", color: "rgba(196,163,90,0.7)", border: "1px solid rgba(196,163,90,0.22)", padding: "2px 5px", borderRadius: "2px" }}>{g.tag}</span>}
                  {sel && <div className="w-1.5 h-1.5 rounded-full" style={{ background: "rgba(196,163,90,0.85)" }} />}
                </div>
              </div>
              <p style={{ fontSize: "9px", color: "rgba(237,234,228,0.22)", paddingLeft: "6px", marginTop: "3px" }}>{g.sub}</p>
            </button>
          );
        })}
      </div>
      <div className="relative px-4 pb-4 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontSize: "8px", letterSpacing: "0.3em", color: "rgba(196,163,90,0.4)", textTransform: "uppercase", marginBottom: "8px" }}>Active Fabric</p>
        <div className="relative h-12 rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
              className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${fabrics[active]?.hi || "#1a1a2e"} 0%, ${fabrics[active]?.base || "#1a1a2e"} 50%, ${fabrics[active]?.mid || "#0f0f1e"} 100%)` }} />
          </AnimatePresence>
          <div className="absolute inset-0" style={{ backgroundImage: "repeating-linear-gradient(45deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)" }} />
          <div className="absolute bottom-1.5 right-2.5">
            <span style={{ fontSize: "7.5px", letterSpacing: "0.2em", color: "rgba(255,255,255,0.3)", textTransform: "uppercase" }}>{fabrics[active]?.material}</span>
          </div>
        </div>
      </div>
      <div className="relative px-4 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <p style={{ fontSize: "7.5px", letterSpacing: "0.22em", color: "rgba(196,163,90,0.25)", textTransform: "uppercase" }}>Trail Studio · v3.0</p>
      </div>
    </div>
  );
}

// ─── Canvas ───────────────────────────────────────────────

function Canvas({ activeFabric, activeSwatch, gender, garments, fabrics, generating }) {
  const meta = fabrics[activeFabric] || Object.values(fabrics)[0];
  const garmentLabel = garments.find(g => g.id === activeFabric)?.label || "Garment";

  return (
    <div className="relative rounded-2xl overflow-hidden flex flex-col" style={{ ...cardStyle, minHeight: "620px" }}>
      <div className="absolute inset-0 pointer-events-none" style={gridTex} />
      <AnimatePresence mode="wait">
        <motion.div key={activeFabric} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: `radial-gradient(circle, ${meta.light} 0%, transparent 65%)` }} />
      </AnimatePresence>

      {/* Top bar */}
      <div className="relative flex items-center justify-between px-5 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            {["rgba(255,96,96,0.5)","rgba(255,196,48,0.5)","rgba(72,196,96,0.5)"].map((c,i) => (<div key={i} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />))}
          </div>
          <div className="flex items-center gap-1.5 ml-2">
            <span style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(237,234,228,0.22)", textTransform: "uppercase" }}>Workspace</span>
            <span style={{ color: "rgba(196,163,90,0.28)", fontSize: "10px" }}>/</span>
            <AnimatePresence mode="wait">
              <motion.span key={activeFabric} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                style={{ fontSize: "9px", letterSpacing: "0.2em", color: "rgba(196,163,90,0.65)", textTransform: "uppercase" }}>
                {garmentLabel}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span style={{ fontSize: "9px", color: "rgba(237,234,228,0.2)", fontFamily: "monospace" }}>1:1</span>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(196,163,90,0.07)", border: "1px solid rgba(196,163,90,0.18)" }}>
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgba(196,163,90,0.8)" }} />
            <span style={{ fontSize: "8px", letterSpacing: "0.2em", color: "rgba(196,163,90,0.6)", textTransform: "uppercase" }}>Live</span>
          </div>
        </div>
      </div>

      {/* Stage */}
      <div className="relative flex-1 flex items-center justify-center px-4 sm:px-10 py-6">
        <div className="absolute inset-6 rounded-2xl" style={{ border: "1px solid rgba(255,255,255,0.04)" }} />
        <CornerBrackets />
        <div className="absolute left-8 top-8 bottom-8 flex flex-col justify-between items-end pointer-events-none" style={{ width: "20px" }}>
          {Array.from({ length: 10 }).map((_, i) => (<div key={i} className="flex items-center gap-1"><div style={{ height: "1px", width: i % 5 === 0 ? "10px" : "5px", background: "rgba(196,163,90,0.18)" }} /></div>))}
        </div>
        <div className="absolute top-7 left-16 right-16 flex justify-between items-end pointer-events-none" style={{ height: "10px" }}>
          {Array.from({ length: 15 }).map((_, i) => (<div key={i} className="w-px" style={{ height: i % 5 === 0 ? "10px" : "5px", background: "rgba(196,163,90,0.14)" }} />))}
        </div>
        <div className="absolute bottom-8 left-10 right-10 pointer-events-none">
          <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(196,163,90,0.12), transparent)" }} />
          <div className="mt-2 h-10 rounded-xl" style={{ background: "linear-gradient(to top, rgba(196,163,90,0.04), transparent)" }} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={`${gender}-${activeFabric}`}
            initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 1.02 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center" style={{ height: "100%", minHeight: "480px", width: "100%" }}>
            <ModelViewer>
              {gender === "male"
                ? <MaleModel garment={activeFabric} swatch={activeSwatch} />
                : <FemaleModel garment={activeFabric} swatch={activeSwatch} />
              }
            </ModelViewer>
            <AnimatePresence>
              {generating && <ScanAnimation key="scan" />}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        <div data-float="1" className="hidden md:block absolute top-6 right-6 rounded-xl px-3 py-2"
          style={{ background: "rgba(8,8,12,0.95)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.09)" }}>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgba(196,163,90,0.8)" }} />
            <span style={{ fontSize: "8px", letterSpacing: "0.22em", color: "rgba(196,163,90,0.6)", textTransform: "uppercase" }}>Live Preview</span>
          </div>
        </div>

        <div data-float="3" className="hidden md:block absolute top-1/2 right-6 -translate-y-1/2 rounded-xl px-3 py-2.5"
          style={{ background: "rgba(8,8,12,0.95)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.09)" }}>
          <p style={{ fontSize: "8px", letterSpacing: "0.2em", color: "rgba(237,234,228,0.35)", textTransform: "uppercase" }}>Fit Score</p>
          <div className="flex items-center gap-1 mt-1">
            <svg viewBox="0 0 12 12" fill="none" className="w-2.5 h-2.5"><path d="M2 6L5 9L10 3" stroke="rgba(196,163,90,0.8)" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <AnimatePresence mode="wait">
              <motion.span key={`${gender}-${activeFabric}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
                style={{ fontSize: "15px", fontWeight: 100, color: "rgba(196,163,90,0.9)", fontFamily: "monospace" }}>
                {meta.fit}%
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={`${gender}-${activeFabric}-mat`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            data-float="2" className="hidden md:block absolute bottom-10 left-6 rounded-xl px-3 py-2.5"
            style={{ background: "rgba(8,8,12,0.95)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.09)" }}>
            <p style={{ fontSize: "8px", letterSpacing: "0.2em", color: "rgba(237,234,228,0.32)", textTransform: "uppercase" }}>Material</p>
            <p style={{ fontSize: "11px", color: "rgba(237,234,228,0.65)", marginTop: "2px", fontWeight: 300 }}>{meta.material}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-2 px-5 py-3" style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}>
        <div className="flex items-center gap-3">
          <span style={{ fontSize: "8.5px", color: "rgba(237,234,228,0.22)", fontFamily: "monospace" }}>F:001</span>
          <div className="hidden sm:block w-px h-3" style={{ background: "rgba(255,255,255,0.08)" }} />
          <span className="hidden sm:inline" style={{ fontSize: "8.5px", color: "rgba(237,234,228,0.22)", fontFamily: "monospace" }}>24fps</span>
          <div className="hidden sm:block w-px h-3" style={{ background: "rgba(255,255,255,0.08)" }} />
          <span style={{ fontSize: "8.5px", color: "rgba(237,234,228,0.22)", fontFamily: "monospace" }}>
            {gender === "male" ? "Male · 182cm" : "Female · 172cm"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: "8.5px", color: "rgba(237,234,228,0.18)", fontFamily: "monospace" }}>{meta.origin} · {meta.weight}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Right Panel ─────────────────────────────────────────

function RightPanel({ active, activeSwatch, appliedSwatch, onSwatchChange, onGenerate, onPriceEstimate, generating, gender, fabrics, swatches, measurements, garments }) {
  const meta = fabrics[active] || Object.values(fabrics)[0];
  const swatchList = swatches[active] || Object.values(swatches)[0];
  const hasPending = activeSwatch && activeSwatch !== appliedSwatch && !generating;

  return (
    <div className="relative rounded-2xl overflow-hidden flex flex-col" style={cardStyle}>
      <div className="absolute inset-0 pointer-events-none" style={gridTex} />
      <div className="relative px-5 pt-5 pb-4" style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
        <p style={{ fontSize: "8px", letterSpacing: "0.45em", color: "rgba(196,163,90,0.55)", textTransform: "uppercase", marginBottom: "4px" }}>Active Design</p>
        <p style={{ fontSize: "13px", color: "rgba(237,234,228,0.65)", fontWeight: 300 }}>Garment Details</p>
      </div>

      <div className="relative flex flex-col flex-1 p-4 gap-4 overflow-y-auto">
        <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
            <div>
              <p style={{ fontSize: "7.5px", letterSpacing: "0.25em", color: "rgba(237,234,228,0.28)", textTransform: "uppercase" }}>Garment</p>
              <AnimatePresence mode="wait">
                <motion.p key={active} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                  style={{ fontSize: "15px", color: "rgba(237,234,228,0.88)", fontWeight: 200, marginTop: "3px" }}>
                  {garments.find(g => g.id === active)?.label}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="text-right">
              <p style={{ fontSize: "7.5px", letterSpacing: "0.25em", color: "rgba(237,234,228,0.28)", textTransform: "uppercase" }}>Season</p>
              <p style={{ fontSize: "11px", color: "rgba(196,163,90,0.65)", fontWeight: 300, marginTop: "3px" }}>SS 2026</p>
            </div>
          </div>
          <div className="px-4 py-3">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
                <p style={{ fontSize: "7.5px", letterSpacing: "0.2em", color: "rgba(237,234,228,0.28)", textTransform: "uppercase", marginBottom: "4px" }}>Material</p>
                <p style={{ fontSize: "12px", color: "rgba(237,234,228,0.65)", fontWeight: 300 }}>{meta.material}</p>
                <div className="flex gap-4 mt-3">
                  {[{ k: "Origin", v: meta.origin }, { k: "Weight", v: meta.weight }, { k: "Drape", v: meta.drape }].map(({ k, v }) => (
                    <div key={k}>
                      <p style={{ fontSize: "7px", letterSpacing: "0.12em", color: "rgba(237,234,228,0.22)", textTransform: "uppercase" }}>{k}</p>
                      <p style={{ fontSize: "10px", color: "rgba(237,234,228,0.5)", fontWeight: 300, marginTop: "2px" }}>{v}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Color variants */}
        <div>
          <p style={{ fontSize: "7.5px", letterSpacing: "0.3em", color: "rgba(196,163,90,0.5)", textTransform: "uppercase", marginBottom: "10px" }}>Color Variants</p>
          <div className="flex gap-2 flex-wrap">
            {swatchList.map((c, i) => {
              const sel = activeSwatch === c;
              const applied = appliedSwatch === c || (!appliedSwatch && i === 0 && !activeSwatch);
              return (
                <button key={i} onClick={() => onSwatchChange(c)} className="transition-all duration-300 relative"
                  style={{ width: "28px", height: "28px", borderRadius: "8px", background: c,
                    border: sel ? "2px solid rgba(196,163,90,0.9)" : applied ? "2px solid rgba(196,163,90,0.35)" : "1px solid rgba(255,255,255,0.1)",
                    transform: sel ? "scale(1.18)" : "scale(1)" }}>
                  {applied && !sel && <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" style={{ background: "rgba(196,163,90,0.6)" }} />}
                </button>
              );
            })}
          </div>
          <AnimatePresence>
            {hasPending && (
              <motion.div initial={{ opacity: 0, y: 5, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -3, height: 0 }}
                transition={{ duration: 0.25 }} className="mt-3 overflow-hidden">
                <div className="flex items-start gap-2 px-3 py-2 rounded-lg"
                  style={{ background: "rgba(196,163,90,0.06)", border: "1px solid rgba(196,163,90,0.22)" }}>
                  <motion.div animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-px" style={{ background: "rgba(196,163,90,0.8)" }} />
                  <p style={{ fontSize: "8.5px", color: "rgba(196,163,90,0.75)", lineHeight: 1.5 }}>
                    Color selected — click <span style={{ fontWeight: 600 }}>Generate Look</span> to apply
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Measurements */}
        <div>
          <p style={{ fontSize: "7.5px", letterSpacing: "0.3em", color: "rgba(196,163,90,0.5)", textTransform: "uppercase", marginBottom: "10px" }}>Measurements</p>
          <div className="rounded-xl overflow-hidden" style={{ background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.06)" }}>
            {measurements.map((m, i) => (
              <div key={m.key} className="flex items-center justify-between px-4 py-2"
                style={{ borderBottom: i < measurements.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none" }}>
                <span style={{ fontSize: "9.5px", color: "rgba(237,234,228,0.35)", fontWeight: 300 }}>{m.key}</span>
                <span style={{ fontSize: "9.5px", color: "rgba(237,234,228,0.6)", fontFamily: "monospace" }}>{m.val}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fit score */}
        <div>
          <div className="flex justify-between items-center mb-2.5">
            <p style={{ fontSize: "7.5px", letterSpacing: "0.25em", color: "rgba(237,234,228,0.32)", textTransform: "uppercase" }}>Fit Score</p>
            <AnimatePresence mode="wait">
              <motion.span key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
                style={{ fontSize: "15px", fontWeight: 100, color: "rgba(196,163,90,0.88)" }}>{meta.fit}%</motion.span>
            </AnimatePresence>
          </div>
          <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }}>
            <motion.div key={active} initial={{ width: 0 }} animate={{ width: `${meta.fit}%` }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-1 rounded-full" style={{ background: "linear-gradient(90deg, rgba(196,163,90,0.95), rgba(196,163,90,0.2))" }} />
          </div>
          <p style={{ fontSize: "8px", color: "rgba(237,234,228,0.2)", marginTop: "6px", fontWeight: 300 }}>Optimised · EU standard sizing</p>
        </div>

        {/* CTAs */}
        <div className="mt-auto flex flex-col gap-2 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <motion.button
            onClick={onGenerate}
            disabled={generating}
            whileHover={!generating ? { scale: 1.02 } : {}}
            whileTap={!generating ? { scale: 0.97 } : {}}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="group relative w-full py-3 overflow-hidden rounded-sm"
            style={{ background: generating ? "rgba(196,163,90,0.55)" : hasPending ? "rgba(196,163,90,1)" : "rgba(196,163,90,0.78)", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600, color: "#060608", cursor: generating ? "not-allowed" : "pointer", transition: "background 0.3s" }}>
            <AnimatePresence mode="wait">
              {generating ? (
                <motion.span key="gen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="flex items-center justify-center gap-2">
                  {[0, 1, 2].map(i => (
                    <motion.span key={i} className="w-1 h-1 rounded-full inline-block" style={{ background: "#060608" }}
                      animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.15 }} />
                  ))}
                  <span>Generating</span>
                </motion.span>
              ) : (
                <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Generate Look
                </motion.span>
              )}
            </AnimatePresence>
            {!generating && <span className="absolute inset-0 transition-colors duration-300 group-hover:bg-white/10" />}
          </motion.button>
          <motion.button onClick={onPriceEstimate} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.97 }} transition={{ duration: 0.15, ease: "easeOut" }}
            className="w-full py-3 rounded-sm transition-all duration-300"
            style={{ border: "1px solid rgba(196,163,90,0.2)", fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 300, color: "rgba(196,163,90,0.55)" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(196,163,90,0.5)"; e.currentTarget.style.color = "rgba(196,163,90,0.9)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(196,163,90,0.2)"; e.currentTarget.style.color = "rgba(196,163,90,0.55)"; }}>
            Price Estimate
          </motion.button>
        </div>
      </div>
    </div>
  );
}

// ─── Status Bar ───────────────────────────────────────────

function StatusBar({ gender, onGenderChange }) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5 px-4 py-2.5 rounded-xl"
      style={{ background: "rgba(196,163,90,0.04)", border: "1px solid rgba(196,163,90,0.12)" }}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgba(196,163,90,0.8)" }} />
          <span style={{ fontSize: "8px", letterSpacing: "0.18em", color: "rgba(196,163,90,0.6)", textTransform: "uppercase" }}>AI Engine · Active</span>
        </div>
        <div className="hidden sm:block w-px h-3" style={{ background: "rgba(196,163,90,0.18)" }} />
        <span style={{ fontSize: "8px", letterSpacing: "0.15em", color: "rgba(237,234,228,0.28)", textTransform: "uppercase" }}>Studio v3.0</span>
        <div className="hidden sm:block w-px h-3" style={{ background: "rgba(255,255,255,0.07)" }} />
        <span style={{ fontSize: "8px", letterSpacing: "0.15em", color: "rgba(237,234,228,0.22)", textTransform: "uppercase" }}>
          {gender === "male" ? "Male · 182cm" : "Female · 172cm"}
        </span>
      </div>
      <GenderSwitcher gender={gender} onChange={onGenderChange} />
    </div>
  );
}

// ─── Main Export ─────────────────────────────────────────

export default function StudioSection() {
  const [gender, setGender] = useState("male");
  const [activeFabric, setActiveFabric] = useState("suit");
  const [pendingSwatch, setPendingSwatch] = useState(null);
  const [appliedSwatch, setAppliedSwatch] = useState(null);
  const [generating, setGenerating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const sectionRef = useRef(null);

  const garments = gender === "male" ? MALE_GARMENTS : FEMALE_GARMENTS;
  const fabrics  = gender === "male" ? MALE_FABRICS  : FEMALE_FABRICS;
  const swatches = gender === "male" ? MALE_SWATCHES : FEMALE_SWATCHES;
  const measurements = gender === "male" ? MALE_MEASUREMENTS : FEMALE_MEASUREMENTS;

  const handleGenderChange = (g) => {
    setGender(g);
    setActiveFabric(g === "male" ? "suit" : "evening");
    setPendingSwatch(null);
    setAppliedSwatch(null);
    setGenerating(false);
  };

  const handleGarmentChange = (id) => {
    setActiveFabric(id);
    setPendingSwatch(null);
    setAppliedSwatch(null);
    setGenerating(false);
  };

  const handleGenerate = () => {
    if (generating) return;
    setGenerating(true);
    setTimeout(() => {
      setAppliedSwatch(pendingSwatch);
      setGenerating(false);
    }, 2300);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("[data-float='1']", { y: -10, duration: 5.5, ease: "sine.inOut", repeat: -1, yoyo: true });
      gsap.to("[data-float='2']", { y: 8,   duration: 7,   ease: "sine.inOut", repeat: -1, yoyo: true, delay: 0.9 });
      gsap.to("[data-float='3']", { y: -7,  duration: 6,   ease: "sine.inOut", repeat: -1, yoyo: true, delay: 0.5 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="studio-preview" className="relative py-32 lg:py-44 overflow-hidden" style={{ background: "#060608" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(196,163,90,0.12), transparent)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] rounded-full" style={{ background: "radial-gradient(ellipse, rgba(196,163,90,0.035) 0%, transparent 65%)" }} />
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <SectionReveal>
          <div className="flex flex-col gap-5 mb-10 lg:mb-12 max-w-4xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-px" style={{ background: "rgba(196,163,90,1)" }} />
              <span style={{ fontSize: "9px", letterSpacing: "0.42em", color: "rgba(196,163,90,0.6)", textTransform: "uppercase" }}>Studio Preview</span>
            </div>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
              <h2 style={{ fontSize: "clamp(2.4rem,5vw,4rem)", fontWeight: 200, color: "#EDEAE4", letterSpacing: "-0.03em", lineHeight: 1.04 }}>
                Inside The<br />
                <span style={{ WebkitTextStroke: "1px rgba(196,163,90,0.4)", color: "transparent" }}>Digital Atelier</span>
              </h2>
              <p style={{ fontSize: "13.5px", color: "rgba(237,234,228,0.38)", lineHeight: 1.9, fontWeight: 300, maxWidth: "340px" }}>
                Dress any model in any garment — swap fabrics, colorways, and silhouettes before a single sample exists.
              </p>
            </div>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.08}>
          <StatusBar gender={gender} onGenderChange={handleGenderChange} />
        </SectionReveal>

        <motion.div
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.18 }}
          className="grid grid-cols-1 lg:grid-cols-[200px_1fr_232px] gap-3.5 lg:gap-4 items-stretch">
          <Sidebar active={activeFabric} onSelect={handleGarmentChange} garments={garments} fabrics={fabrics} />
          <Canvas activeFabric={activeFabric} activeSwatch={appliedSwatch} gender={gender} garments={garments} fabrics={fabrics} generating={generating} />
          <RightPanel active={activeFabric} activeSwatch={pendingSwatch} appliedSwatch={appliedSwatch} onSwatchChange={setPendingSwatch} onGenerate={handleGenerate} onPriceEstimate={() => setModalOpen(true)} generating={generating} gender={gender} fabrics={fabrics} swatches={swatches} measurements={measurements} garments={garments} />
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-5 px-1">
          <p style={{ fontSize: "10px", color: "rgba(237,234,228,0.2)", fontWeight: 300 }}>Fully interactive · no downloads required.</p>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "rgba(196,163,90,0.5)" }} />
            <p style={{ fontSize: "10px", color: "rgba(237,234,228,0.25)" }}>Processing locally · End-to-end secure</p>
          </div>
        </div>
      </div>

      <UIOnlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
