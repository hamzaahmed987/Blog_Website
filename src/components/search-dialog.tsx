"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Clock3, Search, X } from "lucide-react";
import { categories, posts, slugifyTopic } from "@/lib/posts-meta";

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts.slice(0, 5);
    return posts.filter((post) => [post.title, post.excerpt, post.category, ...post.tags].join(" ").toLowerCase().includes(q)).slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(timer);
    };
  }, [open]);

  if (!open) return null;

  const choose = (slug: string) => {
    onClose();
    router.push(`/blog/${slug}`);
  };

  return (
    <div className="fixed inset-0 z-[80] bg-stone-950/60 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label="Search articles" onMouseDown={onClose}>
      <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-stone-950 sm:mt-16" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-center gap-3 border-b border-stone-200 px-5 dark:border-stone-800">
          <Search className="h-5 w-5 text-teal-700 dark:text-teal-300" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => { setQuery(event.target.value); setActive(0); }}
            onKeyDown={(event) => {
              if (event.key === "Escape") onClose();
              if (event.key === "ArrowDown") { event.preventDefault(); setActive((value) => Math.min(results.length - 1, value + 1)); }
              if (event.key === "ArrowUp") { event.preventDefault(); setActive((value) => Math.max(0, value - 1)); }
              if (event.key === "Enter" && results[active]) choose(results[active].slug);
            }}
            placeholder="Search articles, topics and tags…"
            className="h-16 min-w-0 flex-1 bg-transparent text-base text-stone-950 outline-none placeholder:text-stone-400 dark:text-white"
          />
          <button type="button" onClick={onClose} aria-label="Close search" className="rounded-full p-2 text-stone-500 hover:bg-stone-100 dark:hover:bg-stone-900"><X className="h-5 w-5" /></button>
        </div>
        <div className="max-h-[62vh] overflow-y-auto p-3">
          <p className="px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-[0.16em] text-stone-400">{query ? `${results.length} result${results.length === 1 ? "" : "s"}` : "Start with a recent story"}</p>
          {results.length ? results.map((post, index) => (
            <button key={post.slug} type="button" onMouseEnter={() => setActive(index)} onClick={() => choose(post.slug)} className={`flex w-full items-center justify-between gap-4 rounded-2xl px-3 py-3 text-left transition ${active === index ? "bg-teal-50 dark:bg-teal-950/60" : ""}`}>
              <span>
                <span className="block text-xs font-bold uppercase tracking-wide text-teal-700 dark:text-teal-300">{post.category}</span>
                <span className="mt-0.5 block font-serif text-lg font-bold leading-snug text-stone-950 dark:text-white">{post.title}</span>
                <span className="mt-1 flex items-center gap-1 text-xs text-stone-500"><Clock3 className="h-3.5 w-3.5" /> {post.readingMinutes} min read</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-teal-700 dark:text-teal-300" />
            </button>
          )) : <p className="px-3 py-10 text-center text-stone-500">No stories match “{query}”. Try a broader topic.</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-stone-200 px-5 py-4 dark:border-stone-800">
          <span className="text-xs font-bold uppercase tracking-wide text-stone-400">Topics</span>
          {categories.slice(0, 6).map((category) => (
            <Link key={category} href={`/topics/${slugifyTopic(category)}`} onClick={onClose} className="rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-teal-50 hover:text-teal-800 dark:bg-stone-900 dark:text-stone-200">{category}</Link>
          ))}
          <span className="ml-auto hidden text-xs text-stone-400 sm:block">↑↓ navigate · Enter open · Esc close</span>
        </div>
      </div>
    </div>
  );
}
