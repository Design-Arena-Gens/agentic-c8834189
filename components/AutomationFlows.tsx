import { CpuChipIcon, RocketLaunchIcon, Squares2X2Icon } from "@heroicons/react/24/outline";

const flows = [
  {
    id: "idea-to-script",
    title: "Idea → Script → Shotlist",
    description: "Ingest rough hooks. Automator builds the script, shot prompts, and CTA variations.",
    phases: [
      { step: "Capture hook", detail: "Quick drop from iOS shortcut or Notion intake." },
      { step: "Script generation", detail: "Auto builds tone-balanced segments + overlays." },
      { step: "Shotlist", detail: "Exports hero shots + B-roll, timed to soundtrack hint." }
    ],
    icon: RocketLaunchIcon
  },
  {
    id: "batch-capture",
    title: "Batch capture workflow",
    description: "Group shorts by pillar, then automation sequences prompts and capture order.",
    phases: [
      { step: "Stack hooks", detail: "Record 5 hooks back-to-back with teleprompter view." },
      { step: "Cinematic B-roll", detail: "Auto-suggests matching B-roll checklist per short." },
      { step: "Overlay cues", detail: "Creates overlay script with timecodes." }
    ],
    icon: Squares2X2Icon
  },
  {
    id: "retention-loop",
    title: "Retention feedback loop",
    description: "Pipe watch metrics into the automator and adapt future script weightings.",
    phases: [
      { step: "Import analytics", detail: "Drop CSV or paste analytics. We'll auto-parse." },
      { step: "Tag retention dips", detail: "Highlight drop-offs per segment." },
      { step: "Adjust segments", detail: "Auto rebalance future scripts around dips." }
    ],
    icon: CpuChipIcon
  }
];

export function AutomationFlows() {
  return (
    <div className="rounded-3xl border border-slate-800/60 bg-slate-900/60 p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Automation flows</h3>
          <p className="text-sm text-slate-400">Deploy modular workflows that keep ideas compounding and the edit pipeline full.</p>
        </div>
        <span className="rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-brand-100">
          Ready-to-run
        </span>
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {flows.map((flow) => (
          <article key={flow.id} className="relative overflow-hidden rounded-2xl border border-slate-800/70 bg-slate-950/70 p-5 shadow-inner shadow-slate-950">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-brand-100">
              <flow.icon className="h-4 w-4" />
              Flow
            </div>
            <h4 className="mt-4 text-xl font-semibold text-white">{flow.title}</h4>
            <p className="mt-2 text-sm text-slate-400">{flow.description}</p>
            <ul className="mt-4 space-y-3 text-xs text-slate-300">
              {flow.phases.map((phase) => (
                <li key={phase.step} className="rounded-xl border border-slate-800 bg-slate-900/60 p-3">
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-200">{phase.step}</p>
                  <p className="mt-1">{phase.detail}</p>
                </li>
              ))}
            </ul>
            <div className="pointer-events-none absolute -top-20 right-0 h-48 w-48 rounded-full bg-brand-500/10 blur-3xl" />
          </article>
        ))}
      </div>
    </div>
  );
}
