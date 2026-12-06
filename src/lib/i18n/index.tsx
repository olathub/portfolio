"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { fr, type Dictionary } from "./fr";
import { en } from "./en";
import type { Locale } from "./types";
import { withBasePath } from "../portfolio-data";

export type { Locale };

const dictionaries: Record<Locale, Dictionary> = { fr, en };
const STORAGE_KEY = "ja-locale";
const COOKIE_KEY = "ja-locale";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 1 an

/** Écrit un cookie lisible côté serveur (layout + generateMetadata). */
function persistCookie(locale: Locale) {
  try {
    document.cookie = `${COOKIE_KEY}=${locale};path=/;max-age=${COOKIE_MAX_AGE};samesite=lax`;
  } catch {
    /* cookies indisponibles : la préférence reste en localStorage */
  }
}

/* ── Mini store externe : source de vérité de la langue ───────────────
 * Pattern officiel React (useSyncExternalStore) pour lire localStorage :
 * - rendu serveur + hydratation → "fr" (aucun mismatch) ;
 * - après hydratation → préférence enregistrée re-synchronisée ;
 * - les changements notifient tous les abonnés.
 * ───────────────────────────────────────────────────────────────────── */
let currentLocale: Locale | null = null;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Locale {
  if (currentLocale === null) {
    // Premier accès client : préférence en localStorage, sinon le cookie
    // (même source que le rendu serveur), sinon français.
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored !== "en" && stored !== "fr") {
        const match = document.cookie.match(/(?:^|;\s*)ja-locale=(fr|en)\b/);
        stored = match ? match[1] : null;
      }
    } catch {
      stored = null;
    }
    currentLocale = stored === "en" || stored === "fr" ? stored : "fr";
  }
  return currentLocale;
}

function getServerSnapshot(): Locale {
  return "fr";
}

function setStoredLocale(next: Locale) {
  currentLocale = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* stockage indisponible : la préférence ne sera pas mémorisée */
  }
  persistCookie(next);
  listeners.forEach((listener) => listener());
}

interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Dictionnaire complet de la langue active. */
  t: Dictionary;
}

const I18nContext = createContext<I18nValue>({
  locale: "fr",
  setLocale: () => undefined,
  t: fr,
});

/**
 * Bilinguisme client (FR/EN) sans changement d'URL :
 * - langue par défaut : français ;
 * - préférence persistée dans localStorage ;
 * - <html lang> et <title> synchronisés pour l'accessibilité et le SEO.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Synchronisation du document (systèmes externes : DOM, titre, stockage)
  useEffect(() => {
    document.documentElement.lang = dictionaries[locale].htmlLang;
    document.title = dictionaries[locale].meta.title;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setStoredLocale(next), []);

  const value = useMemo<I18nValue>(
    () => ({ locale, setLocale, t: dictionaries[locale] }),
    [locale, setLocale]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}

/** Déclenche le téléchargement du CV dans la langue demandée. */
export function downloadCv(locale: Locale) {
  const file =
    locale === "fr"
      ? { url: withBasePath("/cv/CV_Jean_Arthur_ALAPINI_FR.pdf"), name: "CV_Jean_Arthur_ALAPINI_FR.pdf" }
      : { url: withBasePath("/cv/CV_Jean_Arthur_ALAPINI_EN.pdf"), name: "CV_Jean_Arthur_ALAPINI_EN.pdf" };
  const link = document.createElement("a");
  link.href = file.url;
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
