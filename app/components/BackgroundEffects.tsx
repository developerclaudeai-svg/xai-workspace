"use client";

import { motion } from "framer-motion";

export default function BackgroundEffects() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(124,92,252,0.15),transparent_30%),linear-gradient(135deg,#070B14_0%,#060911_42%,#0d1425_100%)]" />
      <motion.div
        animate={{ opacity: [0.72, 0.96, 0.72], scale: [1, 1.025, 1] }}
        transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-0 bg-[radial-gradient(circle,rgba(110,231,255,0.14),transparent_38%)]"
      />
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.75, 0.95, 0.75] }}
        transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-x-0 top-0 h-[70vh] bg-[radial-gradient(circle,rgba(110,231,255,0.12),transparent_58%)]"
      />
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle,rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:220px_220px]" />
      <motion.div
        animate={{ opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 7, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-0 mix-blend-screen"
        style={{ backgroundImage: "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.16) 0, transparent 40%), radial-gradient(circle at 80% 60%, rgba(110,231,255,0.16) 0, transparent 38%)" }}
      />
      <motion.div
        animate={{ x: ["-16%", "16%", "-16%"] }}
        transition={{ duration: 14, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-0 opacity-[0.05] [mask-image:linear-gradient(180deg,transparent,black_25%,black_75%,transparent)]"
        style={{ backgroundImage: "linear-gradient(90deg, transparent 0%, rgba(110,231,255,0.18) 50%, transparent 100%)", backgroundSize: "200% 100%" }}
      />
    </div>
  );
}
