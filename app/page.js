"use client";

import { useEffect, useState } from "react";
import { HOME_SEARCH_QUERY_KEY } from "@/lib/reflections/searchQuery";
import { navigateToReflectSearch } from "@/lib/navigation/reflectNav";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CloudRainIcon,
  HeartBreakIcon,
  InfinityIcon,
  MoonStarsIcon,
  NoteIcon,
  PenIcon,
  PlantIcon,
  ChartBarIcon,
  SunDimIcon,
  WindIcon,
} from "@phosphor-icons/react";
import SiteHeader from "@/components/SiteHeader";
import { SearchIcon } from "@/components/icons";
import { useUISettings } from "@/components/UISettingsProvider";
import { useAuth } from "@/components/AuthProvider";
import { searchDebug } from "@/lib/search/searchDebug";

const EXPLORE_BY_EMOTION = [
  { labelKey: "emotionSadness", query: "sadness sorrow comfort healing", Icon: CloudRainIcon, emotionBg: "bg-[#F2F6F2]", emotionText: "text-(--teal)" },
  { labelKey: "emotionGrief", query: "grief loss patience comfort", Icon: HeartBreakIcon, emotionBg: "bg-[#FFF2EB]", emotionText: "text-[#b85c3e]" },
  { labelKey: "emotionGratitude", query: "gratitude family blessings rizq love", Icon: SunDimIcon, emotionBg: "bg-[#F2F6F2]", emotionText: "text-(--teal)" },
  { labelKey: "emotionHope", query: "hope mercy ease after hardship", Icon: PlantIcon, emotionBg: "bg-[#FFF2EB]", emotionText: "text-[#b85c3e]" },
  { labelKey: "emotionAnxiety", query: "anxiety worry peace of heart trust", Icon: WindIcon, emotionBg: "bg-[#F2F6F2]", emotionText: "text-(--teal)" },
  { labelKey: "emotionPeace", query: "peace tranquility heart contentment", Icon: MoonStarsIcon, emotionBg: "bg-[#FFF2EB]", emotionText: "text-[#b85c3e]" },
];

const HOW_STEPS = [
  {
    stepKey: "howStep01",
    titleKey: "howStep01Title",
    bodyKey: "howStep01Body",
    cardBorder: "border-[#8FC4C4]",
    cardBg: "bg-[#EBF5F5]",
    stepColor: "text-[#3d6666]",
    iconColor: "text-[#2D4F4F]",
    Icon: InfinityIcon,
  },
  {
    stepKey: "howStep02",
    titleKey: "howStep02Title",
    bodyKey: "howStep02Body",
    cardBorder: "border-[#B79F92]",
    cardBg: "bg-[#FFF2EB]",
    stepColor: "text-[#b85c3e]",
    iconColor: "text-[#c45c3e]",
    Icon: NoteIcon,
  },
  {
    stepKey: "howStep03",
    titleKey: "howStep03Title",
    bodyKey: "howStep03Body",
    cardBorder: "border-[#9AC09A]",
    cardBg: "bg-[#F2F6F2]",
    stepColor: "text-[#4a6b58]",
    iconColor: "text-[#3d6b58]",
    Icon: PenIcon,
  },
  {
    stepKey: "howStep04",
    titleKey: "howStep04Title",
    bodyKey: "howStep04Body",
    cardBorder: "border-[#A79ACF]",
    cardBg: "bg-[#F4F2FB]",
    stepColor: "text-[#5b4f8a]",
    iconColor: "text-[#6b5ca5]",
    Icon: ChartBarIcon,
  },
];

