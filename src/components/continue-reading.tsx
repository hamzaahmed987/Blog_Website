"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, History, Trash2 } from "lucide-react";
import { getPost } from "@/lib/posts-meta";
import { clearReadingHistory, useReadingHistory } from "@/lib/reader-store";

export function ContinueReading() {
  const history = useReadingHistory();
  const items = history.map((item) => ({ item, post: getPost(item.slug) })).filter((entry) => entry.post && entry.item.progress > 2 && entry.item.progress < 98).slice(0, 3);
  if (!items.length) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8" aria-labelledby="continue-reading">
      <div className="rounded-3xl border border-teal-900/10 bg-teal-50/70 p-5 dark:border-teal-300/10 dark:bg-teal-950/30 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <h2 id="continue-reading" className="flex items-center gap-2 font-serif text-2xl font-bold text-stone-950 dark:text-white"><History className="h-5 w-5 text-teal-800 dark:text-teal-300" /> Continue reading</h2>
          <button type="button" onClick={clearReadingHistory} className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-red-700"><Trash2 className="h-4 w-4" /> Clear</button>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {items.map(({ item, post }) => post && (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex gap-4 rounded-2xl bg-white p-3 shadow-sm transition hover:shadow-md dark:bg-stone-950">
              <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl"><Image src={post.image} alt="" fill sizes="96px" className="object-cover" /></span>
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 font-serif font-bold leading-snug text-stone-950 dark:text-white">{post.title}</span>
                <span className="mt-3 block h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800"><span className="block h-full rounded-full bg-teal-700" style={{ width: `${item.progress}%` }} /></span>
                <span className="mt-1.5 flex items-center justify-between text-xs font-semibold text-stone-500"><span>{item.progress}% read</span><ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
