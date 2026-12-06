"use client";

import {
  Braces,
  BrainCircuit,
  BarChart3,
  Globe2,
} from "lucide-react";
import { Reveal, SectionHeading } from "./motion-primitives";
import { useI18n } from "@/lib/i18n";
import type { SkillGroupItem } from "@/lib/i18n/fr";
import { marqueeTech } from "@/lib/portfolio-data";

const icons = {
  code: Braces,
  brain: BrainCircuit,
  chart: BarChart3,
  globe: Globe2,
} as const;

function MarqueeRow({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-fade overflow-hidden">
      <div
        className={
          direction === "left"
            ? "flex w-max gap-3 animate-marquee-left"
            : "flex w-max gap-3 animate-marquee-right"
        }
      >
        {doubled.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="whitespace-nowrap rounded-full border border-border bg-card px-4 py-2 font-mono text-sm text-muted-foreground shadow-sm"
            aria-hidden={i >= items.length}
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

function SkillCard({ group, index }: { group: SkillGroupItem; index: number }) {
  const Icon = icons[group.icon];
  return (
    <Reveal delay={0.06 * index} className="h-full">
      <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all duration-300 group-hover:rotate-6 group-hover:bg-primary group-hover:text-primary-foreground">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
            {group.title}
          </h3>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg bg-secondary px-2.5 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export function Skills() {
  const { t } = useI18n();

  return (
    <section
      id="competences"
      className="relative bg-secondary/45 py-20 md:py-28"
      aria-label={t.skills.aria}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={
            <>
              {t.skills.title.pre}
              <span className="text-gradient">{t.skills.title.gradient}</span>
              {t.skills.title.post}
            </>
          }
          description={t.skills.description}
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.skills.groups.map((group, i) => (
            <SkillCard key={group.title} group={group} index={i} />
          ))}
        </div>

        {/* Double bandeau défilant */}
        <Reveal delay={0.1}>
          <div className="marquee-paused mt-12 space-y-3.5" aria-label={t.skills.marqueeAria}>
            <MarqueeRow items={marqueeTech} direction="left" />
            <MarqueeRow items={[...marqueeTech].reverse()} direction="right" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
