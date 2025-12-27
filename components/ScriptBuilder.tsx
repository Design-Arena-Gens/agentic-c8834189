"use client";

import { useMemo, useState } from "react";
import { ClipboardDocumentCheckIcon, ClipboardDocumentIcon, InformationCircleIcon, SpeakerWaveIcon } from "@heroicons/react/24/outline";
import { z } from "zod";
import clsx from "clsx";
import { generateScript, GeneratedScript, ScriptSegment } from "@/lib/shortGenerator";
import { persist, restore } from "@/lib/storage";

const schema = z.object({
  topic: z.string().min(3).max(120),
  niche: z.string().min(2).max(80),
  promise: z.string().min(6).max(120),
  duration: z.number().min(20).max(60)
});

const STORAGE_KEY = "shortform-automator-script-state";

type FormState = {
  topic: string;
  niche: string;
  promise: string;
  duration: number;
  tone: "tight" | "mentor" | "hype";
};

const DEFAULT_STATE: FormState = {
  topic: "Shoot a pint-sized documentary with just an iPhone",
  niche: "content creator",
  promise: "30-second cinematic story arc",
  duration: 42,
  tone: "tight"
};

const toneNotes: Record<FormState["tone"], string> = {
  tight: "Fast cuts, direct voiceover, crisp delivery.",
  mentor: "Softer pacing, emphasis on context and why it matters.",
  hype: "High-energy dialogue and kinetic text prompts."
};

