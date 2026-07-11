"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ProgressIndicator } from "./ProgressIndicator";
import { StageVisual } from "./StageVisual";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type StageItem = {
  id: number;
  title: string;
  description: string;
};

const stages: StageItem[] = [
  {
    id: 1,
    title: "Ingest Data",
    description: "Raw signals are captured and normalized into structured streams with stable context and provenance.",
  },
  {
    id: 2,
    title: "Analyze with AI",
    description: "The system correlates patterns, detects anomalies, and builds a coherent model of the environment.",
  },
  {
    id: 3,
    title: "Generate Insight",
    description: "Complexity is distilled into precise actions, recommendations, and confident decision support.",
  },
];

export function InsightFlowSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const visualRef = useRef<HTMLDivElement | null>(null);
  const [activeStage, setActiveStage] = useState(1);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const visual = visualRef.current;

    if (!section || !content || !visual) return;

    const ctx = gsap.context(() => {
      const stageCards = gsap.utils.toArray<HTMLElement>(".insight-stage-card");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=1800",
          scrub: 0.8,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            if (progress < 0.34) setActiveStage(1);
            else if (progress < 0.68) setActiveStage(2);
            else setActiveStage(3);
          },
        },
      });

      tl.fromTo(
        content,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
        0,
      )
        .fromTo(
          stageCards,
          { opacity: 0.45, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, stagger: 0.08, ease: "power3.out" },
          0.06,
        )
        .fromTo(
          visual,
          { opacity: 0.85, y: 10, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out" },
          0.04,
        );
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate min-h-screen overflow-hidden bg-[#0A0A0B] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,91,255,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(110,91,255,0.08),transparent_30%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center">
        <div className="lg:w-[46%]">
          <div className="mb-8 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#6E5BFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6E5BFF]" />
            Intelligence pipeline
          </div>
          <div className="mb-8 max-w-xl">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              From raw information to decisive action.
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-400">
              Each stage of the workflow transforms complexity into focused intelligence without losing clarity.
            </p>
          </div>

          <div ref={contentRef} className="flex gap-6">
            <div className="flex-shrink-0 pt-3">
              <ProgressIndicator activeStage={activeStage} />
            </div>
            <div className="flex-1 space-y-4">
              {stages.map((stage) => {
                const isActive = stage.id === activeStage;
                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0.55, y: isActive ? 0 : 6, scale: isActive ? 1 : 0.985 }}
                    whileHover={{ y: -2, x: 2, boxShadow: "0 12px 30px rgba(110,91,255,0.12)" }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`insight-stage-card w-full rounded-[1.25rem] border p-5 text-left transition ${
                      isActive
                        ? "border-[#6E5BFF]/30 bg-[#6E5BFF]/10 shadow-[0_0_0_1px_rgba(110,91,255,0.16)]"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                  >
                    <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
                      Stage {stage.id}
                    </div>
                    <div className="text-lg font-semibold text-slate-50">{stage.title}</div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{stage.description}</p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        <div ref={visualRef} className="flex-1">
          <StageVisual stage={activeStage} />
        </div>
      </div>
    </section>
  );
}
