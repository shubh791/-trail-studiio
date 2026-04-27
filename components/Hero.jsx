"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useMotionValue, useTransform } from "framer-motion";
import gsap from "gsap";
import Image from "next/image";
import UIOnlyModal from "@/components/UIOnlyModal";

const ACCENT = "#C4A35A";

const METRICS = [
  { num: "250+", label: "Designers" },
  { num: "12K+", label: "Collections" },
  { num: "4.9", label: "Avg Rating" },
];

function useMagnetic(strength = 0.4) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * strength);
    y.set((clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { ref, x, y, handleMouseMove, handleMouseLeave };
}

function HeroGallery() {
  return (
    <div className="relative w-full h-[500px] lg:h-[min(680px,68vh)] select-none">

      {/* Glow layers */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[5%] w-72 h-72 bg-amber-500 rounded-full blur-[110px]"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.22, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[5%] right-[10%] w-64 h-64 bg-orange-400 rounded-full blur-[100px]"
        />
      </div>

      {/*
        Layout (no overlaps):
        Left  (0–47%  wide): hero1 full height
        Right (52–100% wide): hero2 top-0→h-40%, hero3 top-43%→h-33%, hero4 top-79%→h-21%
        Gaps: 4% horizontal between columns, 3% vertical between right images
      */}

      {/* hero1 — full-height left pillar */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
        className="absolute left-0 top-0 w-[47%] h-full rounded-[1.6rem] overflow-hidden
          shadow-[0_40px_100px_rgba(196,163,90,0.15),0_20px_60px_rgba(0,0,0,0.7)] ring-1 ring-white/5"
      >
        <Image src="/hero/hero1.png" alt="Trail Studio" fill className="object-cover" sizes="30vw" priority />
      </motion.div>

      {/* hero2 — top right, 37% height */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: -20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.28 }}
        whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
        className="absolute right-0 top-0 w-[49%] h-[37%] rounded-[1.6rem] overflow-hidden
          shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/5"
      >
        <Image src="/hero/hero2.png" alt="Trail Studio" fill className="object-cover object-top" sizes="25vw" priority />
      </motion.div>

      {/* hero3 — middle right, 30% height, starts at 40% */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 20 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.44 }}
        whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
        className="absolute right-0 top-[40%] w-[49%] h-[30%] rounded-[1.6rem] overflow-hidden
          shadow-[0_20px_60px_rgba(0,0,0,0.6)] ring-1 ring-white/5"
      >
        <Image src="/hero/hero3.png" alt="Trail Studio" fill className="object-cover object-center" sizes="25vw" />
      </motion.div>

      {/* hero4 — bottom right, 27% height, starts at 73% */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
        whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
        className="absolute right-0 top-[73%] w-[49%] h-[27%] rounded-[1.6rem] overflow-hidden
          shadow-[0_0_0_1px_rgba(196,163,90,0.2),0_20px_60px_rgba(0,0,0,0.7)]"
      >
        <Image src="/hero/hero4.png" alt="Trail Studio" fill className="object-cover object-center" sizes="25vw" />
        <motion.div
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-[1.6rem] ring-1 ring-amber-500/30 pointer-events-none"
        />
      </motion.div>

    </div>
  );
}

export default function Hero() {
  const container = useRef(null);
  const mag1 = useMagnetic();
  const mag2 = useMagnetic();
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.from("[data-anim='reveal']", {
        y: 100,
        opacity: 0,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.1,
      })
        .from(
          "[data-anim='line']",
          { scaleX: 0, duration: 1, ease: "power3.inOut" },
          "-=0.8"
        )
        .from(
          "[data-anim='fade']",
          { opacity: 0, duration: 1.5 },
          "-=0.5"
        );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={container}
      className="relative min-h-screen bg-[#050505] text-[#EDEAE4] selection:bg-amber-500 selection:text-black overflow-hidden"
    >
      {/* Background Grids */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        <div className="absolute top-[20%] left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 lg:px-16 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center min-h-screen pt-32 pb-20">

        {/* Content Side */}
        <div className="flex flex-col items-start">
          <div data-anim="reveal" className="flex items-center gap-4 mb-8">
            <div data-anim="line" className="w-12 h-[1px] bg-amber-500/50" />
            <span className="text-[10px] tracking-[0.5em] uppercase text-amber-500">
              The AI-Powered Atelier
            </span>
          </div>

          <h1 className="text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-extralight tracking-tighter mb-10">
            <div className="overflow-hidden">
              <motion.span data-anim="reveal" className="inline-block">
                Design the
              </motion.span>
            </div>
            <div className="overflow-hidden">
              <motion.span
                data-anim="reveal"
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/20"
              >
                Impossible.
              </motion.span>
            </div>
          </h1>

          <p
            data-anim="reveal"
            className="text-base lg:text-lg text-white/45 font-light leading-loose max-w-md mb-12"
          >
            The world&apos;s premier AI fashion studio. Conceptualize, drape, and{" "}
            <span className="text-white/75 italic">deploy full collections</span>{" "}
            before a single thread is cut.
          </p>

          <div data-anim="reveal" className="flex flex-wrap gap-6 mb-16">
            <motion.button
              ref={mag1.ref}
              onMouseMove={mag1.handleMouseMove}
              onMouseLeave={mag1.handleMouseLeave}
              onClick={() => setModalOpen(true)}
              style={{ x: mag1.x, y: mag1.y }}
              className="px-10 py-5 bg-amber-500 text-black text-[10px] font-bold uppercase tracking-[0.3em] rounded-full hover:shadow-[0_0_30px_rgba(196,163,90,0.4)] transition-all"
            >
              Start Creating
            </motion.button>

            <motion.button
              ref={mag2.ref}
              onMouseMove={mag2.handleMouseMove}
              onMouseLeave={mag2.handleMouseLeave}
              onClick={() => setModalOpen(true)}
              style={{ x: mag2.x, y: mag2.y }}
              className="px-10 py-5 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all"
            >
              View Reels
            </motion.button>
          </div>

          <div
            data-anim="fade"
            className="grid grid-cols-3 gap-12 pt-10 border-t border-white/5 w-full"
          >
            {METRICS.map((m) => (
              <div key={m.label}>
                <div className="text-3xl font-light mb-2">{m.num}</div>
                <div className="text-[9px] tracking-widest uppercase text-white/30">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Side */}
        <div data-anim="fade" className="flex justify-center lg:justify-end">
          <HeroGallery />
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent" />
        <span className="text-[8px] tracking-[0.8em] uppercase text-white/20 ml-2">
          Discover
        </span>
      </motion.div>

      <UIOnlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
