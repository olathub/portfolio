"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BadgeCheck,
  CalendarDays,
  GraduationCap,
  School,
} from "lucide-react";
import { Reveal, SectionHeading } from "./motion-primitives";
import { useI18n } from "@/lib/i18n";
import { certifications } from "@/lib/portfolio-data";

export function Education() {
  const { t } = useI18n();
  const reduce = useReducedMotion();

  return (
    <section id="formation" className="relative py-20 md:py-28" aria-label={t.education.aria}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.education.eyebrow}
          title={
            <>
              {t.education.title.pre}
              <span className="text-gradient">{t.education.title.gradient}</span>
              {t.education.title.post}
            </>
          }
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Diplômes et formations certifiantes */}
          <Reveal className="lg:col-span-2">
            <div className="h-full space-y-5 rounded-2xl border border-border bg-card p-6 md:p-7">
              <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
                <GraduationCap className="h-5 w-5 text-primary" aria-hidden />
                {t.education.degreesTitle}
              </h3>
              <ol className="relative space-y-7 border-l border-border pl-6">
                {t.education.items.map((edu) => (
                  <li key={`${edu.school}-${edu.period}`} className="relative">
                    <span
                      aria-hidden
                      className="absolute -left-[31px] top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-primary bg-background"
                    />
                    <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
                      <h4 className="text-base font-semibold text-foreground">
                        {edu.degree}
                      </h4>
                      <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent px-3 py-1 font-mono text-xs font-medium text-accent-foreground">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                        {edu.period}
                      </span>
                    </div>
                    <p className="mt-1 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                      <School className="h-3.5 w-3.5 shrink-0" aria-hidden />
                      <span>{edu.school}</span>
                      <span aria-hidden>·</span>
                      <span>{edu.note}</span>
                    </p>
                    {edu.description && (
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {edu.description}
                      </p>
                    )}
                  </li>
                ))}
              </ol>

              {/* Langues */}
              <div className="pt-2">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
                  <BadgeCheck className="h-5 w-5 text-primary" aria-hidden />
                  {t.education.languagesTitle}
                </h3>
                <div className="mt-4 space-y-4">
                  {t.education.languages.map((lang, i) => (
                    <div key={lang.name}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{lang.name}</span>
                        <span className="text-muted-foreground">{lang.level}</span>
                      </div>
                      <div
                        className="h-2 overflow-hidden rounded-full bg-secondary"
                        role="meter"
                        aria-valuenow={lang.value}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={t.education.meterAria(lang.name, lang.level)}
                      >
                        <motion.div
                          initial={reduce ? false : { width: 0 }}
                          whileInView={{ width: `${lang.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.15 * i, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-primary to-[var(--sand)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Certifications */}
          <Reveal delay={0.12}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2.5 font-display text-lg font-bold text-foreground">
                  <Award className="h-5 w-5 text-primary" aria-hidden />
                  {t.education.certsTitle}
                </h3>
                <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold text-accent-foreground">
                  {certifications.year}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {t.education.certsIntro}
              </p>
              <ul className="mt-5 flex-1 space-y-3">
                {certifications.courses.map((course, i) => (
                  <Reveal key={course} delay={0.05 * i} y={12}>
                    <li className="group flex items-center gap-3 rounded-xl border border-border bg-secondary/60 px-3.5 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-accent">
                      <BadgeCheck
                        className="h-4.5 w-4.5 shrink-0 text-primary transition-transform group-hover:scale-110"
                        aria-hidden
                      />
                      <span className="text-sm font-medium text-foreground">{course}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
