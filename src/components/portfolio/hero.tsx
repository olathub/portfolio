"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  BrainCircuit,
  Eye,
  Database,
} from "lucide-react";
import { downloadCv, useI18n } from "@/lib/i18n";
import { identity } from "@/lib/portfolio-data";

/* ------- Machine à écrire ------- */
function useTypewriter(words: string[], speed = 55, pause = 2200) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (!deleting && text === word) {
      // Pause en fin de mot avant de l'effacer
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      // Mot entièrement effacé : passer au suivant (dans le timeout, pas dans le corps de l'effet)
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 0);
    } else {
      timeout = setTimeout(
        () => setText(word.slice(0, text.length + (deleting ? -1 : 1))),
        deleting ? 26 : speed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause, reduce]);

  // Avec prefers-reduced-motion : rôle statique, pas d'animation
  return reduce ? words[0] : text;
}

/* ------- Fenêtre de code animée ------- */
function CodeWindow() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(reduce ? t.hero.code.length : 0);

  useEffect(() => {
    if (reduce) return;
    if (visibleLines >= t.hero.code.length) return;
    const timer = setTimeout(() => setVisibleLines((n) => n + 1), visibleLines === 0 ? 900 : 240);
    return () => clearTimeout(timer);
  }, [visibleLines, reduce, t.hero.code.length]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--code-border)] bg-[var(--code-bg)] shadow-2xl shadow-black/20">
      {/* Barre de titre */}
      <div className="flex items-center gap-2 border-b border-[var(--code-border)] bg-[var(--code-head)] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
        <span className="ml-3 font-mono text-xs text-[var(--code-comment)]">
          {t.hero.codeTitle}
        </span>
      </div>
      {/* Code */}
      <div className="min-h-[264px] p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
        {t.hero.code.slice(0, visibleLines).map((line, i) => (
          <motion.p
            key={i}
            initial={reduce ? false : { opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25 }}
            className={`whitespace-pre ${line.cls || "text-plain"}`}
          >
            {line.text || " "}
          </motion.p>
        ))}
        <span className="animate-caret inline-block h-4 w-2 translate-y-0.5 bg-[var(--code-keyword)]" aria-hidden />
      </div>
    </div>
  );
}

/* ------- Section Hero ------- */
export function Hero() {
  const { t, locale } = useI18n();
  const typed = useTypewriter(t.hero.roles);
  const glowRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // Halo doux suivant le curseur (désactivé si reduced-motion)
  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduce || !glowRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    glowRef.current.style.transform = `translate(${e.clientX - rect.left - 260}px, ${
      e.clientY - rect.top - 260
    }px)`;
  };

  const socials = useMemo(
    () => [
      { href: identity.github, label: t.hero.socials.github, Icon: Github },
      { href: identity.linkedin, label: t.hero.socials.linkedin, Icon: Linkedin },
      { href: `mailto:${identity.email}`, label: t.hero.socials.email, Icon: Mail },
      { href: identity.phoneHref, label: t.hero.socials.phone, Icon: Phone },
    ],
    [t.hero.socials]
  );

  return (
    <section
      id="accueil"
      onMouseMove={onMouseMove}
      className="bg-grid relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 md:pt-28"
      aria-label={t.a11y.heroSection}
    >
      {/* Halo curseur */}
      <div
        ref={glowRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 h-[520px] w-[520px] rounded-full opacity-70 blur-3xl transition-transform duration-300 ease-out"
        style={{
          background:
            "radial-gradient(circle, var(--orb-1) 0%, transparent 65%)",
        }}
      />
      {/* Orbes décoratifs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--orb-2) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-10%] left-[-6%] h-[380px] w-[380px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, var(--orb-1) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Colonne texte */}
        <div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-accent/80 px-4 py-1.5 text-sm font-medium text-accent-foreground"
          >
            <span className="animate-soft-pulse h-2 w-2 rounded-full bg-primary" aria-hidden />
            {t.identity.title} · {t.identity.location}
          </motion.div>

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-[2.6rem] font-extrabold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.1rem]"
          >
            {t.hero.greeting}
            <br />
            <span className="text-gradient">
              {identity.firstName} {identity.lastName}
            </span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-4 flex h-8 items-center font-mono text-base text-muted-foreground sm:text-lg"
            aria-live="polite"
          >
            <span className="mr-2 text-primary" aria-hidden>
              &gt;
            </span>
            {typed}
            <span className="animate-caret ml-1 inline-block h-5 w-[3px] rounded bg-primary" aria-hidden />
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {t.profile.short}
            {t.hero.introPre}
            <span className="font-medium text-foreground">{t.hero.introHighlight}</span>
            {t.hero.introPost}
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projets"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.hero.ctaProjects}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => downloadCv(locale)}
              title={t.hero.ctaCvTitle}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Download className="h-4 w-4" aria-hidden />
              {t.hero.ctaCv}
            </button>
          </motion.div>

          {/* Réseaux */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-9 flex items-center gap-3"
          >
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/70 text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden />
              </a>
            ))}
            <span className="ml-1 hidden h-px w-16 bg-border sm:block" aria-hidden />
          </motion.div>
        </div>

        {/* Colonne visuelle : fenêtre de code + badges flottants */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <CodeWindow />

          {/* Badges flottants */}
          <div className="animate-floaty absolute -left-4 -top-5 hidden items-center gap-2 rounded-2xl border border-border bg-card/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex" style={{ animationDelay: "0.4s" }}>
            <BrainCircuit className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-xs font-semibold text-foreground">{t.hero.badges.ml}</span>
          </div>
          <div className="animate-floaty absolute -right-3 top-1/3 hidden items-center gap-2 rounded-2xl border border-border bg-card/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex" style={{ animationDelay: "1.4s" }}>
            <Eye className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-xs font-semibold text-foreground">{t.hero.badges.vision}</span>
          </div>
          <div className="animate-floaty absolute -bottom-5 left-8 hidden items-center gap-2 rounded-2xl border border-border bg-card/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex" style={{ animationDelay: "2.3s" }}>
            <Database className="h-4 w-4 text-primary" aria-hidden />
            <span className="text-xs font-semibold text-foreground">{t.hero.badges.data}</span>
          </div>
        </motion.div>
      </div>

      {/* Indicateur de scroll */}
      <motion.a
        href="#a-propos"
        aria-label={t.a11y.scrollToAbout}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary md:block"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" aria-hidden />
      </motion.a>
    </section>
  );
}
