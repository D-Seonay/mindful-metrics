"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "fr";

export const LOCALES: Locale[] = ["en", "fr"];
const STORAGE_KEY = "locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
});

function detectLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fr") return stored;
  } catch {
    // localStorage unavailable (private mode): fall back to the browser language
  }
  return window.navigator.language?.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  // Server and first client render use "en"; the real locale is applied after mount.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    setLocaleState(detectLocale());
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore: the choice just won't persist
    }
  }, []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}

/**
 * Picks the current locale out of a `{ en: {...}, fr: {...} }` dictionary.
 * Each view keeps its own dictionary next to its markup; shared strings live in `common`.
 */
export function useT<T>(dictionary: Record<Locale, T>): T {
  const { locale } = useLocale();
  return dictionary[locale];
}

export const common = {
  en: {
    restart: "Restart",
    tryAgain: "Try again",
    start: "Start",
    startTest: "Start test",
    time: "Time",
    score: "Score",
    accuracy: "Accuracy",
    level: "Level",
    best: "Best",
    date: "Date",
    pressSpaceOrEnter: "Press Space or Enter",
  },
  fr: {
    restart: "Recommencer",
    tryAgain: "Rejouer",
    start: "Démarrer",
    startTest: "Lancer le test",
    time: "Temps",
    score: "Score",
    accuracy: "Précision",
    level: "Niveau",
    best: "Record",
    date: "Date",
    pressSpaceOrEnter: "Appuyez sur Espace ou Entrée",
  },
} satisfies Record<Locale, Record<string, string>>;
