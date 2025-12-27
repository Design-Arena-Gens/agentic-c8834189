import { SparklesIcon, PlayCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <div className="relative z-20 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/60 p-10 pb-16 shadow-glow shadow-slate-900/40">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/40 bg-brand-500/10 px-3 py-1 text-sm text-brand-100">
            <SparklesIcon className="h-4 w-4" />
            YouTube Shorts Automation Studio
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Launch 30 days of YouTube Shorts without touching a blank script.
          </h1>
          <p className="max-w-xl text-lg text-slate-300">
            ShortForm Automator maps your pillars, builds retention-first scripts, and creates a release calendar in one place.
            Keep the camera rolling while the system handles ideation, structure, and performance loops.
          </p>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="#script"
              className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2 font-medium text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400"
            >
              <SparklesIcon className="h-4 w-4" />
              Generate script
            </Link>
            <Link
              href="#calendar"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-5 py-2 font-medium text-slate-200 transition hover:border-brand-500/50 hover:text-white"
            >
              <PlayCircleIcon className="h-4 w-4" />
              Build release sprint
            </Link>
          </div>
          <ul className="grid gap-4 text-sm text-slate-400 sm:grid-cols-3">
            <li className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-base font-semibold text-slate-100">Hook intelligence</p>
              <p>Auto-layer hooks matched to your niche and viewer retention curve.</p>
            </li>
            <li className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-base font-semibold text-slate-100">Adaptive flows</p>
              <p>Actionable timelines that flex around trending angles instantly.</p>
            </li>
            <li className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
              <p className="text-base font-semibold text-slate-100">Auto proof stack</p>
              <p>Trigger proof blocks, social receipts, and clean CTAs by default.</p>
            </li>
          </ul>
        </div>
        <div className="relative mx-auto flex w-full max-w-lg flex-col gap-6">
          <div className="relative overflow-hidden rounded-3xl border border-brand-500/40 bg-slate-900/70 p-6 shadow-2xl shadow-brand-600/20">
            <div className="relative z-10 space-y-3 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-300 via-sky-400 to-pink-500" />
                <div>
                  <p className="text-xs uppercase tracking-[0.4em] text-brand-200">automations</p>
                  <p className="text-lg font-semibold text-white">Short Sprint • Week 01</p>
                </div>
              </div>
              <div className="grid gap-2">
                <AutomationRow label="Pillar coverage" value="3 / 3" progress={100} />
                <AutomationRow label="Scripts generated" value="12" progress={70} />
                <AutomationRow label="Retention cues" value="27" progress={84} />
              </div>
            </div>
            <GradientOrb className="left-24 top-12 bg-sky-400/30" />
            <GradientOrb className="right-4 top-10 bg-brand-500/30 blur-xl" />
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 p-6 pr-16">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Momentum signal</p>
            <p className="mt-3 text-3xl font-semibold text-white">+248% watch time</p>
            <p className="mt-2 text-sm text-slate-400">Compounded across the last 9 Shorts with 34s avg retention.</p>
            <Image
              src="https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=640&q=80"
              alt="Dashboard preview"
              width={320}
              height={200}
              className="pointer-events-none absolute -right-16 -top-6 h-44 w-44 rotate-12 rounded-3xl border border-brand-400/40 object-cover opacity-90 shadow-2xl shadow-brand-700/30"
            />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
    </div>
  );
}

function AutomationRow({ label, value, progress }: { label: string; value: string; progress: number }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-3">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-400">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-slate-800">
        <div
          style={{ width: `${progress}%` }}
          className="h-full rounded-full bg-gradient-to-r from-brand-400 via-sky-400 to-fuchsia-400"
        />
      </div>
    </div>
  );
}

function GradientOrb({ className }: { className: string }) {
  return <div className={`pointer-events-none absolute h-40 w-40 rounded-full blur-3xl ${className}`} />;
}
