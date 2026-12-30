import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { NewsletterForm } from "@/components/newsletter-form";
import { categories, posts, slugifyTopic } from "@/lib/posts-meta";

export const metadata: Metadata = { title: "About", description: "What Hamza's Journal is about, who it is for and the principles behind every article.", alternates: { canonical: "/about" } };

const principles = [
  { Icon: BookOpenCheck, title: "Useful before clever", text: "Every article should leave the reader with a clearer idea, a better decision or a practical next step." },
  { Icon: ShieldCheck, title: "Honest about limits", text: "No invented statistics, fake engagement or hype. When something is an opinion or a trade-off, it is labelled that way." },
  { Icon: Compass, title: "Curious across topics", text: "AI and web development are the centre, but travel, lifestyle and sustainability keep the journal human." },
  { Icon: Sparkles, title: "Clean reading experience", text: "Fast pages, readable typography, dark mode, saved articles and search that respects your time." },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">About the journal</p>
          <h1 className="mt-3 font-serif text-5xl font-black leading-[1.05] tracking-tight text-stone-950 dark:text-white sm:text-6xl">A quieter place to learn useful things.</h1>
          <p className="mt-6 text-lg leading-9 text-stone-600 dark:text-stone-300">Hamza&apos;s Journal is a personal publication about artificial intelligence, web development, technology and the ideas that shape how we build and live. It is written for developers, founders, students and curious readers who want substance without noise.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/blog" className="inline-flex h-12 items-center gap-2 rounded-full bg-teal-800 px-6 font-bold text-white">Read the articles <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/author" className="inline-flex h-12 items-center rounded-full border border-stone-300 bg-white px-6 font-bold text-stone-800 dark:border-stone-700 dark:bg-stone-950 dark:text-white">Meet Hamza</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-stone-900/15">
          <Image src="/hero.png" alt="Hamza's Journal editorial illustration" fill priority sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="border-y border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">How this publication works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {principles.map(({ Icon, title, text }) => (
              <article key={title} className="rounded-3xl border border-stone-200 bg-[#fbfaf7] p-6 dark:border-stone-800 dark:bg-stone-900/50">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-800 text-white"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-5 font-serif text-2xl font-bold text-stone-950 dark:text-white">{title}</h3>
                <p className="mt-2 leading-7 text-stone-600 dark:text-stone-300">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="font-serif text-3xl font-black text-stone-950 dark:text-white">Explore {posts.length} stories across {categories.length} topics</h2>
              <p className="mt-3 leading-7 text-stone-600 dark:text-stone-300">Start with the subject closest to your work, then follow the tags wherever they lead.</p>
            </div>
            <div className="flex flex-wrap content-start gap-2.5">
              {categories.map((category) => <Link key={category} href={`/topics/${slugifyTopic(category)}`} className="rounded-full border border-stone-300 bg-white px-4 py-2.5 font-semibold text-stone-700 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200">{category}</Link>)}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
        <h2 className="font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">Never miss a useful story.</h2>
        <p className="mx-auto mb-7 mt-3 max-w-xl leading-7 text-stone-600 dark:text-stone-300">Join the newsletter or follow by RSS. Occasional updates only.</p>
        <NewsletterForm />
      </section>
    </>
  );
}
