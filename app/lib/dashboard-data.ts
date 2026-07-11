export const sidebarItems = [
  { id: "overview", label: "Overview", active: true },
  { id: "signals", label: "Signals" },
  { id: "workflows", label: "Workflows" },
  { id: "insights", label: "Insights" },
];

export const metrics = [
  {
    title: "Signal volume",
    value: "42.8M",
    delta: "+18.2%",
    note: "vs. last week",
    tone: "cyan",
  },
  {
    title: "Resolution time",
    value: "14m",
    delta: "-7.4%",
    note: "faster triage",
    tone: "violet",
  },
  {
    title: "Autonomy score",
    value: "91%",
    delta: "+6.1%",
    note: "policy coverage",
    tone: "cyan",
  },
  {
    title: "Forecast precision",
    value: "97.4%",
    delta: "+2.3%",
    note: "seasonal accuracy",
    tone: "violet",
  },
];

export const chartPoints = [32, 44, 39, 56, 61, 73, 68, 81];

export const insights = [
  "Route 18 high-volume anomalies to the orchestration queue before the next review cycle.",
  "Shift three flagged pipelines to the adaptive learning mode to improve forecast reliability.",
  "Surface procurement risk clusters in the north region for executive review by 16:00 UTC.",
];

export const records = [
  { id: "A-2048", source: "Multi-region telemetry", status: "Resolved", confidence: "98.2%" },
  { id: "B-4412", source: "SLA forecasting", status: "Monitoring", confidence: "95.6%" },
  { id: "C-1189", source: "Signal clustering", status: "Escalated", confidence: "92.1%" },
];
