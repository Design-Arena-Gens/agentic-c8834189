import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ScriptBuilder } from "@/components/ScriptBuilder";
import { IdeaBoard } from "@/components/IdeaBoard";
import { CalendarBoard } from "@/components/CalendarBoard";
import { AutomationFlows } from "@/components/AutomationFlows";
import { AnalyticsPanel } from "@/components/AnalyticsPanel";
import { Footer } from "@/components/Footer";

export default function Page() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-12 lg:px-10 lg:py-16">
      <Hero />
      <Section title="Short script engine" eyebrow="Generate" actions={<span className="text-xs uppercase tracking-[0.3em] text-brand-200">Retention-optimized</span>}>
        <ScriptBuilder />
      </Section>
      <Section title="Ideation matrix" eyebrow="Plan" actions={<span className="text-xs uppercase tracking-[0.3em] text-brand-200">3 pillars</span>}>
        <IdeaBoard />
      </Section>
      <Section title="Release ops" eyebrow="Launch cadence" actions={<span className="text-xs uppercase tracking-[0.3em] text-brand-200">Auto-calendar</span>}>
        <CalendarBoard />
      </Section>
      <Section title="Automation flows" eyebrow="Deploy">
        <AutomationFlows />
      </Section>
      <Section title="Performance intelligence" eyebrow="Optimize">
        <AnalyticsPanel />
      </Section>
      <Footer />
    </main>
  );
}
