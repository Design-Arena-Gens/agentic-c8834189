import { ArrowPathRoundedSquareIcon, BoltIcon, CursorArrowRippleIcon } from "@heroicons/react/24/solid";
import { contentPillars, shortIdeas } from "@/lib/shortGenerator";

const iconMap = {
  hook: BoltIcon,
  proof: ArrowPathRoundedSquareIcon,
  challenge: CursorArrowRippleIcon
};

export function IdeaBoard() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,320px)]">
      <div className="rounded-3xl border border-slate-800/60 bg-slate-900/60 p-6 lg:p-8">
        <h3 className="text-lg font-semibold text-white">Niche-backed pillars</h3>
        <p className="mt-2 text-sm text-slate-400">
          Rotate across retention pillars to avoid fatigue and keep watch time curves healthy. Assign scripts to each lane.
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {contentPillars.map((pillar) => (
            <article key={pillar.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 shadow-inner shadow-slate-950">
              <span className="text-xs uppercase tracking-[0.3em] text-brand-200">Pillar</span>
              <h4 className="mt-2 text-xl font-semibold text-white">{pillar.title}</h4>
              <p className="mt-2 text-sm text-slate-300">{pillar.description}</p>
              <p className="mt-4 rounded-xl border border-brand-400/30 bg-brand-500/10 p-3 text-xs uppercase tracking-[0.2em] text-brand-100">
                {pillar.angle}
              </p>
            </article>
          ))}
        </div>
      </div>
      <aside className="flex flex-col gap-4 rounded-3xl border border-slate-800/70 bg-slate-900/60 p-6">
        <h4 className="text-base font-semibold text-white">AI momentum cues</h4>
        <p className="text-sm text-slate-400">
          Lean on these theme starters when you need rapid iteration. Each idea is pre-configured with retention devices.
        </p>
        <div className="space-y-4">
          {shortIdeas.map((idea) => {
            const type = idea.pillarId === "hook-lab" ? "hook" : idea.pillarId === "proof-stack" ? "proof" : "challenge";
            const Icon = iconMap[type];
            return (
              <article key={idea.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-brand-500/20 p-2 text-brand-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Hook</p>
                </div>
                <p className="mt-3 text-sm font-medium text-slate-100">{idea.hook}</p>
                <ul className="mt-3 space-y-2 text-xs text-slate-400">
                  {idea.outline.map((item) => (
                    <li key={item} className="rounded-xl border border-slate-800 bg-slate-900/60 p-2">
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-brand-200">Retention device</p>
                <p className="mt-1 text-xs text-brand-100">{idea.retentionDevice}</p>
              </article>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
