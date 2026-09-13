"use client";

import { useUISettings } from "@/components/UISettingsProvider";

export default function TafseerVisibilityToggle({ className = "", compact = false }) {
  const { showTafseer, setShowTafseer, t } = useUISettings();

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <span className={compact ? "text-xs font-medium text-slate-600" : "text-xs font-semibold uppercase tracking-wide text-slate-500"}>
        {compact ? t("tafseerCompact") : t("tafseerShow")}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={showTafseer}
        aria-label={showTafseer ? t("tafseerHideAria") : t("tafseerShowAria")}
        onClick={() => setShowTafseer((prev) => !prev)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--teal) ${
          showTafseer ? "bg-(--teal)" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute start-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ${
            showTafseer ? "ltr:translate-x-5 rtl:-translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}
