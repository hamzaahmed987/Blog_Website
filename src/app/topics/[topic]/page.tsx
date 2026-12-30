import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Layers3 } from "lucide-react";
import { PostCard } from "@/components/post-card";
import { categories, posts, slugifyTopic, tags } from "@/lib/posts-meta";

function resolveTopic(slug: string) {
  const category = categories.find((item) => slugifyTopic(item) === slug);
  if (category) return { label: category, kind: "Topic", matches: posts.filter((post) => post.category === category) };
  const tag = tags.find((item) => slugifyTopic(item) === slug);
  if (tag) return { label: tag, kind: "Tag", matches: posts.filter((post) => post.tags.includes(tag)) };
  return null;
}

export function generateStaticParams() {
  return Array.from(new Set([...categories, ...tags].map(slugifyTopic))).map((topic) => ({ topic }));
}

export function generateMetadata({ params }: { params: { topic: string } }): Metadata {
  const topic = resolveTopic(params.topic);
  if (!topic) return { title: "Topic not found" };
  return {
    title: `${topic.label} articles`,
    description: `Read ${topic.matches.length} article${topic.matches.length === 1 ? "" : "s"} about ${topic.label} on Hamza's Journal.`,
    alternates: { canonical: `/topics/${params.topic}` },
  };
}

export default function TopicPage({ params }: { params: { topic: string } }) {
  const topic = resolveTopic(params.topic);
  if (!topic) notFound();
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <Link href="/blog" className="inline-flex items-center gap-2 font-bold text-teal-800 hover:gap-3 dark:text-teal-300"><ArrowLeft className="h-4 w-4" /> All articles</Link>
      <div className="mt-8 flex items-start gap-4">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-teal-800 text-white"><Layers3 className="h-6 w-6" /></span>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">{topic.kind} · {topic.matches.length} {topic.matches.length === 1 ? "story" : "stories"}</p>
          <h1 className="mt-2 font-serif text-5xl font-black tracking-tight text-stone-950 dark:text-white sm:text-6xl">{topic.label}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-600 dark:text-stone-300">Every story filed under {topic.label}, newest first.</p>
        </div>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {topic.matches.map((post, index) => <PostCard key={post.slug} post={post} priority={index < 3} />)}
      </div>
    </section>
  );
}
