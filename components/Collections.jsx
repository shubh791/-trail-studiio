"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import UIOnlyModal from "@/components/UIOnlyModal";

const COLLECTIONS = [
  {
    id: "CL-01",
    title: "STREET ATELIER",
    subtitle: "Urban Precision",
    img: "/collections/street.png",
    description: "Raw silhouettes meet urban precision. A statement collection forged in concrete.",
    available: 24,
  },
  {
    id: "CL-02",
    title: "NEO FORMAL",
    subtitle: "Digital Tailoring",
    img: "/collections/neoformal.png", 
    description: "Reimagined formalwear. Sharp shoulders, fluid drape, and materials that command every room.",
    available: 18,
  },
  {
    id: "CL-03",
    title: "LUXE MINIMAL",
    subtitle: "Silence as Design",
    img: "collections/lux.png",
    description: "Where restraint becomes luxury. Rare fabrics and considered cuts.",
    available: 12,
  },
];

export default function CollectionsSection() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="collections" className="bg-[#050505] py-32 px-6 lg:px-12 relative overflow-hidden">
      {/* Background Subtle Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C4A35A]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-24 space-y-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            className="flex items-center gap-4"
          >
            <div className="w-12 h-px bg-[#C4A35A]" />
            <span className="text-[10px] tracking-[0.6em] uppercase text-[#C4A35A] font-bold">Volume III</span>
          </motion.div>
          
          <h2 className="text-[clamp(3.5rem,10vw,7rem)] font-extralight tracking-tighter leading-none bg-gradient-to-r from-[#EDEAE4] via-[#C4A35A] to-[#EDEAE4] bg-[length:200%_auto] bg-clip-text text-transparent animate-shiny">
            COLLECTIONS
          </h2>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {COLLECTIONS.map((col, index) => (
            <motion.div
              key={col.id}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="relative flex flex-col group cursor-pointer"
            >
              {/* Visual Frame with Added Glow Effect */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0B] border border-white/10 rounded-sm transition-all duration-700 group-hover:border-[#C4A35A]/40 group-hover:shadow-[0_0_50px_rgba(196,163,90,0.3)]">
                
                {/* Visual Content Layer */}
                <motion.div
                   animate={{ 
                      scale: hoveredIndex === index ? 1.08 : 1,
                      opacity: hoveredIndex === index ? 1 : 0.9 
                    }}
                    className="w-full h-full transition-all duration-1000"
                >
                    <img
                        src={col.img}
                        alt={col.title}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Corner ID Tag */}
                <div className="absolute bottom-6 left-6 flex items-center gap-4 z-10">
                    <span className="text-[10px] font-mono text-white/40 tracking-tighter bg-black/40 backdrop-blur-md px-2 py-1 rounded">{col.id}</span>
                </div>
              </div>

              {/* Information Area */}
              <div className="mt-10 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[10px] tracking-[0.4em] text-[#C4A35A] uppercase font-semibold">{col.subtitle}</span>
                  </div>
                  <h3 className="text-3xl font-light text-[#EDEAE4] tracking-tight group-hover:text-white transition-colors">
                    {col.title}
                  </h3>
                </div>

                {/* Premium Availability Meter */}
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-end">
                    <span className="text-[9px] tracking-[0.3em] text-white/20 uppercase font-medium">Availability</span>
                    <span className="text-xs font-mono text-white italic">{col.available} Units</span>
                  </div>
                  <div className="w-full h-[2px] bg-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(col.available / 30) * 100}%` }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="h-full bg-[#C4A35A]" 
                    />
                  </div>
                </div>

                <p className="text-sm text-white/40 font-light leading-relaxed h-12 overflow-hidden">
                  {col.description}
                </p>

                {/* High-Visibility View Button */}
                <motion.div 
                  className="flex items-center gap-4 pt-4 border-t border-white/5"
                  animate={{ x: hoveredIndex === index ? 4 : 0 }}
                >
                  <button onClick={() => setModalOpen(true)} className="bg-white text-black px-6 py-2.5 text-[9px] font-black tracking-[0.3em] uppercase rounded-full hover:bg-[#C4A35A] hover:text-white transition-colors duration-300 shadow-lg">
                    View Series
                  </button>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C4A35A" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="square" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Massive Discover Button */}
        <div className="mt-40 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setModalOpen(true)}
            className="group relative px-20 py-8 bg-white overflow-hidden shadow-[0_20px_50px_rgba(196,163,90,0.2)]"
          >
            <span className="relative z-10 text-[12px] font-black tracking-[0.8em] uppercase text-black group-hover:text-white transition-colors duration-500">
              Discover All
            </span>
            <div className="absolute inset-0 bg-[#C4A35A] -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-[0.23, 1, 0.32, 1]" />
          </motion.button>
        </div>

      </div>

      <style jsx global>{`
        @keyframes shiny {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-shiny {
          animation: shiny 3s linear infinite;
        }
      `}</style>

      <UIOnlyModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}