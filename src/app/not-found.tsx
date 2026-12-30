import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { PostCard } from "@/components/post-card";
import { posts } from "@/lib/posts-meta";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-serif text-7xl font-black text-teal-800/20 dark:text-teal-200/20">404</p>
        <h1 className="mt-2 font-serif text-5xl font-black tracking-tight text-stone-950 dark:text-white">That story is not here.</h1>
        <p className="mt-4 text-lg leading-8 text-stone-600 dark:text-stone-300">The link may be old, or the article may have moved. Search the archive or start with a recent story below.</p>
        <Link href="/blog" className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-teal-800 px-6 font-bold text-white"><Search className="h-4 w-4" /> Search articles <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {posts.slice(0, 3).map((post) => <PostCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
