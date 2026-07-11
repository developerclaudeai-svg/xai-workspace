"use client";

import { motion } from "framer-motion";

export function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.a
      whileHover={{ scale: 1.01, y: -1, boxShadow: "0 0 0 1px rgba(110,231,255,0.2), 0 16px 38px rgba(110,231,255,0.16)" }}
      whileTap={{ scale: 0.992 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      href="#"
      className="group inline-flex items-center justify-center rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_14px_35px_rgba(110,231,255,0.25)] transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      <span className="transition group-hover:translate-x-[1px]">{children}</span>
    </motion.a>
  );
}

export function SecondaryButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.a
      whileHover={{ x: 2, scale: 1.004, y: -0.5 }}
      whileTap={{ scale: 0.992 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      href="#"
      className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur transition hover:border-cyan-400/30 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
    >
      {children}
      <span className="text-base text-cyan-300 transition group-hover:translate-x-0.5">↗</span>
    </motion.a>
  );
}
