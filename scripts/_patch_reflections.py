from pathlib import Path

path = Path(r"c:\repos\tadabbur-reflect\app\reflections\page.js")
text = path.read_text(encoding="utf-8")
start = text.index("  const confirmDeleteReflection = () => {")

new_tail = r'''  const confirmDeleteReflection = () => {
    if (!pendingDeleteId) return;
    const id = pendingDeleteId;
    setPendingDeleteId(null);
    const deleted = deleteReflection(id);
    if (!deleted) {
      toast.error(t("reflectionsDeleteFailed"));
      return;
    }
    setReflections((prev) => prev.filter((r) => r.id !== id));
    toast.success(t("reflectionsDeleted"));
  };

  return (
    <div className="min-h-screen">
      <ConfirmModal
        open={pendingDeleteId != null}
        title={t("reflectionsDeleteConfirmTitle")}
        description={t("reflectionsDeleteConfirmBody")}
        cancelLabel={t("reflectionsCancel")}
        confirmLabel={t("reflectionsDelete")}
        danger
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={confirmDeleteReflection}
      />
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-20 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-5xl text-[var(--teal)]">{t("reflectionsTitle")}</h1>
            <p className="mt-2 text-sm text-slate-600">{t("reflectionsSubtitle")}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[var(--teal)] px-5 text-sm font-semibold text-white transition hover:brightness-105 focus-visible:focus-ring"
            >
              {t("reflectionsNew")}
            </Link>
          </div>
        </div>

        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch" ref={filterRef}>
          <div className="relative min-w-0 flex-1">
            <span className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400">
              <SearchIcon className="h-5 w-5" />
            </span>
            <label htmlFor="dash-search" className="sr-only">
              {t("reflectionsSearchLabel")}
            </label>
            <input
              id="dash-search"
              name="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="focus-ring h-12 w-full rounded-full border border-[var(--border)] bg-white py-3 ps-12 pe-4 text-sm text-slate-800 placeholder:text-slate-400"
              placeholder={t("reflectionsSearchPlaceholder")}
            />
          </div>
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-white px-5 text-sm font-medium text-slate-900 transition hover:bg-slate-50"
              aria-expanded={filtersOpen}
              aria-controls="reflection-filters"
            >
              <SlidersIcon className="h-4 w-4 text-slate-600" />
              {t("reflectionsFilters")}
              {hasActiveFilters ? (
                <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[var(--peach-soft)] px-1.5 text-xs font-semibold text-[var(--peach)]">
                  {filterCount}
                </span>
              ) : null}
            </button>
            {filtersOpen ? (
              <div
                id="reflection-filters"
                className="absolute end-0 z-20 mt-2 w-[min(100vw-2rem,22rem)] rounded-2xl border border-[var(--border)] bg-white p-4 shadow-lg"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t("reflectionsDate")}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <label className="block text-xs text-slate-600">
                    {t("reflectionsFrom")}
                    <input
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                      className="focus-ring mt-1 w-full rounded-lg border border-[var(--border)] px-2 py-2 text-sm"
                    />
                  </label>
                  <label className="block text-xs text-slate-600">
                    {t("reflectionsTo")}
                    <input
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                      className="focus-ring mt-1 w-full rounded-lg border border-[var(--border)] px-2 py-2 text-sm"
                    />
                  </label>
                </div>
                {allTags.length > 0 ? (
                  <>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">{t("reflectionsTags")}</p>
                    <ul className="mt-2 max-h-40 space-y-2 overflow-y-auto">
                      {allTags.map((tag) => (
                        <li key={tag}>
                          <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                            <input
                              type="checkbox"
                              checked={selectedTags.includes(tag)}
                              onChange={() => toggleTagFilter(tag)}
                              className="rounded border-slate-300 text-[var(--teal)] focus:ring-[var(--teal)]"
                            />
                            <span className="bidi-plain">{tag}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="mt-4 text-xs text-slate-500">{t("reflectionsTagsHint")}</p>
                )}
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 w-full rounded-full border border-[var(--border)] py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    {t("reflectionsClearFilters")}
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {filtered.length === 0 && reflections.length > 0 ? (
          <section className="surface-card mt-8 p-10 text-center">
            <h2 className="text-2xl text-slate-800">{t("reflectionsNoMatches")}</h2>
            <p className="mt-2 text-sm text-slate-600">{t("reflectionsNoMatchesBody")}</p>
          </section>
        ) : null}

        {loadingInitial ? (
          <section className="surface-card mt-8 p-10 text-center" aria-busy="true">
            <p className="text-sm text-slate-500">{t("reflectionsLoading")}</p>
          </section>
        ) : null}

        {!loadingInitial && reflections.length === 0 ? (
          <section className="surface-card mt-8 p-10 text-center">
            <h2 className="text-3xl text-slate-800">{t("reflectionsEmpty")}</h2>
            <p className="mt-3 text-sm text-slate-600">{t("reflectionsEmptyBody")}</p>
          </section>
        ) : !loadingInitial && filtered.length > 0 ? (
          <section className="mt-8 grid gap-4 md:grid-cols-2" aria-label={t("reflectionsListLabel")}>
            {filtered.map((item) => (
              <article
                key={item.tempId || item.serverId || item.id}
                className="group flex flex-col rounded-3xl border border-[var(--border)] bg-[linear-gradient(180deg,#ffffff_0%,#fbfaf8_100%)] p-6 text-start shadow-[0_10px_30px_-22px_rgba(15,23,42,0.35)] transition hover:border-[var(--teal)]/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <ReflectionSearchLink
                    reflection={item}
                    className="min-w-0 flex-1 rounded-lg focus-visible:focus-ring"
                  >
                    <p className="inline-flex flex-wrap items-center gap-1 text-xs leading-snug text-[var(--peach)] hover:underline">
                      <ChevronBack className="size-3.5 shrink-0" />
                      {t("reflectionsSearchResultsOn")}{" "}
                      <span className="bidi-plain font-medium text-slate-700 hover:text-[var(--teal)]">
                        &ldquo;{item.emotion || "—"}&rdquo;
                      </span>
                    </p>
                  </ReflectionSearchLink>
                  <div className="flex shrink-0 items-center gap-2">
                    <p className="text-xs font-medium text-slate-500">{formatDate(item.createdAt, language)}</p>
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md text-rose-600 transition hover:bg-rose-50 hover:text-rose-700 focus-visible:focus-ring"
                      aria-label={t("reflectionsDeleteAria", { title: item.title || t("reflectionsUntitled") })}
                      title={t("reflectionsDeleteTitle")}
                    >
                      <Trash2Icon className="size-4" />
                    </button>
                  </div>
                </div>
                {(item.ayahs || []).length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t("reflectionsVersesLabel")}>
                    {(item.ayahs || []).map((ayah, idx) => {
                      const label = ayahCapsuleLabel(ayah);
                      if (!label) return null;
                      return (
                        <li
                          key={ayah.id ?? ayah.verseKey ?? idx}
                          className="flex items-center gap-2 text-sm font-bold text-[var(--peach)]"
                        >
                          <BookOpenTextIcon />
                          <span className="bidi-plain">{label}</span>
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                <div className="mt-4 flex flex-1 flex-col gap-2">
                  {item.title ? (
                    <h2 className="text-2xl text-[var(--teal)] group-hover">
                      {item.title || t("reflectionsUntitled")}
                    </h2>
                  ) : null}
                  <Link
                    href={`/reflections/${getServerReflectionId(item) || item.id}`}
                    className="focus-visible:focus-ring flex flex-1 flex-col justify-between gap-2"
                  >
                    <div className="line-clamp-4 overflow-hidden text-sm">
                      <MarkdownContent>{item.reflectionText || ""}</MarkdownContent>
                    </div>
                    <p className="pt-2 text-xs text-slate-500">
                      {t("reflectionsEditedOn", { date: formatDate(item.updatedAt || item.createdAt, language) })}
                    </p>
                    <div className="flex w-full items-end justify-between">
                      {(item.tags || []).length > 0 ? (
                        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t("reflectionsYourTags")}>
                          {(item.tags || []).slice(0, 4).map((tagItem) => (
                            <li
                              key={tagItem}
                              className="rounded-full border border-[var(--border)] bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                            >
                              <span className="bidi-plain">{tagItem}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </Link>
                </div>
              </article>
            ))}
          </section>
        ) : null}

        {showLoadMore ? (
          <LoadMoreButton
            loadingMore={loadingMore}
            onClick={loadMore}
            labels={{ loading: t("reflectionsLoadingMore"), loadMore: t("reflectionsLoadMore") }}
          />
        ) : null}
      </main>
    </div>
  );
}
'''

path.write_text(text[:start] + new_tail, encoding="utf-8")
print("updated", path)
