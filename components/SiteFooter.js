"use client";

import { useUISettings } from "@/components/UISettingsProvider";

export default function SiteFooter() {
  const { t } = useUISettings();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto w-full border-t border-slate-200/90 bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 sm:pb-12">
        <div className="flex flex-col gap-2 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footerRights", { year })}</p>
          <p className="text-slate-400">{t("footerTagline")}</p>
        </div>
      </div>
    </footer>
  );
}
