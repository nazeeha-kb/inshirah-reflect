"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_TAFSEER_SOURCE } from "@/lib/tafseerSources";
import {
  LANGUAGE_STORAGE_KEY,
  LOCALES,
  applyDocumentLocale,
  isValidLocale,
  translate,
} from "@/lib/i18n";

const UISettingsContext = createContext(null);

const SHOW_TAFSEER_KEY = "ui-show-tafseer";

function getSavedTafseerSource() {
  if (typeof window === "undefined") return DEFAULT_TAFSEER_SOURCE;
  const stored = window.localStorage.getItem("ui-tafseer-source");
  return stored || DEFAULT_TAFSEER_SOURCE;
}

function getSavedShowTafseer() {
  if (typeof window === "undefined") return true;
  return window.localStorage.getItem(SHOW_TAFSEER_KEY) !== "0";
}

function getSavedLanguage() {
  if (typeof window === "undefined") return LOCALES.EN;
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return isValidLocale(stored) ? stored : LOCALES.EN;
}

export function UISettingsProvider({ children }) {
  const [tafseerSource, setTafseerSource] = useState(DEFAULT_TAFSEER_SOURCE);
  const [showTafseer, setShowTafseerState] = useState(false);
  const [language, setLanguageState] = useState(LOCALES.EN);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const nextLanguage = getSavedLanguage();
    setTafseerSource(getSavedTafseerSource());
    setShowTafseerState(getSavedShowTafseer());
    setLanguageState(nextLanguage);
    applyDocumentLocale(nextLanguage);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem("ui-tafseer-source", tafseerSource);
  }, [tafseerSource, hydrated]);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(SHOW_TAFSEER_KEY, showTafseer ? "1" : "0");
  }, [showTafseer, hydrated]);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    applyDocumentLocale(language);
  }, [language, hydrated]);

  const setShowTafseer = useCallback((next) => {
    setShowTafseerState((prev) => (typeof next === "function" ? next(prev) : next));
  }, []);

  const setLanguage = useCallback((next) => {
    setLanguageState((prev) => {
      const value = typeof next === "function" ? next(prev) : next;
      return isValidLocale(value) ? value : prev;
    });
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === LOCALES.AR ? LOCALES.EN : LOCALES.AR));
  }, []);

  const t = useCallback(
    (key, vars) => translate(language, key, vars),
    [language],
  );

  const value = useMemo(
    () => ({
      tafseerSource,
      setTafseerSource,
      showTafseer,
      setShowTafseer,
      language,
      setLanguage,
      toggleLanguage,
      isRtl: language === LOCALES.AR,
      t,
    }),
    [tafseerSource, showTafseer, setShowTafseer, language, setLanguage, toggleLanguage, t],
  );

  return <UISettingsContext.Provider value={value}>{children}</UISettingsContext.Provider>;
}

export function useUISettings() {
  const context = useContext(UISettingsContext);
  if (!context) {
    throw new Error("useUISettings must be used within UISettingsProvider");
  }
  return context;
}
