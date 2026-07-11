"use client";

import { motion } from "framer-motion";

type ProgressIndicatorProps = {
  activeStage: number;
};

const stages = ["Ingest", "Analyze", "Insight"];

export function ProgressIndicator({ activeStage }: ProgressIndicatorProps) {
  return (
    <div className="flex flex-col items-center gap-3" aria-label="Section progress">
      <div className="relative flex h-28 flex-col items-center justify-between">
        <div className="absolute inset-y-0 w-px bg-white/10" />
        {stages.map((stage, index) => {
          const isActive = index + 1 === activeStage;
          const isPassed = index + 1 < activeStage;

          return (
            <motion.div
              key={stage}
              initial={false}
              animate={{
                scale: isActive ? 1.12 : 0.95,
                opacity: isActive ? 1 : isPassed ? 0.72 : 0.35,
                boxShadow: isActive ? "0 0 0 6px rgba(110,91,255,0.16)" : "0 0 0 0px rgba(0,0,0,0)",
              }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className={`relative z-10 h-3 w-3 rounded-full ${isActive ? "bg-[#6E5BFF]" : isPassed ? "bg-white/50" : "bg-white/20"}`}
            />
          );
        })}
      </div>
      <div className="text-[0.68rem] uppercase tracking-[0.35em] text-slate-500">
        {stages[activeStage - 1]}
      </div>
    </div>
  );
}
