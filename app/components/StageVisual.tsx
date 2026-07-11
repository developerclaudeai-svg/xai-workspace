"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type StageVisualProps = {
  stage: number;
};

function useStageDots(count: number) {
  return useMemo(() => {
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      x: 10 + (index % 5) * 16,
      y: 12 + Math.floor(index / 5) * 16,
      opacity: 0.4 + (index % 3) * 0.12,
    }));
  }, [count]);
}

export function StageVisual({ stage }: StageVisualProps) {
  const dots = useStageDots(36);

  return (
    <div className="relative h-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(110,91,255,0.16),transparent_45%),linear-gradient(135deg,rgba(15,17,24,0.95),rgba(10,10,11,0.95))] p-6 shadow-[0_25px_80px_rgba(3,8,20,0.45)]">
      <div className="absolute inset-0 opacity-[0.14] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:56px_56px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(110,91,255,0.18),transparent_46%)]" />

      <motion.div
        initial={false}
        animate={{ opacity: stage === 1 ? 1 : 0.18, scale: stage === 1 ? 1 : 0.96, y: stage === 1 ? 0 : 8 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {dots.map((dot) => (
            <circle key={dot.id} cx={dot.x} cy={dot.y} r="0.8" fill="#6E5BFF" opacity={dot.opacity} />
          ))}
          <circle cx="50" cy="50" r="8" fill="#A89BFF" opacity="0.85" />
        </svg>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: stage === 2 ? 1 : 0.12, scale: stage === 2 ? 1 : 0.96, y: stage === 2 ? 0 : 8 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <path d="M20 30 C34 22, 44 22, 52 32 S70 48, 80 42" fill="none" stroke="#6E5BFF" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
          <path d="M22 54 C38 44, 46 44, 56 54 S74 66, 83 58" fill="none" stroke="#9FA8FF" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
          <circle cx="52" cy="32" r="2.4" fill="#F8FAFC" />
          <circle cx="56" cy="54" r="2.4" fill="#F8FAFC" />
          <circle cx="80" cy="42" r="2.4" fill="#6E5BFF" />
          <circle cx="83" cy="58" r="2.4" fill="#6E5BFF" />
        </svg>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ opacity: stage === 3 ? 1 : 0.12, scale: stage === 3 ? 1 : 0.96, y: stage === 3 ? 0 : 8 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <div className="absolute inset-x-6 top-8 rounded-[1.4rem] border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl">
          <div className="mb-3 flex items-center justify-between text-sm text-slate-400">
            <span>Signal confidence</span>
            <span className="text-cyan-300">97.4%</span>
          </div>
          <div className="h-24 rounded-xl border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(110,91,255,0.16),transparent_35%)] p-3">
            <svg viewBox="0 0 100 40" className="h-full w-full">
              <path d="M2 30 C16 24, 28 18, 40 20 S60 34, 74 24 S90 10, 98 8" fill="none" stroke="#6E5BFF" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <div className="absolute bottom-8 left-6 right-6 rounded-[1.4rem] border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>Generated insight</span>
            <span className="text-[#6E5BFF]">Action ready</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">Large-scale anomalies were distilled into one executive-ready recommendation with clear operational priority.</p>
        </div>
      </motion.div>
    </div>
  );
}
