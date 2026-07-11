"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-white/10 bg-[#070B14]/80 px-6 py-6 text-sm text-slate-400 backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p>Enterprise intelligence infrastructure for modern operators.</p>
        <div className="flex items-center gap-3 text-slate-500">
          <span className="rounded-full border border-white/10 px-3 py-1">Secure by design</span>
          <span className="rounded-full border border-white/10 px-3 py-1">© 2026 XAI</span>
        </div>
      </div>
    </motion.footer>
  );
}
