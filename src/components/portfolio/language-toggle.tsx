"use client";

import { motion } from "framer-motion";
import { Languages } from "lucide-react";
import { useI18n, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const OPTIONS: { id: Locale; short: string }[] = [
  { id: "fr", short: "FR" },
  { id: "en", short: "EN" },
];

/**
 * Sélecteur FR / EN : pilule coulissante animée (layoutId partagé),
 * cohérente visuellement avec le bouton thème.
 */
export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.a11y.langToggle}
      className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-border bg-card/70 p-0.5 shadow-sm"
    >
      {!compact && (
        <Languages
          className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-muted-foreground"
          aria-hidden
        />
      )}
      {OPTIONS.map((option) => {
        const isActive = locale === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setLocale(option.id)}
            aria-pressed={isActive}
            title={option.id === "fr" ? "Français" : "English"}
            className={cn(
              "relative rounded-full px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              isActive
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded-full bg-primary shadow-sm"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                aria-hidden
              />
            )}
            <span className="relative z-10">{option.short}</span>
          </button>
        );
      })}
    </div>
  );
}
