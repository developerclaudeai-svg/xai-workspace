"use client";

import { motion } from "framer-motion";

type FrameVariant = "default" | "hover";

type SidebarItem = {
  label: string;
  icon: string;
  active?: boolean;
  hovered?: boolean;
};

type StatMetric = {
  label: string;
  value: string;
  delta: string;
  tone: "cyan" | "violet";
  highlighted?: boolean;
};

type TableRecord = {
  workflow: string;
  source: string;
  status: string;
  confidence: string;
};

const sidebarItems: SidebarItem[] = [
  { label: "Dashboard", icon: "◉", active: true },
  { label: "Analytics", icon: "◌" },
  { label: "Data Sources", icon: "◌" },
  { label: "Automations", icon: "◌" },
  { label: "Reports", icon: "◌" },
  { label: "Settings", icon: "◌", hovered: true },
];

const metrics: StatMetric[] = [
  { label: "Data Processed", value: "8.4 TB", delta: "+12.4%", tone: "cyan" },
  { label: "Insights Generated", value: "1,284", delta: "+8.2%", tone: "violet" },
  { label: "Accuracy", value: "97.8%", delta: "+1.4%", tone: "cyan" },
  { label: "Active Models", value: "24", delta: "+3", tone: "violet", highlighted: true },
];

const tableRows: TableRecord[] = [
  { workflow: "Signal Fusion", source: "Telemetry", status: "Healthy", confidence: "98.1%" },
  { workflow: "Entity Linking", source: "Docs", status: "Review", confidence: "95.6%" },
  { workflow: "Anomaly Scan", source: "Alerts", status: "Stable", confidence: "97.2%" },
  { workflow: "Forecast Sync", source: "Ops", status: "Live", confidence: "96.8%" },
  { workflow: "Risk Routing", source: "Events", status: "Queued", confidence: "94.7%" },
];

