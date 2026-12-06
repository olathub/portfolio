"use client";

import { Briefcase, ExternalLink, Globe2, Trophy, Users } from "lucide-react";
import { Reveal, SectionHeading } from "./motion-primitives";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const expIcons = {
  briefcase: Briefcase,
  trophy: Trophy,
  community: Globe2,
  users: Users,
} as const;

export function Experience() {
  const { t } = useI18n();

  return (
    <section
      id="experience"
      className="relative bg-secondary/45 py-20 md:py-28"
      aria-label={t.experience.aria}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={
            <>
              {t.experience.title.pre}
              <span className="text-gradient">{t.experience.title.gradient}</span>
              {t.experience.title.post}
            </>
          }
          description={t.experience.description}
        />

        <div className="relative mx-auto max-w-3xl">
          {/* Ligne verticale */}
          <span
            aria-hidden
            className="absolute left-[22px] top-2 h-[calc(100%-16px)] w-px bg-gradient-to-b from-primary/60 via-border to-transparent sm:left-[26px]"
          />

          <ol className="space-y-10">
            {t.experience.items.map((exp, i) => {
              const Icon = expIcons[exp.icon] ?? Briefcase;
              return (
                <li key={`${exp.company}-${exp.period}`} className="relative">
                  <Reveal delay={0.07 * i}>
                    <div className="flex gap-5 sm:gap-7">
                      {/* Pastille timeline */}
                      <span
                        aria-hidden
                        className="relative z-10 mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary sm:h-[52px] sm:w-[52px]"
                      >
                        <Icon className="h-5 w-5" />
                      </span>

                      {/* Carte */}
                      <article className="group w-full rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/5 sm:p-6">
                        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1.5">
                          <div>
                            <h3 className="font-display text-lg font-bold text-foreground">
                              {exp.role}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-primary">
                              {exp.company}
                            </p>
                          </div>
                          <span className="shrink-0 whitespace-nowrap rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs font-medium text-muted-foreground">
                            {exp.period}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">{exp.location}</p>

                        <ul className="mt-4 space-y-2.5">
                          {exp.points.map((point, j) => (
                            <li
                              key={j}
                              className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                            >
                              <span
                                aria-hidden
                                className={cn(
                                  "mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full",
                                  j === 0 ? "bg-primary" : "bg-primary/50"
                                )}
                              />
                              {point}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground transition-colors group-hover:bg-primary/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {exp.links && exp.links.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-2.5 border-t border-border/70 pt-3.5">
                            {exp.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                              >
                                <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                                {link.label}
                              </a>
                            ))}
                          </div>
                        )}
                      </article>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
