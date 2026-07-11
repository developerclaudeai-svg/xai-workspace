"use client";

import { motion, useReducedMotion } from "framer-motion";
import Navbar from "./Navbar";
import HeroContent from "./HeroContent";
import { HeroScene } from "./HeroScene";
import BackgroundEffects from "./BackgroundEffects";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="overview" className="relative isolate min-h-screen overflow-hidden bg-[#070B14] text-slate-100">
      <BackgroundEffects />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <Navbar />
        <div className="flex flex-1 items-center py-12 lg:py-16">
          <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <HeroContent />
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 24, scale: 0.98 }}
              animate={shouldReduceMotion ? { opacity: 1, x: 0, scale: 1 } : { opacity: 1, x: 0, scale: 1 }}
              transition={shouldReduceMotion ? { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] } : { duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full"
            >
              <motion.div
                animate={shouldReduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 1, y: [0, -3, 0], scale: [1, 1.008, 1], rotate: [0, 0.25, 0] }}
                transition={shouldReduceMotion ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] } : { duration: 6.8, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatType: "mirror" }}
                whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.01, rotate: -0.15 }}
                className="w-full"
              >
                <HeroScene />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
