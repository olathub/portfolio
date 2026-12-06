"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ChevronDown, Download, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { downloadCv, useI18n } from "@/lib/i18n";
import { identity } from "@/lib/portfolio-data";
import { LanguageToggle } from "./language-toggle";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-primary via-primary to-[var(--sand)]"
    />
  );
}

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#accueil");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = t.nav
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [t.nav]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "glass border-b border-border/70 shadow-[0_8px_30px_-18px_rgba(0,0,0,0.25)]"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label={t.a11y.mainNav}
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 md:h-[72px] lg:gap-3 xl:gap-4 xl:px-8"
      >
        {/* Logo monogramme */}
        <a
          href="#accueil"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap"
          aria-label={t.a11y.backHome}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary font-display text-sm font-bold text-primary-foreground shadow-sm transition-transform duration-300 group-hover:-rotate-6">
            {identity.initials}
          </span>
          <span className="hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-foreground sm:inline">
            {identity.firstName}{" "}
            <span className="text-primary">{identity.lastName}</span>
          </span>
        </a>

        {/* Liens desktop */}
        <ul className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {t.nav.map((link) => (
            <li key={link.href} className="shrink-0">
              <a
                href={link.href}
                className={cn(
                  "relative inline-flex shrink-0 items-center whitespace-nowrap rounded-full px-2 py-1.5 text-[13px] font-medium transition-colors xl:px-3.5 xl:py-2 xl:text-sm",
                  active === link.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.label}
                {active === link.href && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
          <LanguageToggle />
          <ThemeToggle />

          {/* CV : choix de la langue FR / EN */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label={t.cvMenu.aria}
                className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:inline-flex xl:px-4 xl:py-2.5"
              >
                <Download className="h-4 w-4" aria-hidden />
                {t.cvMenu.trigger}
                <ChevronDown
                  className="h-3.5 w-3.5 opacity-80 transition-transform duration-200 group-data-[state=open]:rotate-180"
                  aria-hidden
                />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl border-border/70">
              <DropdownMenuItem
                onClick={() => downloadCv("fr")}
                className="cursor-pointer gap-2 text-sm"
              >
                <Download className="h-4 w-4 text-primary" aria-hidden />
                {t.cvMenu.fr}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => downloadCv("en")}
                className="cursor-pointer gap-2 text-sm"
              >
                <Download className="h-4 w-4 text-primary" aria-hidden />
                {t.cvMenu.en}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card/70 text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="glass overflow-hidden border-b border-border/70 lg:hidden"
          >
            <ul className="space-y-1 px-5 py-4">
              {t.nav.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                >
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active === link.href
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                    )}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                className="grid grid-cols-2 gap-2.5 pt-2"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * t.nav.length }}
              >
                <button
                  type="button"
                  onClick={() => {
                    downloadCv("fr");
                    setOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  CV · FR
                </button>
                <button
                  type="button"
                  onClick={() => {
                    downloadCv("en");
                    setOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border border-primary/40 bg-primary/10 px-3 py-3 text-sm font-semibold text-primary"
                >
                  <Download className="h-4 w-4" aria-hidden />
                  CV · EN
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
