import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { author, formatDate, slugifyTopic, type BlogPostMeta } from "@/lib/posts-meta";
import { BookmarkButton } from "./bookmark-button";

export function PostCard({ post, variant = "standard", priority = false }: { post: BlogPostMeta; variant?: "standard" | "compact" | "list"; priority?: boolean }) {
  if (variant === "compact") {
    return (
      <article className="group flex gap-4 border-b border-stone-200 py-5 last:border-0 dark:border-stone-800">
        <Link href={`/blog/${post.slug}`} className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
          <Image src={post.image} alt={post.imageAlt} fill sizes="96px" className="object-cover transition duration-500 group-hover:scale-105" />
        </Link>
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-300">{post.category}</p>
          <h3 className="mt-1 font-serif text-lg font-bold leading-snug text-stone-950 dark:text-white">
            <Link href={`/blog/${post.slug}`} className="hover:text-teal-800 dark:hover:text-teal-200">{post.title}</Link>
          </h3>
          <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">{formatDate(post.publishedAt)} · {post.readingMinutes} min read</p>
        </div>
      </article>
    );
  }

  return (
    <article className={`group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-[0_1px_2px_rgba(28,25,23,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-stone-900/10 dark:border-stone-800 dark:bg-stone-950 ${variant === "list" ? "sm:grid sm:grid-cols-[280px_1fr]" : ""}`}>
      <Link href={`/blog/${post.slug}`} className={`relative block overflow-hidden bg-stone-200 dark:bg-stone-800 ${variant === "list" ? "aspect-[16/10] sm:aspect-auto sm:min-h-full" : "aspect-[16/10]"}`} aria-label={`Read ${post.title}`}>
        <Image src={post.image} alt={post.imageAlt} fill priority={priority} sizes={variant === "list" ? "(min-width: 640px) 280px, 100vw" : "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"} className="object-cover transition duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-teal-900 shadow-sm">{post.category}</span>
      </Link>
      <div className="flex flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
            <Clock3 className="h-3.5 w-3.5" /> {post.readingMinutes} min read
          </p>
          <BookmarkButton slug={post.slug} title={post.title} compact />
        </div>
        <h3 className="mt-3 font-serif text-2xl font-bold leading-tight text-stone-950 dark:text-white">
          <Link href={`/blog/${post.slug}`} className="decoration-teal-600 decoration-2 underline-offset-4 hover:underline">{post.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-3 leading-7 text-stone-600 dark:text-stone-300">{post.excerpt}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {post.tags.slice(0, 3).map((tag) => (
            <Link key={tag} href={`/topics/${slugifyTopic(tag)}`} className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-600 transition hover:bg-teal-50 hover:text-teal-800 dark:bg-stone-900 dark:text-stone-300 dark:hover:bg-teal-950">
              #{tag}
            </Link>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-stone-100 pt-4 dark:border-stone-900">
          <div className="flex items-center gap-2.5">
            <Image src={author.avatar} alt={author.name} width={34} height={34} className="h-[34px] w-[34px] rounded-full object-cover" />
            <div className="text-xs leading-tight">
              <p className="font-bold text-stone-900 dark:text-white">{author.name}</p>
              <time dateTime={post.publishedAt} className="text-stone-500 dark:text-stone-400">{formatDate(post.publishedAt)}</time>
            </div>
          </div>
          <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-sm font-bold text-teal-800 hover:gap-2 dark:text-teal-300" aria-label={`Read ${post.title}`}>
            Read <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
