"use client";

import { ChartBarIcon, PresentationChartLineIcon, WrenchScrewdriverIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";

const metrics = [
  {
    label: "Average view duration",
    value: "34.8s",
    change: "+12.5%",
    insight: "Hooks with social proof anchors preserve 11s more retention.",
    icon: ChartBarIcon
  },
  {
    label: "Scroll stop rate",
    value: "58%",
    change: "+8.2%",
    insight: "Start with a visually noisy background for the first 1.8 seconds.",
    icon: PresentationChartLineIcon
  },
  {
    label: "CTA conversion",
    value: "17%",
    change: "+4.1%",
    insight: "Pair the CTA with a swipe-level reward, not the follow button.",
    icon: WrenchScrewdriverIcon
  }
];

export function AnalyticsPanel() {
  return (
    <div className="rounded-3xl border border-slate-800/60 bg-slate-900/60 p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Signal intelligence</h3>
          <p className="text-sm text-slate-400">
            Drop in channel analytics to see which segments over-index. The automator adapts the next sprint instantly.
          </p>
        </div>
        <span className="rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-brand-100">
          Auto insights
        </span>
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {metrics.map((metric) => (
          <motion.article
            key={metric.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.3em] text-brand-100">
              <metric.icon className="h-4 w-4" />
              Metric
            </div>
            <p className="mt-3 text-xs uppercase tracking-[0.3em] text-slate-400">{metric.label}</p>
            <div className="mt-2 flex items-end gap-2">
              <p className="text-3xl font-semibold text-white">{metric.value}</p>
              <span className="text-sm font-semibold text-emerald-300">{metric.change}</span>
            </div>
            <p className="mt-3 text-sm text-slate-300">{metric.insight}</p>
            <div className="pointer-events-none absolute -bottom-10 right-0 h-44 w-44 rounded-full bg-brand-500/10 blur-3xl" />
          </motion.article>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-6 text-sm text-brand-50 shadow-inner shadow-brand-900/30">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-200">Feedback automations</p>
        <p className="mt-3">
          Drop raw retention data (CSV or paste). The system tags drop-offs, shifts weight towards your proven segments, and refreshes CTA scripts. Export ready-to-film scripts with updated beats in seconds.
        </p>
      </div>
    </div>
  );
}
