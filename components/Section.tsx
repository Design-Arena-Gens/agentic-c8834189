"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

type SectionProps = {
  title: string;
  eyebrow?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Section({ title, eyebrow, actions, children, className }: SectionProps) {
  return (
    <section className={clsx("relative overflow-hidden rounded-3xl border border-slate-800/60 bg-slate-900/40 p-8 shadow-xl shadow-slate-900/20 backdrop-blur-md", "gradient-border", "noise", className)}>
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          {eyebrow ? <span className="text-xs uppercase tracking-[0.25em] text-brand-300">{eyebrow}</span> : null}
          <h2 className="text-2xl font-semibold text-slate-50 lg:text-3xl">{title}</h2>
        </div>
        {actions ? <div className="flex flex-wrap items-center gap-2 text-sm text-slate-300">{actions}</div> : null}
      </div>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10"
      >
        {children}
      </motion.div>
      <div className="pointer-events-none absolute -top-40 right-0 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 left-12 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
    </section>
  );
}
