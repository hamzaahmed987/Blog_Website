import type { Metadata } from "next";
import { BlogArchive } from "@/components/blog-archive";
import { posts } from "@/lib/posts-meta";

export const metadata: Metadata = {
  title: "Articles",
  description: "Browse every article from Hamza's Journal by topic, tag, reading time or keyword.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage({ searchParams }: { searchParams: { q?: string; category?: string; tag?: string } }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">The archive · {posts.length} stories</p>
      <h1 className="mt-3 max-w-3xl font-serif text-5xl font-black tracking-tight text-stone-950 dark:text-white sm:text-6xl">Find your next good read.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600 dark:text-stone-300">Search instantly, filter by topic or tag, sort by reading time, and save anything you want to return to.</p>
      <div className="mt-10">
        <BlogArchive initialQuery={searchParams.q || ""} initialCategory={searchParams.category || "All"} initialTag={searchParams.tag || ""} />
      </div>
    </section>
  );
}
