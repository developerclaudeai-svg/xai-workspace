"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DashboardPreview } from "./DashboardPreview";
import { ProgressIndicator } from "./ProgressIndicator";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type StageItem = {
  id: number;
  title: string;
  description: string;
};

const stageCopy: StageItem[] = [
  {
    id: 1,
    title: "Ingest Data",
    description: "Raw telemetry and operational signals are collected into a coherent stream with full context and traceability.",
  },
  {
    id: 2,
    title: "Analyze with AI",
    description: "Patterns are correlated, anomalies are isolated, and the system builds an explainable model of the environment.",
  },
  {
    id: 3,
    title: "Generate Insight",
    description: "Complexity is distilled into decision-ready recommendations that can be understood and acted on immediately.",
  },
];

function getStageFromProgress(progress: number) {
  if (progress < 0.33) return 1;
  if (progress < 0.66) return 2;
  return 3;
}

export function InsightFlow() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [activeStage, setActiveStage] = useState(1);

  const stageContent = useMemo(() => stageCopy, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".insight-flow-card");

      const trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=1800",
        scrub: shouldReduceMotion ? false : 0.82,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextProgress = self.progress;
          const clamped = Math.min(Math.max(nextProgress, 0), 1);
          const nextStage = getStageFromProgress(clamped);
          setProgress((previous) => (previous === clamped ? previous : clamped));
          setActiveStage((previous) => (previous === nextStage ? previous : nextStage));
        },
      });

      if (!shouldReduceMotion) {
        const timeline = gsap.timeline({
          scrollTrigger: trigger,
        });

        timeline
          .fromTo(
            content,
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
            0,
          )
          .fromTo(
            cards,
            { opacity: 0.45, y: 16 },
            { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" },
            0.04,
          );
      }

      return () => {
        trigger.kill();
      };
    }, section);

    return () => {
      ctx.revert();
    };
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      aria-label="Insight flow"
      className="relative isolate min-h-screen overflow-hidden bg-[#0F172A] px-6 py-24 sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,91,255,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(110,231,255,0.1),transparent_28%)]" />
      <div className="absolute inset-0 opacity-[0.1] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:60px_60px]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-16 lg:grid-cols-[0.98fr_1.02fr]">
        <div ref={contentRef} className="max-w-2xl">
          <motion.header
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10"
          >
            <div className="mb-6 flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#6E5BFF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6E5BFF]" />
              Intelligence pipeline
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              From raw information to decisive action.
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-8 text-slate-400">
              The workflow remains calm and linear while each stage reveals a clearer layer of intelligence.
            </p>
          </motion.header>

          <div className="flex gap-6">
            <div className="flex-shrink-0 pt-2">
              <ProgressIndicator activeStage={activeStage} />
            </div>
            <div className="flex-1 space-y-4">
              {stageContent.map((stage) => {
                const isActive = stage.id === activeStage;

                return (
                  <motion.div
                    key={stage.id}
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.005, borderColor: "rgba(110,91,255,0.4)" }}
                    className={`insight-flow-card rounded-[1.25rem] border p-5 text-left ${
                      isActive
                        ? "border-[#6E5BFF]/30 bg-[#6E5BFF]/10 shadow-[0_0_0_1px_rgba(110,91,255,0.16)]"
                        : "border-white/10 bg-white/[0.03]"
                    }`}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                    animate={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: isActive ? 1 : 0.55, y: isActive ? 0 : 6, scale: isActive ? 1 : 0.985 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
                      Stage {stage.id}
                    </div>
                    <div className="text-lg font-semibold text-white">{stage.title}</div>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{stage.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="w-full">
          <motion.div
            whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.005 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-[1.75rem] border border-white/10 bg-slate-950/45 p-3 shadow-[0_24px_90px_rgba(2,8,23,0.45)] backdrop-blur"
          >
            <div className="relative h-[440px] overflow-hidden rounded-[1.35rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(110,231,255,0.16),transparent_50%),linear-gradient(135deg,#111827,#0F172A)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(110,91,255,0.16),transparent_60%)]" />
              <Canvas camera={{ position: [0, 0, 5.2], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={0.6} />
                <directionalLight position={[2, 3, 2]} intensity={0.8} color="#6EE7FF" />
                <DashboardPreview progress={progress} />
              </Canvas>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-4">
                <div className="rounded-full border border-white/10 bg-slate-950/50 px-4 py-2 text-[0.68rem] uppercase tracking-[0.3em] text-slate-400 backdrop-blur">
                  {stageCopy[activeStage - 1]?.title ?? "Ingest Data"}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
