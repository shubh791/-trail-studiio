"use client";

import { motion } from "framer-motion";

/**
 * Reusable scroll-triggered reveal.
 * Fires once when the element enters the viewport — no repeat.
 * Used by all server-component sections via the RSC children pattern.
 */
export default function SectionReveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
