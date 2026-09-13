"use client";

import { useUISettings } from "@/components/UISettingsProvider";
import { LOCALES } from "@/lib/i18n";

export default function LanguageToggle({ className = "" }) {
  const { language, setLanguage, t } = useUISettings();
  const isArabic = language === LOCALES.AR;

  return (
    <div
      role="group"
      aria-label={t("languageLabel")}
      className={`inline-flex items-center rounded-full border border-slate-200/90 bg-white/90 p-0.5 shadow-sm backdrop-blur-sm ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage(LOCALES.EN)}
        aria-pressed={!isArabic}
        className={`min-h-8 min-w-9 rounded-full px-2.5 text-[11px] font-semibold tracking-wide transition ${
          !isArabic
            ? "bg-(--teal) text-white shadow-sm"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage(LOCALES.AR)}
        aria-pressed={isArabic}
        lang="ar"
        className={`min-h-8 min-w-9 rounded-full px-2.5 text-[12px] font-semibold transition ${
          isArabic
            ? "bg-(--teal) text-white shadow-sm"
            : "text-slate-500 hover:text-slate-800"
        }`}
      >
        ع
      </button>
    </div>
  );
}
