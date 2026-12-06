"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Github,
  Layers,
  Lock,
  Mail,
  Sparkles,
  Tag,
  User,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal, SectionHeading } from "./motion-primitives";
import { useI18n } from "@/lib/i18n";
import type { ProjectItem } from "@/lib/i18n/fr";
import { identity, withBasePath } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const contributionMeta = {
  lead: {
    Icon: Award,
    className: "border-primary/35 bg-primary/10 text-primary",
  },
  solo: {
    Icon: User,
    className: "border-primary/30 bg-accent text-accent-foreground",
  },
  research: {
    Icon: FlaskConical,
    className: "border-[var(--sand)]/40 bg-[var(--sand)]/10 text-[var(--sand)]",
  },
  team: {
    Icon: Users,
    className: "border-border bg-secondary text-muted-foreground",
  },
} as const;

export function Projects() {
  const { t } = useI18n();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedProject =
    t.projects.items.find((item) => item.id === selectedId) ?? null;

  return (
    <section id="projets" className="relative py-20 md:py-28" aria-label={t.projects.aria}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={
            <>
              {t.projects.title.pre}
              <span className="text-gradient">{t.projects.title.gradient}</span>
              {t.projects.title.post}
            </>
          }
          description={t.projects.description}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.projects.items.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={() => setSelectedId(project.id)}
            />
          ))}

          {/* Carte « à venir » — invite pour les futurs projets/repos */}
          <Reveal delay={0.14} className="h-full">
            <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-primary/30 bg-accent/40 p-8 text-center">
              <span
                aria-hidden
                className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-primary/10 blur-2xl"
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 font-mono text-xl text-primary">
                {"</>"}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-foreground">
                {t.projects.soon.title}
              </h3>
              <p className="mt-2 max-w-[250px] text-sm leading-relaxed text-muted-foreground">
                {t.projects.soon.body}
              </p>
              <a
                href={identity.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-primary/35 px-4 py-2 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground"
              >
                <Github className="h-4 w-4" aria-hidden />
                {t.projects.soon.cta}
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Modale d'étude de cas détaillée */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedId(null)}
      />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: ProjectItem;
  index: number;
  onOpen: () => void;
}) {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const inProgress = project.status === "ongoing";
  const contrib = contributionMeta[project.contributionType];
  const ContribIcon = contrib.Icon;

  return (
    <Reveal delay={0.06 * (index % 3)} className="h-full">
      <motion.article
        whileHover={reduce ? undefined : { y: -7 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`${project.title} — ${t.projects.cardActions.viewCaseStudy}`}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Visuel */}
        <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
          <Image
            src={withBasePath(project.image)}
            alt={`${t.projects.imageAltPrefix} ${project.title}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          {/* Voile + reflet au survol */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
          <div
            aria-hidden
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[var(--shine)] to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />

          {/* Statut */}
          <span
            className={cn(
              "absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shadow-sm backdrop-blur",
              inProgress
                ? "bg-primary/90 text-primary-foreground"
                : "bg-background/90 text-foreground"
            )}
          >
            {inProgress && (
              <span
                className="animate-soft-pulse h-1.5 w-1.5 rounded-full bg-primary-foreground"
                aria-hidden
              />
            )}
            {t.projects.statusLabels[project.status]}
          </span>

          {project.highlight && (
            <span className="absolute right-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--sand)] px-3 py-1 text-xs font-semibold text-white shadow-sm">
              <Sparkles className="h-3 w-3" aria-hidden />
              {project.highlight}
            </span>
          )}
        </div>

        {/* Contenu */}
        <div className="flex flex-1 flex-col p-5 md:p-6">
          {/* Badges contribution & visibilité */}
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                contrib.className
              )}
            >
              <ContribIcon className="h-3 w-3 shrink-0" aria-hidden />
              {project.contributionLabel}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium",
                project.visibility === "public"
                  ? "border-primary/25 bg-primary/5 text-primary"
                  : "border-border bg-secondary/80 text-muted-foreground"
              )}
            >
              {project.visibility === "public" ? (
                <Github className="h-3 w-3 shrink-0" aria-hidden />
              ) : (
                <Lock className="h-3 w-3 shrink-0" aria-hidden />
              )}
              {t.projects.visibilityLabels[project.visibility]}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Tag className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />
            <span className="truncate">{project.category}</span>
            <span aria-hidden>·</span>
            <span className="truncate">{project.period}</span>
          </div>

          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-primary/90">{project.tagline}</p>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground transition-colors group-hover:border-primary/25"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="rounded-full border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          {/* Barre d'actions directe */}
          <div className="mt-5 flex items-center justify-between gap-2 border-t border-border/70 pt-3.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              {t.projects.cardActions.viewCaseStudy}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>

            <div className="flex items-center gap-1.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-secondary/70 px-2.5 py-1 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-primary hover:text-primary-foreground"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden />
                  {t.projects.cardActions.github}
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  {t.projects.cardActions.demo}
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const { t } = useI18n();

  if (!project) return null;

  const contrib = contributionMeta[project.contributionType];
  const ContribIcon = contrib.Icon;

  return (
    <Dialog open={Boolean(project)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex max-h-[90vh] flex-col gap-0 overflow-hidden rounded-2xl border-border/80 bg-card p-0 sm:max-w-2xl [&>button[data-slot=dialog-close]]:z-20 [&>button[data-slot=dialog-close]]:rounded-full [&>button[data-slot=dialog-close]]:bg-background/85 [&>button[data-slot=dialog-close]]:p-1.5 [&>button[data-slot=dialog-close]]:backdrop-blur">
        {/* Conteneur défilable unique : aucun chevauchement entre le bandeau, le texte et l'architecture */}
        <div className="min-h-0 flex-1 overflow-y-auto">
          {/* Bandeau visuel à hauteur explicite */}
          <div className="relative h-44 w-full shrink-0 overflow-hidden bg-secondary sm:h-52">
            <Image
              src={withBasePath(project.image)}
              alt={`${t.projects.imageAltPrefix} ${project.title}`}
              fill
              sizes="(max-width: 768px) 100vw, 672px"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent"
            />
            <div className="absolute bottom-3 left-5 right-14 flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur",
                  contrib.className
                )}
              >
                <ContribIcon className="h-3.5 w-3.5" aria-hidden />
                {project.contributionLabel}
              </span>
              <span className="rounded-full bg-background/90 px-3 py-1 font-mono text-xs font-medium text-foreground backdrop-blur">
                {project.period}
              </span>
              {project.highlight && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--sand)] px-3 py-1 text-xs font-semibold text-white">
                  <Sparkles className="h-3 w-3" aria-hidden />
                  {project.highlight}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-6 p-6">
          <DialogHeader className="text-left">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
              <span>{project.category}</span>
              <span aria-hidden>·</span>
              <span>{project.context}</span>
              {project.visibility === "private" && (
                <>
                  <span aria-hidden>·</span>
                  <span className="inline-flex items-center gap-1 text-muted-foreground">
                    <Lock className="h-3 w-3" aria-hidden />
                    {t.projects.modal.privateBadge}
                  </span>
                </>
              )}
            </div>
            <DialogTitle className="mt-1 font-display text-xl font-extrabold leading-snug text-foreground sm:text-2xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-sm font-medium text-primary">
              {project.tagline}
            </DialogDescription>
          </DialogHeader>

          {/* Rôle & Contexte */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-secondary/50 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                {t.projects.modal.roleTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                {project.details.role}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-secondary/50 p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                {t.projects.modal.problemTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.details.problem}
              </p>
            </div>
          </div>

          {/* Schéma d'architecture / flux visuel */}
          <div className="rounded-xl border border-primary/20 bg-accent/35 p-4 sm:p-5">
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Layers className="h-4 w-4" aria-hidden />
              {t.projects.modal.architectureTitle}
            </h4>
            <ol className="mt-3.5 flex flex-wrap items-center gap-2">
              {project.details.architecture.map((step, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-xs">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 font-mono text-[11px] font-bold text-primary">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                  {idx < project.details.architecture.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden />
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* Réalisations & résultats */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.projects.modal.highlightsTitle}
            </h4>
            <ul className="mt-3 space-y-2">
              {project.details.keyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & améliorations GitHub (ex. BWAI 2026) */}
          {project.branchHighlights && project.branchHighlights.length > 0 && (
            <div className="rounded-xl border border-border bg-secondary/40 p-4">
              <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                <GitBranch className="h-4 w-4" aria-hidden />
                {t.projects.modal.branchesTitle}
              </h4>
              <ul className="mt-3 space-y-3">
                {project.branchHighlights.map((branch) => (
                  <li
                    key={branch.name}
                    className="rounded-lg border border-border/80 bg-card p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <code className="font-mono text-xs font-semibold text-primary">
                        {branch.name}
                      </code>
                      {branch.url && (
                        <a
                          href={branch.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                          GitHub
                          <ArrowUpRight className="h-3 w-3" aria-hidden />
                        </a>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {branch.summary}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Note pour projets privés / sans dépôt public */}
          {project.details.privacyNote && (
            <div className="flex items-start gap-3 rounded-xl border border-border bg-secondary/60 p-3.5 text-xs leading-relaxed text-muted-foreground">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
              <p>{project.details.privacyNote}</p>
            </div>
          )}

          {/* Stack complète */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t.projects.modal.stackTitle}
            </h4>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Github className="h-4 w-4" aria-hidden />
                  {t.projects.modal.openGithub}
                </a>
              )}
              {project.teamRepoUrl && (
                <a
                  href={project.teamRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/5 px-4 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  <GitBranch className="h-4 w-4" aria-hidden />
                  {t.projects.modal.openTeamRepo}
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  {t.projects.modal.openDemo}
                </a>
              )}
              {!project.repoUrl && (
                <a
                  href={`mailto:${identity.email}?subject=${encodeURIComponent(
                    `${t.contact.mailSubject} — ${project.title}`
                  )}`}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  {t.projects.modal.requestWalkthrough}
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              {t.projects.modal.close}
            </button>
          </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