export default function Home() {
  const [emotion, setEmotion] = useState("");
  const { tafseerSource, t } = useUISettings();
  const { authReady, isAuthenticated, openSignIn, trackActivity, usedFallback } = useAuth();
  const router = useRouter();

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(HOME_SEARCH_QUERY_KEY);
      if (stored?.trim()) setEmotion(stored.trim());
    } catch {
      /* ignore */
    }
  }, []);

  function startReflectSearch(trimmed) {
    searchDebug("home.submit", { query: trimmed, authReady, isAuthenticated });
    navigateToReflectSearch(router, { query: trimmed, tafseerSource });
    if (isAuthenticated) {
      void trackActivity();
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = emotion.trim();
    if (!trimmed) return;

    if (!authReady) {
      toast.message(t("homeSessionPreparing"));
    }

    if (authReady && !isAuthenticated) {
      openSignIn();
      toast.message(t("homeSignInPrompt"));
    }

    startReflectSearch(trimmed);
  }

  function handleExploreCard(query) {
    const trimmed = query.trim();
    if (!trimmed) return;
    setEmotion(trimmed);

    if (authReady && !isAuthenticated) {
      openSignIn();
      toast.message(t("homeSignInPrompt"));
    }

    startReflectSearch(trimmed);
  }

  return (
    <div className="relative min-h-screen">
      <SiteHeader />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 overflow-hidden px-4 pb-16 sm:gap-20 sm:px-6">
        {usedFallback ? (
          <p className={isAuthenticated ? "-mt-10 text-xs text-amber-700" : "mt-6 text-xs text-amber-700"}>
            {t("homeFallbackNotice")}
          </p>
        ) : null}

        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 h-screen w-screen overflow-hidden"
        >
          <div className="absolute -top-40 start-[6%] h-[22rem] w-[22rem] rounded-full bg-[#1f6b71]/12 blur-[100px]" />
          <div className="absolute top-12 end-[4%] h-[20rem] w-[20rem] rounded-full bg-[#d48d62]/10 blur-[100px]" />
          <div className="absolute bottom-0 start-1/2 h-48 w-[min(100%,48rem)] -translate-x-1/2 rounded-full bg-[#1f6b71]/8 blur-[80px] rtl:translate-x-1/2" />
        </div>

        <section className="relative overflow-hidden pb-8 pt-30 sm:pb-10 sm:pt-35">
          <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center px-4 text-center sm:px-6">
            <p className="home-eyebrow rounded-full bg-(--peach-soft) px-4 py-1 text-xs font-semibold tracking-[0.2em] text-(--peach) uppercase">
              {t("homeEyebrow")}
            </p>
            <h1 className="mt-6 text-5xl leading-[1.15] text-(--teal) sm:text-7xl sm:leading-none">
              {t("homeTitleBefore")}
              <span className="italic text-(--peach)">{t("homeTitleAccent")}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {t("homeSubtitle")}
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-10 flex w-full max-w-4xl flex-col items-stretch justify-between gap-3 rounded-3xl border border-border bg-white p-3 shadow-md sm:flex-row sm:rounded-full sm:py-1.5 sm:ps-4 sm:pe-1.5"
            >
              <div className="flex grow items-center gap-2">
                <label htmlFor="emotion" className="sr-only">
                  {t("homeSearchLabel")}
                </label>
                <span className="shrink-0 text-slate-400" aria-hidden>
                  <SearchIcon className="h-5 w-5" />
                </span>
                <input
                  id="emotion"
                  name="emotion"
                  value={emotion}
                  onChange={(event) => setEmotion(event.target.value)}
                  placeholder={t("homeSearchPlaceholder")}
                  className="h-11 min-w-0 flex-1 rounded-full border-0 px-1 text-sm text-slate-800 outline-none placeholder:text-slate-400"
                  required
                />
              </div>
              <div className="flex w-full items-center sm:w-auto">
                <button
                  type="submit"
                  className="h-11 w-full rounded-full bg-(--peach) px-6 text-sm font-semibold text-white transition hover:brightness-105 sm:w-auto sm:min-w-[7.5rem]"
                >
                  {t("homeReflectCta")}
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="mt-10 w-full text-start" aria-labelledby="explore-heading">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 id="explore-heading" className="font-serif text-3xl text-(--teal) sm:text-4xl">
              {t("homeExploreHeading")}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              {t("homeExploreBody")}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {EXPLORE_BY_EMOTION.map((item) => {
                const Icon = item.Icon;
                return (
                  <button
                    key={item.labelKey}
                    type="button"
                    onClick={() => handleExploreCard(item.query)}
                    className={`flex flex-col items-center rounded-3xl border border-(--border) bg-white px-4 py-6 text-center transition hover:border-(--teal)/35 hover:shadow-md focus-visible:focus-ring ${item.emotionText}`}
                  >
                    <span className={`flex h-14 w-14 items-center justify-center rounded-full ${item.emotionBg}`}>
                      <Icon className="h-7 w-7" />
                    </span>
                    <span className="mt-4 font-serif text-base leading-snug">{t(item.labelKey)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="mt-10 flex flex-col items-center justify-center text-center" aria-labelledby="how-heading">
          <h2
            id="how-heading"
            className="home-how-heading font-serif text-3xl font-bold tracking-[0.12em] text-[#2D4F4F] sm:text-[2rem]"
          >
            {t("homeHowHeading")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#7C8E8E] sm:text-[0.9375rem]">
            {t("homeHowBody")}
          </p>
          <div className="mt-12 grid items-center justify-center gap-6 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-4 lg:gap-7">
            {HOW_STEPS.map((item) => {
              const Icon = item.Icon;
              return (
                <article
                  key={item.stepKey}
                  className={`flex h-full flex-col items-center rounded-[1.75rem] border px-8 py-10 text-center shadow-md sm:px-9 sm:py-11 ${item.cardBg} ${item.cardBorder}`}
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-white shadow-md ring-1 ring-slate-900/5">
                    <Icon className={`h-8 w-8 ${item.iconColor}`} />
                  </div>
                  <p className={`how-step-label text-[11px] font-bold tracking-[0.22em] ${item.stepColor}`}>
                    {t(item.stepKey)}
                  </p>
                  <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#2D4F4F] sm:text-[1.125rem]">
                    {t(item.titleKey)}
                  </h3>
                  <p className="mt-3 max-w-68 text-sm leading-relaxed text-[#7C8E8E] sm:max-w-none">
                    {t(item.bodyKey)}
                  </p>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
