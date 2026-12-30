"use client";

import Link from "next/link";
import { Bookmark, BookOpen } from "lucide-react";
import { posts } from "@/lib/posts-meta";
import { useBookmarks } from "@/lib/reader-store";
import { PostCard } from "./post-card";

export function SavedArticles() {
  const { bookmarks } = useBookmarks();
  const saved = bookmarks.map((slug) => posts.find((post) => post.slug === slug)).filter(Boolean);
  if (!saved.length) {
    return (
      <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-16 text-center dark:border-stone-700 dark:bg-stone-950">
        <Bookmark className="mx-auto h-11 w-11 text-stone-300" />
        <h2 className="mt-4 font-serif text-3xl font-bold text-stone-950 dark:text-white">Your reading list is empty</h2>
        <p className="mx-auto mt-2 max-w-md leading-7 text-stone-500">Tap the bookmark on any article and it will wait for you here on this device.</p>
        <Link href="/blog" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-teal-800 px-6 font-bold text-white"><BookOpen className="h-4 w-4" /> Browse articles</Link>
      </div>
    );
  }
  return (
    <>
      <p className="mb-6 font-semibold text-stone-600 dark:text-stone-300">{saved.length} saved {saved.length === 1 ? "article" : "articles"} · stored privately in this browser</p>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {saved.map((post, index) => post && <PostCard key={post.slug} post={post} priority={index === 0} />)}
      </div>
    </>
  );
}
