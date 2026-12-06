"use client";

import { GraduationCap, MapPin, Languages, Target } from "lucide-react";
import { CountUp, Reveal, SectionHeading } from "./motion-primitives";
import { useI18n } from "@/lib/i18n";

const icons = {
  education: GraduationCap,
  location: MapPin,
  languages: Languages,
  focus: Target,
} as const;

export function About() {
  const { t } = useI18n();

  return (
    <section id="a-propos" className="relative py-20 md:py-28" aria-label={t.about.aria}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.about.eyebrow}
          title={
            <>
              {t.about.title.pre}
              <span className="text-gradient">{t.about.title.gradient}</span>
              {t.about.title.post}
            </>
          }
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Texte de profil — repris du CV */}
          <Reveal delay={0.05}>
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg md:leading-8">
              {t.profile.long}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {t.about.facts.map(({ key, label, value, sub }) => {
                const Icon = icons[key];
                return (
                  <div
                    key={key}
                    className="group rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {label}
                      </span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-foreground">{value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
                  </div>
                );
              })}
            </div>
          </Reveal>

          {/* Statistiques factuelles */}
          <Reveal delay={0.15}>
            <div className="grid h-full grid-cols-2 gap-4">
              {t.about.stats.map((s, i) => (
                <div
                  key={s.label}
                  className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:border-primary/35 hover:shadow-lg hover:shadow-primary/5"
                >
                  <span
                    aria-hidden
                    className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-accent/60 blur-xl"
                  />
                  <span className="font-display text-4xl font-extrabold text-primary md:text-5xl">
                    <CountUp to={s.value} duration={1100 + i * 220} />
                  </span>
                  <span className="mt-2 text-sm font-medium text-muted-foreground">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
