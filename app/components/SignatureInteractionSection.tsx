"use client";

import { motion } from "framer-motion";

const constellationNodes = [
  { x: 150, y: 220, label: "Signal" },
  { x: 325, y: 120, label: "Context" },
  { x: 510, y: 220, label: "Intent" },
  { x: 365, y: 370, label: "Outcome" },
  { x: 690, y: 320, label: "Action" },
];

const insightCards = [
  { title: "Pattern emergence", text: "Sparse inputs align into a coherent operational model." },
  { title: "Confidence layer", text: "Context and intent sharpen decision quality in real time." },
];

export function SignatureInteractionSection() {
  return (
    <section id="signature" className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-24 sm:px-8 lg:px-10 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(110,231,255,0.11),transparent_42%),radial-gradient(circle_at_20%_20%,rgba(110,91,255,0.15),transparent_28%),radial-gradient(circle_at_80%_80%,rgba(110,231,255,0.08),transparent_24%)]" />
      <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] [background-size:56px_56px]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <div className="mb-5 flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#6E5BFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6E5BFF]" />
            Signature Interaction
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.7rem]">
            Data scattered across systems begins to organize itself into meaning.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-400">
            A quiet, cinematic layer where signals resolve into trust, context, and momentum.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 w-full"
        >
          <div className="relative mx-auto overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/55 p-6 shadow-[0_35px_140px_rgba(2,8,23,0.62)] backdrop-blur-xl sm:p-8 lg:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(110,231,255,0.12),transparent_60%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
              <div className="max-w-xl text-left">
                <p className="text-sm font-medium uppercase tracking-[0.32em] text-slate-500">
                  Data Constellation
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Every signal arrives as a fragment. The system turns it into a clear path.
                </h3>
                <p className="mt-4 text-base leading-8 text-slate-400">
                  Built to feel observably intelligent — calm enough for enterprise, striking enough to feel like a future product.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <div className="rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                    Live signal mapping
                  </div>
                  <div className="rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300">
                    Adaptive reasoning
                  </div>
                </div>
              </div>

              <div className="relative min-h-[420px] rounded-[1.7rem] border border-white/10 bg-[linear-gradient(135deg,rgba(7,12,24,0.96),rgba(15,23,42,0.9))] p-4 sm:p-6">
                <div className="absolute inset-0 rounded-[1.7rem] bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(110,91,255,0.14),transparent_28%)]" />

                <svg viewBox="0 0 760 460" className="relative h-full w-full" aria-label="Data constellation diagram">
                  <circle cx="380" cy="230" r="132" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                  <circle cx="380" cy="230" r="188" fill="none" stroke="rgba(110,231,255,0.16)" strokeWidth="1" />
                  <path d="M150 220 L325 120 L510 220 L365 370 Z" fill="none" stroke="rgba(110,91,255,0.3)" strokeWidth="1.5" strokeDasharray="4 6" />
                  <path d="M325 120 L690 320" stroke="rgba(110,231,255,0.24)" strokeWidth="1.5" />
                  <path d="M150 220 L365 370" stroke="rgba(110,231,255,0.24)" strokeWidth="1.5" />
                  <path d="M510 220 L690 320" stroke="rgba(110,91,255,0.26)" strokeWidth="1.5" />

                  {constellationNodes.map((node, index) => (
                    <g key={node.label}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="24"
                        fill="rgba(8,15,31,0.92)"
                        stroke={index % 2 === 0 ? "rgba(110,231,255,0.72)" : "rgba(110,91,255,0.72)"}
                        strokeWidth="1.4"
                      />
                      <circle cx={node.x} cy={node.y} r="8" fill={index % 2 === 0 ? "#6EE7FF" : "#6E5BFF"} />
                      <circle cx={node.x} cy={node.y} r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                    </g>
                  ))}
                </svg>

                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.1, duration: 0.65 }}
                  className="absolute left-4 top-4 rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-left shadow-xl backdrop-blur"
                >
                  <p className="text-[0.7rem] uppercase tracking-[0.28em] text-slate-500">Signal density</p>
                  <p className="mt-1 text-lg font-semibold text-white">84.2% coherence</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.16, duration: 0.65 }}
                  className="absolute bottom-4 right-4 max-w-[220px] rounded-2xl border border-white/10 bg-slate-950/75 px-4 py-3 text-left shadow-xl backdrop-blur"
                >
                  <p className="text-[0.7rem] uppercase tracking-[0.28em] text-slate-500">Interpretation layer</p>
                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    Complex signals resolve into a single fluent decision surface.
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="relative mt-8 grid gap-4 md:grid-cols-2">
              {insightCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                  className="rounded-[1.2rem] border border-white/10 bg-white/[0.03] px-5 py-4 text-left backdrop-blur"
                >
                  <p className="text-sm font-semibold text-white">{card.title}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-400">{card.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
