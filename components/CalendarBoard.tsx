"use client";

import { useMemo, useState } from "react";
import { addDays, format } from "date-fns";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
import { createLaunchCalendar, getUrgency, shortIdeas } from "@/lib/shortGenerator";
import { persist, restore } from "@/lib/storage";

type CalendarSettings = {
  startOffset: number;
  sprintLength: number;
};

const STORAGE_KEY = "shortform-automator-calendar";

const DEFAULT_SETTINGS: CalendarSettings = {
  startOffset: 1,
  sprintLength: 28
};

export function CalendarBoard() {
  const [settings, setSettings] = useState<CalendarSettings>(() => restore(STORAGE_KEY, DEFAULT_SETTINGS));

  const startDate = useMemo(() => addDays(new Date(), settings.startOffset), [settings.startOffset]);
  const entries = useMemo(
    () => createLaunchCalendar(startDate, settings.sprintLength),
    [startDate, settings.sprintLength]
  );

  const grouped = entries.reduce<Record<string, typeof entries>>((acc, entry) => {
    const week = `Week ${Math.floor(entries.findIndex((item) => item.id === entry.id) / 3) + 1}`;
    acc[week] = acc[week] ? [...acc[week], entry] : [entry];
    return acc;
  }, {});

  const updateSettings = (partial: Partial<CalendarSettings>) => {
    const next = { ...settings, ...partial };
    setSettings(next);
    persist(STORAGE_KEY, next);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(320px,360px)]" id="calendar">
      <div className="rounded-3xl border border-slate-800/60 bg-slate-900/60 p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white">Release cadence</h3>
            <p className="text-sm text-slate-400">Generate a 2 to 4 week sprint and rotate across engineered pillars.</p>
          </div>
          <div className="rounded-full border border-brand-500/40 bg-brand-500/10 px-4 py-1 text-xs uppercase tracking-[0.3em] text-brand-100">
            {entries.length} shorts
          </div>
        </div>

        <div className="mt-6 grid gap-5 text-sm text-slate-300 sm:grid-cols-2">
          <SettingCard
            title="Start filming"
            icon={<CalendarIcon className="h-5 w-5 text-brand-200" />}
            description="Choose your kickoff and we’ll auto-align posting days."
          >
            <input
              type="range"
              min={0}
              max={7}
              value={settings.startOffset}
              onChange={(event) => updateSettings({ startOffset: Number(event.target.value) })}
              className="mt-4 w-full accent-brand-500"
            />
            <p className="mt-3 text-xs text-slate-400">
              {format(startDate, "EEE, MMM d")} • {settings.startOffset} day offset
            </p>
          </SettingCard>
          <SettingCard
            title="Sprint length"
            icon={<ClockIcon className="h-5 w-5 text-brand-200" />}
            description="We auto schedule every other day to protect production time."
          >
            <input
              type="range"
              min={14}
              max={42}
              step={2}
              value={settings.sprintLength}
              onChange={(event) => updateSettings({ sprintLength: Number(event.target.value) })}
              className="mt-4 w-full accent-brand-500"
            />
            <p className="mt-3 text-xs text-slate-400">{settings.sprintLength}-day runway</p>
          </SettingCard>
        </div>

        <div className="mt-8 grid gap-6">
          {Object.entries(grouped).map(([week, list]) => (
            <div key={week} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                <span>{week}</span>
                <span>{list.length} drops</span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((entry) => {
                  const idea = shortIdeas.find((item) => item.id === entry.ideaId);
                  const urgency = getUrgency(entry.date);
                  return (
                    <article
                      key={entry.id}
                      className="rounded-xl border border-slate-800/70 bg-slate-950/60 p-4 shadow-inner shadow-slate-950"
                    >
                      <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                        <span>{format(new Date(entry.date), "EEE • MMM d")}</span>
                        <UrgencyPill state={urgency} />
                      </div>
                      <p className="mt-3 text-sm font-medium text-slate-100">{idea?.hook}</p>
                      <ul className="mt-3 space-y-2 text-xs text-slate-400">
                        {idea?.outline.map((item) => (
                          <li key={item} className="rounded-lg border border-slate-800/50 bg-slate-900/40 p-2">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <aside className="flex flex-col gap-5 rounded-3xl border border-slate-800/60 bg-slate-950/60 p-6">
        <h4 className="text-base font-semibold text-white">Posting automations</h4>
        <ul className="space-y-4 text-sm text-slate-300">
          <li className="rounded-2xl border border-brand-500/30 bg-brand-500/10 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-brand-200">Auto reminders</p>
            <p className="mt-2">Sync the sprint to Notion or ClickUp. Each task carries script link, retention goal, and CTAs.</p>
          </li>
          <li className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Batch mode</p>
            <p className="mt-2">Batch similar shots by pillar. Record all hooks in 30 minutes, then B-roll, then overlays.</p>
          </li>
          <li className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Retention tracking</p>
            <p className="mt-2">Mark retention dips. The automator will pivot CTAs or proof segments automatically next sprint.</p>
          </li>
        </ul>
      </aside>
    </div>
  );
}

function SettingCard({
  title,
  description,
  icon,
  children
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <div className="flex items-center gap-3">
        <div className="rounded-full border border-brand-500/40 bg-brand-500/10 p-2">{icon}</div>
        <div>
          <p className="text-sm font-semibold text-slate-100">{title}</p>
          <p className="text-xs text-slate-400">{description}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function UrgencyPill({ state }: { state: ReturnType<typeof getUrgency> }) {
  const styles: Record<typeof state, string> = {
    due: "border-rose-500/40 bg-rose-500/10 text-rose-200",
    upcoming: "border-amber-500/40 bg-amber-500/10 text-amber-200",
    later: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
  };
  const label: Record<typeof state, string> = {
    due: "due",
    upcoming: "ready",
    later: "queued"
  };
  return (
    <span className={`rounded-full border px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.3em] ${styles[state]}`}>
      {label[state]}
    </span>
  );
}
