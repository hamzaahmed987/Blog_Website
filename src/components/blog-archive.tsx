"use client";

import { useEffect, useMemo, useState } from "react";
import { Bookmark, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { categories, posts, tags } from "@/lib/posts-meta";
import { useBookmarks } from "@/lib/reader-store";
import { PostCard } from "./post-card";

type Sort = "newest" | "oldest" | "quickest" | "title";

export function BlogArchive({ initialQuery = "", initialCategory = "All", initialTag = "" }: { initialQuery?: string; initialCategory?: string; initialTag?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(categories.includes(initialCategory) ? initialCategory : "All");
  const [tag, setTag] = useState(tags.includes(initialTag) ? initialTag : "");
  const [sort, setSort] = useState<Sort>("newest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [savedOnly, setSavedOnly] = useState(false);
  const [visible, setVisible] = useState(9);
  const { bookmarks } = useBookmarks();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = posts.filter((post) => {
      if (category !== "All" && post.category !== category) return false;
      if (tag && !post.tags.includes(tag)) return false;
      if (savedOnly && !bookmarks.includes(post.slug)) return false;
      if (!q) return true;
      return [post.title, post.excerpt, post.category, ...post.tags].join(" ").toLowerCase().includes(q);
    });
    return [...result].sort((a, b) => {
      if (sort === "oldest") return a.publishedAt.localeCompare(b.publishedAt);
      if (sort === "quickest") return a.readingMinutes - b.readingMinutes || b.publishedAt.localeCompare(a.publishedAt);
      if (sort === "title") return a.title.localeCompare(b.title);
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [bookmarks, category, query, savedOnly, sort, tag]);

  useEffect(() => {
    setVisible(9);
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "All") params.set("category", category);
    if (tag) params.set("tag", tag);
    const next = params.toString() ? `/blog?${params.toString()}` : "/blog";
    window.history.replaceState(null, "", next);
  }, [category, query, tag]);

  const hasFilters = Boolean(query || category !== "All" || tag || savedOnly);
  const clear = () => { setQuery(""); setCategory("All"); setTag(""); setSavedOnly(false); setSort("newest"); };

  return (
    <div>
      <div className="rounded-3xl border border-stone-200 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-stone-950 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by title, topic or keyword…" className="h-12 w-full rounded-full border border-stone-300 bg-[#fbfaf7] pl-12 pr-11 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10 dark:border-stone-700 dark:bg-stone-900 dark:text-white" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"><X className="h-4 w-4" /></button>}
          </label>
          <div className="flex gap-2">
            <label className="relative flex-1 lg:flex-none">
              <span className="sr-only">Sort articles</span>
              <SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
              <select value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="h-12 w-full appearance-none rounded-full border border-stone-300 bg-white pl-11 pr-8 font-semibold text-stone-700 outline-none focus:border-teal-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 lg:w-48">
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="quickest">Quickest reads</option>
                <option value="title">Title A–Z</option>
              </select>
            </label>
            <div className="flex rounded-full border border-stone-300 p-1 dark:border-stone-700" aria-label="Article layout">
              <button type="button" onClick={() => setView("grid")} aria-pressed={view === "grid"} aria-label="Grid view" className={`grid h-10 w-10 place-items-center rounded-full ${view === "grid" ? "bg-teal-800 text-white" : "text-stone-500"}`}><LayoutGrid className="h-4 w-4" /></button>
              <button type="button" onClick={() => setView("list")} aria-pressed={view === "list"} aria-label="List view" className={`grid h-10 w-10 place-items-center rounded-full ${view === "list" ? "bg-teal-800 text-white" : "text-stone-500"}`}><List className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2" aria-label="Filter by category">
          {["All", ...categories].map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`rounded-full px-3.5 py-2 text-sm font-bold transition ${category === item ? "bg-teal-800 text-white" : "bg-stone-100 text-stone-600 hover:bg-teal-50 hover:text-teal-800 dark:bg-stone-900 dark:text-stone-300"}`}>{item}</button>
          ))}
          <button type="button" onClick={() => setSavedOnly((value) => !value)} aria-pressed={savedOnly} className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-bold transition ${savedOnly ? "bg-amber-300 text-stone-950" : "bg-stone-100 text-stone-600 hover:bg-amber-50 dark:bg-stone-900 dark:text-stone-300"}`}><Bookmark className="h-4 w-4" /> Saved only</button>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" aria-label="Filter by tag">
          {tags.map((item) => (
            <button key={item} type="button" onClick={() => setTag(tag === item ? "" : item)} aria-pressed={tag === item} className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${tag === item ? "bg-stone-950 text-white dark:bg-white dark:text-stone-950" : "text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-900"}`}>#{item}</button>
          ))}
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3" aria-live="polite">
        <p className="font-semibold text-stone-600 dark:text-stone-300">Showing <strong className="text-stone-950 dark:text-white">{Math.min(visible, filtered.length)}</strong> of <strong className="text-stone-950 dark:text-white">{filtered.length}</strong> {filtered.length === 1 ? "matching article" : "matching articles"}{hasFilters ? ` (${posts.length} total)` : ""}</p>
        {hasFilters && <button type="button" onClick={clear} className="inline-flex items-center gap-1.5 font-bold text-teal-800 hover:underline dark:text-teal-300"><X className="h-4 w-4" /> Clear all filters</button>}
      </div>

      {filtered.length ? (
        <>
          <div className={view === "grid" ? "mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3" : "mt-6 grid gap-5"}>
            {filtered.slice(0, visible).map((post, index) => <PostCard key={post.slug} post={post} variant={view === "list" ? "list" : "standard"} priority={index < 3} />)}
          </div>
          {visible < filtered.length && (
            <div className="mt-10 text-center">
              <button type="button" onClick={() => setVisible((value) => value + 9)} className="h-12 rounded-full bg-teal-800 px-7 font-bold text-white transition hover:bg-teal-900">Load more articles</button>
              <p className="mt-3 text-sm text-stone-500">{filtered.length - visible} more waiting</p>
            </div>
          )}
        </>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center dark:border-stone-700 dark:bg-stone-950">
          <Search className="mx-auto h-10 w-10 text-stone-300" />
          <h2 className="mt-4 font-serif text-3xl font-bold text-stone-950 dark:text-white">No articles found</h2>
          <p className="mx-auto mt-2 max-w-md leading-7 text-stone-500">Try a shorter search, choose another topic, or clear the filters to see the full archive.</p>
          <button type="button" onClick={clear} className="mt-6 h-11 rounded-full bg-teal-800 px-6 font-bold text-white">Clear filters</button>
        </div>
      )}
    </div>
  );
}