function SidebarNavItem({ item, variant }: { item: SidebarItem; variant: FrameVariant }) {
  const isActive = item.active;
  const isHovered = variant === "hover" && item.hovered;

  return (
    <motion.button
      whileHover={variant === "hover" ? { x: 2, scale: 1.01 } : { scale: 1.005 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition ${
        isActive
          ? "bg-[#6EE7FF]/12 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(110,231,255,0.18)]"
          : isHovered
            ? "bg-white/8 text-slate-100"
            : "text-slate-400 hover:bg-white/6 hover:text-slate-200"
      }`}
    >
      <span className={`flex h-7 w-7 items-center justify-center rounded-full border text-[0.7rem] ${isActive ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300" : "border-white/10 bg-white/5 text-slate-400"}`}>
        {item.icon}
      </span>
      <span className="truncate">{item.label}</span>
    </motion.button>
  );
}

function StatCard({ metric, variant }: { metric: StatMetric; variant: FrameVariant }) {
  const isHighlighted = variant === "hover" && metric.highlighted;

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.008, boxShadow: "0 14px 34px rgba(6,10,20,0.24)" }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-[1.2rem] border p-4 backdrop-blur-xl ${
        isHighlighted
          ? "border-[#6EE7FF]/35 bg-slate-950/80 shadow-[0_0_0_1px_rgba(110,231,255,0.16)]"
          : "border-white/10 bg-slate-950/70"
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-400">{metric.label}</p>
        <span className={`rounded-full px-2.5 py-1 text-[0.68rem] font-medium ${metric.tone === "cyan" ? "bg-cyan-400/10 text-cyan-300" : "bg-violet-500/10 text-violet-300"}`}>
          {metric.delta}
        </span>
      </div>
      <p className="text-2xl font-semibold tracking-tight text-white">{metric.value}</p>
      <p className="mt-2 text-sm text-slate-500">Updated 2m ago</p>
    </motion.div>
  );
}

function TableRow({ record, index }: { record: TableRecord; index: number }) {
  return (
    <div className={`grid grid-cols-[1.2fr_1fr_0.8fr_0.8fr] gap-3 px-4 py-3 text-sm ${index % 2 === 0 ? "bg-white/[0.03]" : "bg-transparent"}`}>
      <div className="text-slate-200">{record.workflow}</div>
      <div className="text-slate-400">{record.source}</div>
      <div className="text-slate-400">{record.status}</div>
      <div className="text-cyan-300">{record.confidence}</div>
    </div>
  );
}

function DashboardFrame({ variant }: { variant: FrameVariant }) {
  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-950/50 shadow-[0_35px_120px_rgba(2,8,23,0.46)] backdrop-blur">
      <div className="border-b border-white/10 bg-slate-950/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <div className="ml-3 flex items-center rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-[0.7rem] uppercase tracking-[0.3em] text-slate-400">
            {variant === "default" ? "Frame A — Default state" : "Frame B — Hover / Active state"}
          </div>
        </div>
      </div>

      <div className="flex min-h-[540px] flex-col lg:flex-row">
        <aside className="w-full border-b border-white/10 bg-[#0B1220] p-4 lg:w-[220px] lg:border-b-0 lg:border-r">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
              X
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.24em] text-white uppercase">XAI</p>
              <p className="text-xs text-slate-500">Workspace</p>
            </div>
          </div>

          <nav className="flex flex-col gap-2">
            {sidebarItems.map((item) => (
              <SidebarNavItem key={item.label} item={item} variant={variant} />
            ))}
          </nav>
        </aside>

        <div className="flex-1 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.08),transparent_30%)] p-4 sm:p-5">
          <header className="mb-4 flex items-center justify-between rounded-[1.15rem] border border-white/10 bg-slate-950/70 px-4 py-3">
            <div>
              <p className="text-sm text-slate-400">Intelligence workspace</p>
              <p className="text-lg font-semibold text-white">Autonomous operations</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300">Live</div>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/25 bg-cyan-400/10 text-sm font-semibold text-cyan-300">
                AD
              </div>
            </div>
          </header>

          <div className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-4">
              <div className="grid gap-3 md:grid-cols-2">
                {metrics.map((metric) => (
                  <StatCard key={metric.label} metric={metric} variant={variant} />
                ))}
              </div>

              <div className="rounded-[1.2rem] border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Signal quality</p>
                    <p className="text-lg font-semibold text-white">Decision confidence trend</p>
                  </div>
                  <div className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-sm text-violet-300">
                    Stable
                  </div>
                </div>
                <div className="h-36 rounded-[1rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.12),transparent_36%)] p-4">
                  <svg viewBox="0 0 100 60" className="h-full w-full" aria-label="Line chart">
                    <path d="M0 46 C12 44, 18 38, 28 34 S44 27, 54 30 S72 42, 82 32 S92 18, 100 16" fill="none" stroke="#6EE7FF" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M0 46 C12 44, 18 38, 28 34 S44 27, 54 30 S72 42, 82 32 S92 18, 100 16 L100 60 L0 60 Z" fill="url(#gradient)" opacity="0.18" />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#6EE7FF" />
                        <stop offset="100%" stopColor="#111827" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-[1.2rem] border border-white/10 bg-slate-950/70 p-4 backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Workflow queue</p>
                    <p className="text-lg font-semibold text-white">Latest operations</p>
                  </div>
                  <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
                    Auto
                  </div>
                </div>
                <div className="overflow-hidden rounded-[1rem] border border-white/10">
                  <div className="grid grid-cols-[1.2fr_1fr_0.8fr_0.8fr] gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-slate-500">
                    <div>Workflow</div>
                    <div>Source</div>
                    <div>Status</div>
                    <div>Confidence</div>
                  </div>
                  {tableRows.map((record, index) => (
                    <TableRow key={record.workflow} record={record} index={index} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function IntelligenceDashboardPreviewSection() {
  return (
    <section id="preview" className="relative isolate overflow-hidden bg-[#0F172A] px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,91,255,0.12),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(110,231,255,0.1),transparent_26%)]" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center">
        <div className="mb-10 max-w-3xl text-center">
          <div className="mb-5 flex items-center justify-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.34em] text-[#6E5BFF]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6E5BFF]" />
            Intelligence Dashboard Preview
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            A premium operating surface for high-trust AI workflows.
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-400">
            Calm, precise, and product-focused — designed to feel like a real workspace rather than a marketing mockup.
          </p>
        </div>

        <div className="w-full">
          <DashboardFrame variant="default" />
        </div>
      </div>
    </section>
  );
}
