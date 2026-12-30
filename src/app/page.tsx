import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Layers3, Sparkles } from "lucide-react";
import { ContinueReading } from "@/components/continue-reading";
import { NewsletterForm } from "@/components/newsletter-form";
import { PostCard } from "@/components/post-card";
import { author, categories, editorsPicks, featuredPosts, posts, slugifyTopic, tags } from "@/lib/posts-meta";

export default function Home() {
  const lead = featuredPosts[0] || posts[0];
  const secondary = featuredPosts.slice(1, 3);
  const latest = posts.filter((post) => post.slug !== lead.slug).slice(0, 6);

  return (
    <>
      <section className="relative overflow-hidden border-b border-stone-200 dark:border-stone-800">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-teal-200/40 blur-3xl dark:bg-teal-500/10" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl dark:bg-amber-500/10" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-800/15 bg-white/80 px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.16em] text-teal-800 dark:border-teal-300/20 dark:bg-stone-900 dark:text-teal-200">
              <Sparkles className="h-3.5 w-3.5" /> A publication by Hamza Ahmed
            </p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl font-black leading-[1.02] tracking-[-0.035em] text-stone-950 dark:text-white sm:text-6xl lg:text-7xl">
              Ideas on AI, the web &amp; building what&apos;s next.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600 dark:text-stone-300">
              Clear, practical writing for developers, founders and curious readers — without the noise, hype or endless scrolling.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/blog" className="inline-flex h-12 items-center gap-2 rounded-full bg-teal-800 px-6 font-bold text-white shadow-lg shadow-teal-900/15 transition hover:bg-teal-900">
                Start reading <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/author" className="inline-flex h-12 items-center gap-2 rounded-full border border-stone-300 bg-white px-6 font-bold text-stone-800 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-900 dark:text-white">
                Meet the author
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[[`${posts.length}`, "stories"], [`${categories.length}`, "topics"], [`${tags.length}`, "tags to explore"]].map(([value, label]) => (
                <div key={label}><dt className="sr-only">{label}</dt><dd className="font-serif text-3xl font-black text-stone-950 dark:text-white">{value}</dd><dd className="text-sm font-semibold text-stone-500">{label}</dd></div>
              ))}
            </dl>
          </div>

          <article className="group relative overflow-hidden rounded-[2rem] bg-stone-950 shadow-2xl shadow-stone-900/20">
            <Link href={`/blog/${lead.slug}`} className="relative block aspect-[4/3] sm:aspect-[16/11]" aria-label={`Read featured story: ${lead.title}`}>
              <Image src={lead.image} alt={lead.imageAlt} fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover opacity-90 transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/25 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full bg-amber-300 px-3 py-1 text-xs font-black uppercase tracking-wide text-stone-950">Featured story</span>
              <span className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <span className="text-xs font-black uppercase tracking-[0.16em] text-teal-200">{lead.category} · {lead.readingMinutes} min read</span>
                <span className="mt-2 block font-serif text-3xl font-black leading-tight sm:text-4xl">{lead.title}</span>
                <span className="mt-3 line-clamp-2 block leading-7 text-stone-200">{lead.excerpt}</span>
              </span>
            </Link>
          </article>
        </div>
      </section>

      <ContinueReading />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8" aria-labelledby="topics-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">Browse by interest</p>
            <h2 id="topics-heading" className="mt-2 font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">Topics</h2>
          </div>
          <Link href="/blog" className="inline-flex items-center gap-1.5 font-bold text-teal-800 hover:gap-2.5 dark:text-teal-300">All articles <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-7 flex flex-wrap gap-2.5">
          {categories.map((category) => {
            const count = posts.filter((post) => post.category === category).length;
            return (
              <Link key={category} href={`/topics/${slugifyTopic(category)}`} className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2.5 font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200">
                <Layers3 className="h-4 w-4 text-teal-700 dark:text-teal-300" /> {category} <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs dark:bg-stone-800">{count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950" aria-labelledby="editors-picks">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">Hand-picked</p>
            <h2 id="editors-picks" className="mt-2 font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">Editor&apos;s picks</h2>
            <p className="mt-4 max-w-md leading-7 text-stone-600 dark:text-stone-300">The stories I would send a new reader first: useful, clear and worth your time.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {secondary.map((post) => <PostCard key={post.slug} post={post} />)}
            </div>
          </div>
          <div className="rounded-3xl border border-stone-200 bg-[#fbfaf7] p-5 dark:border-stone-800 dark:bg-stone-900/50 sm:p-7">
            {editorsPicks.slice(0, 5).map((post, index) => (
              <div key={post.slug} className="flex gap-4 border-b border-stone-200 py-5 first:pt-0 last:border-0 last:pb-0 dark:border-stone-800">
                <span className="font-serif text-3xl font-black text-teal-800/25 dark:text-teal-200/30">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <p className="text-xs font-black uppercase tracking-wide text-teal-700 dark:text-teal-300">{post.category}</p>
                  <h3 className="mt-1 font-serif text-xl font-bold leading-snug text-stone-950 dark:text-white"><Link href={`/blog/${post.slug}`} className="hover:text-teal-800 dark:hover:text-teal-200">{post.title}</Link></h3>
                  <p className="mt-1 line-clamp-2 text-sm leading-6 text-stone-500 dark:text-stone-400">{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-labelledby="latest-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">Fresh from the journal</p>
            <h2 id="latest-heading" className="mt-2 font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">Latest articles</h2>
          </div>
          <Link href="/blog" className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-300 bg-white px-5 font-bold text-stone-800 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-white">Browse archive <BookOpen className="h-4 w-4" /></Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {latest.map((post, index) => <PostCard key={post.slug} post={post} priority={index < 3} />)}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-[2rem] bg-teal-900 text-white lg:grid-cols-[0.9fr_1.1fr]">
          <div className="p-8 sm:p-12">
            <Image src={author.avatar} alt={author.name} width={76} height={76} className="h-[76px] w-[76px] rounded-3xl object-cover ring-4 ring-white/15" />
            <h2 className="mt-6 font-serif text-4xl font-black leading-tight">Written by a builder, not a content machine.</h2>
            <p className="mt-4 max-w-xl leading-8 text-teal-50/85">{author.bio}</p>
            <Link href="/author" className="mt-6 inline-flex items-center gap-2 font-bold text-amber-200 hover:gap-3">More about Hamza <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="bg-white p-8 text-stone-950 dark:bg-stone-950 dark:text-white sm:p-12">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">The newsletter</p>
            <h2 className="mt-2 font-serif text-3xl font-black">Get the next story in your inbox.</h2>
            <p className="mb-6 mt-3 leading-7 text-stone-600 dark:text-stone-300">Occasional, practical and easy to unsubscribe. Join readers who prefer signal over noise.</p>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
