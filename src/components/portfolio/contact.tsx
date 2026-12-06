"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Reveal, SectionHeading } from "./motion-primitives";
import { useI18n } from "@/lib/i18n";
import { identity } from "@/lib/portfolio-data";
import { useToast } from "@/hooks/use-toast";

export function Contact() {
  const { t } = useI18n();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
      setCopied(true);
      toast({ title: t.contact.copiedToast.title, description: identity.email });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({
        title: t.contact.copyFailToast.title,
        description: t.contact.copyFailToast.description,
      });
    }
  };

  const cards = [
    {
      Icon: Mail,
      label: t.contact.cardLabels.email,
      value: identity.email,
      href: `mailto:${identity.email}`,
      action: (
        <button
          type="button"
          onClick={copyEmail}
          aria-label={t.a11y.copyEmail}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
        >
          {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
        </button>
      ),
    },
    {
      Icon: Phone,
      label: t.contact.cardLabels.phone,
      value: identity.phone,
      href: identity.phoneHref,
    },
    {
      Icon: Linkedin,
      label: "LinkedIn",
      value: identity.linkedinHandle,
      href: identity.linkedin,
      external: true,
    },
    {
      Icon: Github,
      label: "GitHub",
      value: identity.githubHandle,
      href: identity.github,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      className="bg-secondary/45 py-20 md:py-28"
      aria-label={t.contact.aria}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={
            <>
              {t.contact.title.pre}
              <span className="text-gradient">{t.contact.title.gradient}</span>
              {t.contact.title.post}
            </>
          }
          description={t.contact.description}
          align="center"
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2">
          {cards.map(({ Icon, label, value, href, external, action }, i) => (
            <Reveal key={label} delay={0.06 * i} className="h-full">
              <div className="group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="block truncate text-sm font-semibold text-foreground transition-colors hover:text-primary"
                  >
                    {value}
                  </a>
                </div>
                {action}
              </div>
            </Reveal>
          ))}
        </div>

        {/* Localisation + CTA principal */}
        <Reveal delay={0.2}>
          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-2xl border border-primary/25 bg-gradient-to-r from-accent/70 via-card to-card p-6 text-center sm:flex-row sm:text-left md:p-8">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="font-display text-base font-bold text-foreground">
                  {t.identity.location}
                </p>
                <p className="text-sm text-muted-foreground">{t.contact.timezone}</p>
              </div>
            </div>
            <a
              href={`mailto:${identity.email}?subject=${encodeURIComponent(t.contact.mailSubject)}`}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30"
            >
              <Send className="h-4 w-4" aria-hidden />
              {t.contact.cta}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
