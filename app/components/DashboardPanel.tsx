"use client";

import { motion, useReducedMotion } from "framer-motion";
import { metrics, insights, records, sidebarItems } from "../lib/dashboard-data";

function MetricCard({ metric, index }: { metric: (typeof metrics)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -2, scale: 1.008, boxShadow: "0 12px 34px rgba(6,10,20,0.24)" }}
      className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-slate-400">{metric.title}</p>
        <span className={`rounded-full px-2.5 py-1 text-[0.68rem] font-medium ${metric.tone === "cyan" ? "bg-cyan-400/10 text-cyan-300" : "bg-violet-500/10 text-violet-300"}`}>
          {metric.delta}
        </span>
      </div>
      <p className="text-2xl font-semibold text-slate-50">{metric.value}</p>
      <p className="mt-2 text-sm text-slate-500">{metric.note}</p>
    </motion.div>
  );
}

function ChartPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -1.5, scale: 1.004 }}
      transition={{ delay: 0.24, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur-xl"
    >
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Signal confidence</p>
          <p className="text-lg font-semibold text-slate-50">Autonomous decision quality</p>
        </div>
        <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">Live</div>
      </div>
      <div className="h-36 rounded-xl border border-white/8 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.1),transparent_40%)] p-4">
        <svg viewBox="0 0 100 60" className="h-full w-full" aria-label="Line chart showing AI signal quality">
          <motion.path
            d="M0 50 C10 46, 18 36, 26 34 S40 28, 48 32 S64 48, 72 40 S86 20, 100 12"
            fill="none"
            stroke="#6EE7FF"
            strokeWidth="1.8"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.95 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M0 50 C10 46, 18 36, 26 34 S40 28, 48 32 S64 48, 72 40 S86 20, 100 12 L100 60 L0 60 Z"
            fill="url(#gradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6EE7FF" />
              <stop offset="100%" stopColor="#111827" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}

function InsightsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -1.5, scale: 1.004 }}
      transition={{ delay: 0.32, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">AI insights</p>
          <p className="text-lg font-semibold text-slate-50">Recommended actions</p>
        </div>
        <div className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-sm text-violet-300">Auto</div>
      </div>
      <div className="space-y-3">
        {insights.map((item) => (
          <div key={item} className="rounded-xl border border-white/8 bg-white/5 p-3 text-sm leading-6 text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function RecordsTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -1.5, scale: 1.004 }}
      transition={{ delay: 0.4, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 backdrop-blur-xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">Processed records</p>
          <p className="text-lg font-semibold text-slate-50">Latest intelligence events</p>
        </div>
        <p className="text-sm text-slate-500">Synced 2m ago</p>
      </div>
      <div className="overflow-hidden rounded-xl border border-white/8">
        <table className="min-w-full text-left text-sm text-slate-300">
          <thead className="bg-white/5 text-slate-400">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Source</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-t border-white/8 bg-slate-950/40">
                <td className="px-3 py-3 text-slate-50">{record.id}</td>
                <td className="px-3 py-3">{record.source}</td>
                <td className="px-3 py-3">{record.status}</td>
                <td className="px-3 py-3">{record.confidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export function DashboardPanel() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 1, scale: 1, y: [0, -1.8, 0], rotate: [0, 0.2, 0] }}
      transition={shouldReduceMotion ? { duration: 0.7, ease: [0.22, 1, 0.36, 1] } : { duration: 7.8, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatType: "mirror" }}
      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.008, rotate: -0.1 }}
      className="relative h-full overflow-hidden rounded-[1.7rem] border border-white/10 bg-[linear-gradient(135deg,rgba(17,24,39,0.95),rgba(7,11,20,0.92))] p-3 shadow-[0_24px_80px_rgba(3,8,20,0.45)] backdrop-blur-2xl"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        animate={shouldReduceMotion ? { opacity: 0.22 } : { opacity: [0.18, 0.34, 0.18] }}
        transition={shouldReduceMotion ? { duration: 0.7 } : { duration: 5.4, ease: [0.22, 1, 0.36, 1], repeat: Infinity, repeatType: "mirror" }}
        style={{ background: "radial-gradient(circle at top left, rgba(110,231,255,0.2), transparent 42%), radial-gradient(circle at bottom right, rgba(124,92,252,0.16), transparent 38%)" }}
      />
      <div className="relative flex h-full gap-3">
        <aside className="flex w-48 flex-col justify-between rounded-[1.25rem] border border-white/10 bg-slate-950/60 p-4">
          <div>
            <div className="mb-7 flex items-center gap-3 text-sm font-semibold tracking-[0.2em] text-slate-200 uppercase">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">X</span>
              XAI
            </div>
            <nav className="space-y-1">
              {sidebarItems.map((item) => (
                <button key={item.id} className={`flex w-full items-center rounded-xl px-3 py-2 text-sm text-left transition ${item.active ? "bg-cyan-400/10 text-cyan-300" : "text-slate-400 hover:bg-white/5 hover:text-slate-200"}`}>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="rounded-xl border border-white/8 bg-white/5 p-3 text-sm text-slate-400">
            <p className="text-slate-200">Orchestration ready</p>
            <p className="mt-1 text-xs text-slate-500">12 agents active</p>
          </div>
        </aside>

        <div className="flex-1 rounded-[1.25rem] border border-white/10 bg-slate-950/40 p-4">
          <header className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 backdrop-blur">
            <div>
              <p className="text-sm text-slate-400">Intelligence workspace</p>
              <p className="text-lg font-semibold text-slate-50">Autonomous operations</p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
              <span className="h-2 w-2 rounded-full bg-cyan-300" />
              Syncing
            </div>
          </header>

          <div className="grid gap-3 xl:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-3">
              <div className="grid gap-3 md:grid-cols-2">
                {metrics.map((metric, index) => (
                  <MetricCard key={metric.title} metric={metric} index={index} />
                ))}
              </div>
              <ChartPanel />
            </div>
            <div className="space-y-3">
              <InsightsPanel />
              <RecordsTable />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
