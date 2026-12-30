import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github, Instagram, Linkedin, MapPin } from "lucide-react";
import { PostCard } from "@/components/post-card";
import { author, categories, posts } from "@/lib/posts-meta";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Hamza Ahmed, Author", description: author.bio, alternates: { canonical: "/author" } };

export default function AuthorPage() {
  return (
    <>
      <section className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[320px_1fr] lg:items-center lg:px-8">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] shadow-2xl shadow-stone-900/15 lg:mx-0">
            <Image src={author.avatar} alt={author.name} fill priority sizes="320px" className="object-cover" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">Author &amp; publisher</p>
            <h1 className="mt-3 font-serif text-5xl font-black tracking-tight text-stone-950 dark:text-white sm:text-6xl">{author.name}</h1>
            <p className="mt-3 text-xl font-semibold text-teal-800 dark:text-teal-300">{author.role}</p>
            <p className="mt-6 max-w-3xl text-lg leading-9 text-stone-600 dark:text-stone-300">{author.bio} His work spans modern websites, AI agents that automate customer handling, web SEO and DevOps — and this journal is where the lessons become public.</p>
            <p className="mt-4 flex items-center gap-2 font-semibold text-stone-500"><MapPin className="h-4 w-4" /> {author.location}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={site.portfolio} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-teal-800 px-5 font-bold text-white">Portfolio <ArrowUpRight className="h-4 w-4" /></a>
              {[{ href: site.github, label: "GitHub", Icon: Github }, { href: site.linkedin, label: "LinkedIn", Icon: Linkedin }, { href: site.instagram, label: "Instagram", Icon: Instagram }].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full border border-stone-300 bg-white px-5 font-bold text-stone-700 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200"><Icon className="h-4 w-4" /> {label}</a>
              ))}
              <Link href="/contact" className="inline-flex h-11 items-center rounded-full border border-stone-300 bg-white px-5 font-bold text-stone-700 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200">Contact</Link>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              {[[posts.length, "articles"], [categories.length, "topics"], ["3", "core services"]].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-[#fbfaf7] p-4 dark:bg-stone-900"><dd className="font-serif text-3xl font-black text-stone-950 dark:text-white">{value}</dd><dt className="text-sm font-semibold text-stone-500">{label}</dt></div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">From Hamza</p>
        <h2 className="mt-2 font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">Latest articles</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.slice(0, 6).map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
        <div className="mt-10 text-center"><Link href="/blog" className="inline-flex h-12 items-center rounded-full bg-teal-800 px-7 font-bold text-white">View every article</Link></div>
      </section>
    </>
  );
}
