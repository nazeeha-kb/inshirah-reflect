"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import ProfileCard from "@/components/dashboard/ProfileCard";
import { useAuth } from "@/components/AuthProvider";
import { useUISettings } from "@/components/UISettingsProvider";
import { ChevronForward } from "@/components/DirectionalIcon";
import {
  formatInsightMonthDay,
  getDailyReflectionStreak,
  getLastReflectionDateIso,
  getMostFrequentTag,
} from "@/lib/reflections/stats";
import { getStoredReflections } from "@/lib/storage/reflections";

export default function DashboardPage() {
  const { authReady, streak: authStreak, user } = useAuth();
  const { t, language } = useUISettings();
  const [reflections, setReflections] = useState([]);

  useEffect(() => {
    setReflections(getStoredReflections());
  }, []);

  const total = reflections.length;
  const localStreak = useMemo(() => getDailyReflectionStreak(reflections), [reflections]);
  const reflectionStreak = authStreak?.currentStreak ?? localStreak;
  const longestStreak = authStreak?.longestStreak ?? reflectionStreak;
  const topTag = useMemo(() => getMostFrequentTag(reflections), [reflections]);
  const lastIso = useMemo(() => getLastReflectionDateIso(reflections), [reflections]);
  const themeWord = topTag ? topTag.charAt(0).toUpperCase() + topTag.slice(1) : null;

  const streakHint = !authReady
    ? null
    : user?.kind === "guest"
      ? t("dashboardStreakGuest")
      : user?.kind === "user"
        ? t("dashboardStreakSynced")
        : t("dashboardStreakLocal");

  const lastLabel = lastIso
    ? new Date(lastIso).toLocaleDateString(language === "ar" ? "ar" : "en", {
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-6 md:pt-15s">
        <div className="space-y-8">
          <ProfileCard />

          <div className="grid grid-cols-12 gap-4">
            <section className="surface-card dashboard-card col-span-full sm:col-span-6">
              <small>{t("dashboardMilestones")}</small>
              <p className="dashboard-card__number">{total}</p>
              <p className="text-md font-semibold text-slate-500">{t("dashboardTotalReflections")}</p>
            </section>

            <section className="surface-card dashboard-card col-span-full sm:col-span-6">
              <small>{t("dashboardConsistency")}</small>
              <p className="dashboard-card__number">{authReady ? reflectionStreak : "—"}</p>
              <p className="text-md font-semibold text-slate-500">{t("dashboardDayStreak")}</p>
              {streakHint ? <p className="text-xs text-slate-400">{streakHint}</p> : null}
              {longestStreak > reflectionStreak ? (
                <p className="text-xs text-slate-400">{t("dashboardLongest", { count: longestStreak })}</p>
              ) : null}
            </section>

            <section className="surface-card dashboard-card col-span-full gap-6 sm:col-span-6">
              <small>{t("dashboardInnerLandscape")}</small>
              <div className="font-serif text-2xl font-light text-[var(--teal)] md:text-4xl">
                {themeWord ? (
                  <div className="flex flex-col">
                    {t("dashboardOftenReflect")}
                    <span className="bidi-plain font-serif italic text-[var(--peach)]">{themeWord}</span>
                  </div>
                ) : (
                  t("dashboardThemesEmpty")
                )}
              </div>
            </section>

            <section className="surface-card dashboard-card col-span-full gap-6 sm:col-span-6">
              <small>{t("dashboardRecency")}</small>
              <div className="font-serif text-2xl font-light text-[var(--teal)] md:text-4xl">
                {lastLabel ? (
                  <div className="flex flex-col">
                    {t("dashboardLastReflection")}{" "}
                    <span className="font-serif text-slate-500">{lastLabel}</span>
                  </div>
                ) : (
                  t("dashboardNoReflections")
                )}
              </div>
            </section>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-12 min-w-[16rem] items-center justify-center rounded-full bg-[var(--teal)] px-8 text-sm font-semibold text-white shadow-lg transition hover:brightness-105 focus-visible:focus-ring"
          >
            {t("dashboardWriteNew")}
          </Link>
          <Link
            href="/reflections"
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-500 transition hover:text-[var(--teal)]"
          >
            {t("dashboardViewHistory")}
            <ChevronForward className="size-4" />
          </Link>
        </div>
      </main>
    </div>
  );
}
