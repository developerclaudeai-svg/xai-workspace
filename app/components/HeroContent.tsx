"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "./Buttons";

const headlineWords = ["Turn", "Raw", "Data", "into", "Intelligence"];

export default function HeroContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: [0, -2.5, 0] }}
      transition={shouldReduceMotion ? { duration: 0.8, ease: [0.22, 1, 0.36, 1] } : { duration: 6.5, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatType: "mirror" }}
      className="max-w-2xl"
    >
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -1, scale: 1.002 }}
        transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 text-[0.72rem] font-semibold uppercase tracking-[0.35em] text-cyan-300/90"
      >
        XAI INTELLIGENCE WORKSPACE
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ y: -1, scale: 1.002 }}
        transition={{ delay: 0.12, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl font-semibold leading-[0.95] text-slate-50 sm:text-6xl lg:text-7xl"
      >
        {headlineWords.map((word, index) => (
          <motion.span
            key={word}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            whileHover={{ y: -1.5, scale: 1.01 }}
            transition={{ delay: 0.14 + index * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={word === "Intelligence" ? "ml-2 bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent" : "mr-2"}
          >
            {word}
          </motion.span>
        ))}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24, duration: 0.85 }}
        className="mt-8 max-w-xl text-lg leading-8 text-slate-400 sm:text-xl"
      >
        Transform fragmented information into structured AI intelligence, enabling faster decisions and autonomous workflows.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mt-10 flex flex-col gap-3 sm:flex-row"
      >
        <PrimaryButton>Get Started</PrimaryButton>
        <SecondaryButton>Watch Demo</SecondaryButton>
      </motion.div>
    </motion.div>
  );
}
