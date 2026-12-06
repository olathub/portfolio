"use client";

import { ArrowUp, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { identity } from "@/lib/portfolio-data";

export function Footer() {
  const { t } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background py-10 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row md:px-8">
        {/* Identité */}
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary font-display text-sm font-bold text-primary-foreground">
            {identity.initials}
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-foreground">
              {identity.fullName}
            </p>
            <p className="text-xs text-muted-foreground">
              © {year} · {t.footer.madeWith}
            </p>
          </div>
        </div>

        {/* Liens rapides */}
        <nav aria-label={t.a11y.footerNav}>
          <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {t.nav.slice(1).map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Réseaux + retour en haut */}
        <div className="flex items-center gap-2.5">
          {[
            { href: identity.github, label: t.hero.socials.github, Icon: Github },
            { href: identity.linkedin, label: t.hero.socials.linkedin, Icon: Linkedin },
            { href: `mailto:${identity.email}`, label: t.hero.socials.email, Icon: Mail },
            { href: identity.phoneHref, label: t.hero.socials.phone, Icon: Phone },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          ))}
          <a
            href="#accueil"
            aria-label={t.a11y.backToTop}
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <ArrowUp className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