export function ScriptBuilder() {
  const [values, setValues] = useState<FormState>(() => restore<FormState>(STORAGE_KEY, DEFAULT_STATE));
  const [script, setScript] = useState<GeneratedScript | null>(() =>
    generateScript({
      topic: DEFAULT_STATE.topic,
      niche: DEFAULT_STATE.niche,
      mainPromise: DEFAULT_STATE.promise,
      targetDuration: DEFAULT_STATE.duration
    })
  );
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const derivedTone = toneNotes[values.tone];

  const segments = useMemo(() => {
    if (!script) return [];
    return adaptSegmentsToTone(script.segments, values.tone);
  }, [script, values.tone]);

  const handleUpdate = (partial: Partial<FormState>) => {
    const next = { ...values, ...partial };
    setValues(next);
    persist(STORAGE_KEY, next);
  };

  const handleGenerate = () => {
    const parse = schema.safeParse({
      topic: values.topic,
      niche: values.niche,
      promise: values.promise,
      duration: Number(values.duration)
    });

    if (!parse.success) {
      setErrors(parse.error.issues.map((issue) => issue.message));
      return;
    }

    setErrors([]);
    setScript(
      generateScript({
        topic: values.topic,
        niche: values.niche,
        mainPromise: values.promise,
        targetDuration: Number(values.duration)
      })
    );
  };

  const handleCopy = async () => {
    if (!script) return;
    setCopied(false);
    const text = serializeScript(script, segments, derivedTone);
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(340px,420px)]" id="script">
      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-800/80 bg-slate-900/70 p-6">
          <h3 className="text-lg font-semibold text-slate-100">Inputs</h3>
          <p className="text-sm text-slate-400">Dial in your short&apos;s promise, niche, and duration. AI scripts adapt to your tone.</p>
          <div className="mt-5 grid gap-5">
            <Input
              label="Short focus"
              value={values.topic}
              onChange={(value) => handleUpdate({ topic: value })}
              placeholder=" iPhone doc, AI editing, monetizing gear experiments..."
            />
            <Input
              label="Audience / Niche"
              value={values.niche}
              onChange={(value) => handleUpdate({ niche: value })}
              placeholder="content creators, gear nerds, solo youtubers..."
            />
            <Input
              label="Deliverable / Promise"
              value={values.promise}
              onChange={(value) => handleUpdate({ promise: value })}
              placeholder=" double retention, create cinematic b-roll..."
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400">Target length</label>
                <div className="mt-2 flex items-center gap-4">
                  <input
                    type="range"
                    min={20}
                    max={60}
                    value={values.duration}
                    onChange={(event) => handleUpdate({ duration: Number(event.target.value) })}
                    className="w-full accent-brand-500"
                  />
                  <span className="w-12 text-right text-sm font-semibold text-brand-200">{values.duration}s</span>
                </div>
              </div>
              <div>
                <label className="text-xs uppercase tracking-[0.3em] text-slate-400">Delivery tone</label>
                <div className="mt-2 flex gap-2">
                  {(["tight", "mentor", "hype"] as const).map((tone) => (
                    <button
                      key={tone}
                      onClick={() => handleUpdate({ tone })}
                      className={clsx(
                        "flex-1 rounded-xl border px-3 py-2 text-sm font-medium capitalize transition",
                        values.tone === tone
                          ? "border-brand-400 bg-brand-500/20 text-brand-100"
                          : "border-slate-800 bg-slate-900/70 text-slate-300 hover:border-brand-500/30 hover:text-slate-100"
                      )}
                      type="button"
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm text-slate-300">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-slate-400">
                <InformationCircleIcon className="h-4 w-4" />
                Tone directives
              </div>
              <p className="mt-2">{derivedTone}</p>
            </div>
          </div>
          {errors.length ? (
            <div className="mt-4 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
              {errors.map((issue) => (
                <p key={issue}>• {issue}</p>
              ))}
            </div>
          ) : null}
          <button
            onClick={handleGenerate}
            type="button"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300/80"
          >
            Regenerate script
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-slate-800/70 bg-slate-900/80 p-6 shadow-lg shadow-slate-900/30">
          {script ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-semibold text-white">{script.title}</h3>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Generated blueprint</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className={clsx(
                    "inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold uppercase tracking-[0.25em] transition",
                    copied
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-200"
                      : "border-slate-700 bg-slate-900/70 text-slate-200 hover:border-brand-500/40 hover:text-white"
                  )}
                >
                  {copied ? <ClipboardDocumentCheckIcon className="h-4 w-4" /> : <ClipboardDocumentIcon className="h-4 w-4" />}
                  {copied ? "copied" : "copy"}
                </button>
              </div>
              <div className="mt-4 flex items-center gap-3 text-sm text-slate-300">
                <SpeakerWaveIcon className="h-4 w-4 text-brand-200" />
                <span>{script.hook}</span>
              </div>
              <div className="mt-6 space-y-4">
                {segments.map((segment) => (
                  <div key={segment.label} className="rounded-xl border border-slate-800/60 bg-slate-900/70 p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-200">{segment.label}</p>
                        <p className="text-lg font-medium text-white">{segment.content}</p>
                      </div>
                      <div className="text-sm font-semibold text-slate-400">{segment.duration}s</div>
                    </div>
                    {segment.notes ? <p className="mt-3 text-sm text-slate-400">{segment.notes}</p> : null}
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-4 rounded-2xl border border-brand-500/30 bg-brand-500/10 p-5 text-sm text-brand-50">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-200">Captions</p>
                  <p className="mt-2 font-medium text-brand-50">{script.captions.join(" • ")}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-200">Hashtags</p>
                  <p className="mt-2 font-mono text-xs text-brand-100">{script.hashtags.join("  ")}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-200">Soundtrack</p>
                  <p className="mt-2 text-brand-50">{script.soundtrackHint}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-brand-200">CTA</p>
                  <p className="mt-2 text-brand-50">{script.callToAction}</p>
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  placeholder
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm text-slate-100 shadow-inner shadow-slate-950 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30"
      />
    </label>
  );
}

function adaptSegmentsToTone(segments: ScriptSegment[], tone: FormState["tone"]): ScriptSegment[] {
  if (tone === "tight") return segments;

  return segments.map((segment, index) => {
    const modifier =
      tone === "mentor"
        ? mentorNote(segment, index)
        : hypeNote(segment, index);
    return {
      ...segment,
      content: tone === "mentor" ? expandMentorContent(segment.content) : addHypeEdge(segment.content),
      notes: modifier ?? segment.notes
    };
  });
}

function mentorNote(segment: ScriptSegment, index: number): string | undefined {
  const directives = [
    "Float context bubble referencing creator pain point.",
    "Lean into generous pacing; add a listening beat.",
    "Use a soft wipe transition and let the message breathe.",
    "Invite viewer reflection with a pause and question overlay."
  ];
  if (segment.label === "Call To Action") {
    return "Close with a mentor-style invitation: 'I built the toolkit so you don't stall — grab it below.'";
  }
  return directives[index % directives.length];
}

function hypeNote(segment: ScriptSegment, index: number): string | undefined {
  const directives = [
    "Stack kinetic text bursts synced with beats.",
    "Punch in at 130% zoom and jump cut aggressively.",
    "Throw in glitch overlays and bass hits on metrics.",
    "Slam CTA with bold color flash and text shake."
  ];
  if (segment.label === "Pattern Interrupt") {
    return "Smash-cut right into a high-energy teaser shot before the hook lands.";
  }
  return directives[index % directives.length];
}

function expandMentorContent(content: string): string {
  return content.replace(/Step (\d):/g, "Mentor point $1:").concat("\nAdd a reflective question to ground the viewer.");
}

function addHypeEdge(content: string): string {
  return `🔥 ${content.replace(/\.$/, "!").toUpperCase()}`;
}

function serializeScript(script: GeneratedScript, segments: ScriptSegment[], tone: string) {
  const lines = [
    `Title: ${script.title}`,
    `Hook: ${script.hook}`,
    `Tone: ${tone}`,
    "",
    ...segments.map((segment) => {
      const block = [`[${segment.label} • ${segment.duration}s]`, segment.content];
      if (segment.notes) block.push(`Notes: ${segment.notes}`);
      return block.join("\n");
    }),
    "",
    `Captions: ${script.captions.join(" • ")}`,
    `Hashtags: ${script.hashtags.join(" ")}`,
    `Call To Action: ${script.callToAction}`,
    `Soundtrack Hint: ${script.soundtrackHint}`
  ];

  return lines.join("\n");
}
