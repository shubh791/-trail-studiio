"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UIOnlyModal from "@/components/UIOnlyModal";

const NAV_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Studio",      href: "#studio-preview" },
  { label: "Designers",   href: "#testimonials" },
  { label: "Why Us",      href: "#why" },
  { label: "Contact",     href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      setScrolled(y > 20);
      setProgress(max > 0 ? (y / max) * 100 : 0);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${
          scrolled ? "py-3" : "py-8"
        }`}
      >
        {/* Cinematic Backdrop */}
        <div 
          className={`absolute inset-0 transition-all duration-700 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: "rgba(5, 5, 5, 0.8)",
            backdropFilter: "blur(24px) saturate(150%)",
            borderBottom: "1px solid rgba(196, 163, 90, 0.08)",
          }}
        />

        {/* Progress Filament */}
        <motion.div 
          className="absolute bottom-0 left-0 h-[1px] bg-gradient-to-r from-transparent via-[#C4A35A] to-transparent shadow-[0_0_10px_rgba(196,163,90,0.4)]"
          style={{ width: `${progress}%`, opacity: scrolled ? 0.8 : 0 }}
        />

        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
          
          {/* Branding */}
          <a href="#" className="group flex items-center gap-3">
            <img
              src="/icon.svg"
              alt="Trail Studiio"
              className="w-8 h-8 opacity-90 group-hover:opacity-100 transition-opacity duration-300"
            />
            <div className="flex flex-col">
              <span className="text-[12px] tracking-[0.5em] uppercase font-light text-[#EDEAE4] group-hover:text-white transition-colors">
                Trail Studiio
              </span>
              <span className="text-[7px] tracking-[0.3em] uppercase text-[#C4A35A]/40 font-medium">
                Digital Atelier
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative text-[9px] tracking-[0.3em] uppercase text-[#EDEAE4]/55 hover:text-[#EDEAE4] transition-all duration-500 group py-2"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[1px] bg-[#C4A35A] w-0 group-hover:w-full transition-all duration-500" />
              </a>
            ))}
          </div>

          {/* Precision CTA */}
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setModalOpen(true)}
                className="px-8 py-2.5 text-[9px] tracking-[0.3em] uppercase border border-[#C4A35A]/40 text-[#C4A35A] relative group overflow-hidden"
              >
                <span className="relative z-10 group-hover:text-black transition-colors duration-300">Book Fitting</span>
                <div className="absolute inset-0 bg-[#C4A35A] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </motion.button>
            </div>

            {/* Hamburger Button */}
            <button 
              className="lg:hidden flex flex-col gap-[6px] p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <motion.span 
                animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 7 : 0, width: mobileOpen ? 24 : 20 }}
                className="h-[1px] bg-[#EDEAE4] block transition-all"
              />
              <motion.span 
                animate={{ opacity: mobileOpen ? 0 : 1, x: mobileOpen ? 10 : 0 }}
                className="h-[1px] w-4 bg-[#C4A35A] block transition-all"
              />
              <motion.span 
                animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -7 : 0, width: mobileOpen ? 24 : 20 }}
                className="h-[1px] bg-[#EDEAE4] block transition-all"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[90] bg-[#050505]/95 lg:hidden flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-10">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setMobileOpen(false)}
                  className="text-4xl font-extralight tracking-tighter text-[#EDEAE4] hover:text-[#C4A35A] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => { setMobileOpen(false); setModalOpen(true); }}
                className="mt-8 px-12 py-5 border border-[#C4A35A]/40 text-[#C4A35A] text-[10px] tracking-[0.4em] uppercase"
              >
                Book Fitting
              </motion.button>
            </div>
            
            <div className="absolute bottom-12 text-[8px] tracking-[0.6em] uppercase text-white/10">
              Trail Studiio — Est 2026
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <UIOnlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}