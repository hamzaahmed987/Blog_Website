import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3, RefreshCw } from "lucide-react";
import { ArticleTools, type Heading } from "@/components/article-tools";
import { NewsletterForm } from "@/components/newsletter-form";
import { PostCard } from "@/components/post-card";
import { author, formatDate, getPost, getRelatedPosts, posts, slugifyTopic } from "@/lib/posts-meta";
import { getReadingStats, postContent } from "@/lib/posts-content";
import { site } from "@/lib/site";

function prepareContent(html: string) {
  const headings: Heading[] = [];
  const used = new Map<string, number>();
  const content = html.replace(/<h([23])>(.*?)<\/h\1>/g, (_match, level: string, inner: string) => {
    const text = inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();
    const base = slugifyTopic(text) || "section";
    const count = used.get(base) || 0;
    used.set(base, count + 1);
    const id = count ? `${base}-${count + 1}` : base;
    headings.push({ id, text, level: Number(level) });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { content, headings };
}

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    keywords: [post.category, ...post.tags],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${site.url}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [author.name],
      section: post.category,
      tags: post.tags,
      images: [{ url: post.image, alt: post.imageAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.image] },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug) || getPost(params.slug.toLowerCase());
  if (!post) notFound();
  if (params.slug !== post.slug) redirect(`/blog/${post.slug}`);
  const { content, headings } = prepareContent(postContent[post.slug] || "");
  const stats = getReadingStats(post.slug);
  const related = getRelatedPosts(post);
  const index = posts.findIndex((item) => item.slug === post.slug);
  const newer = index > 0 ? posts[index - 1] : null;
  const older = index < posts.length - 1 ? posts[index + 1] : null;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${site.url}${post.image}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    wordCount: stats.words,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: author.name, url: site.portfolio },
    publisher: { "@type": "Person", name: author.name },
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm font-semibold text-stone-500 print:hidden">
            <Link href="/" className="hover:text-teal-800">Home</Link><span aria-hidden="true">/</span>
            <Link href="/blog" className="hover:text-teal-800">Articles</Link><span aria-hidden="true">/</span>
            <Link href={`/topics/${slugifyTopic(post.category)}`} className="text-teal-800 dark:text-teal-300">{post.category}</Link>
          </nav>
          <h1 className="mt-7 font-serif text-4xl font-black leading-[1.08] tracking-[-0.03em] text-stone-950 dark:text-white sm:text-5xl lg:text-6xl">{post.title}</h1>
          <p className="mt-6 max-w-3xl text-xl leading-9 text-stone-600 dark:text-stone-300">{post.excerpt}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4 border-y border-stone-200 py-5 dark:border-stone-800">
            <Link href="/author" className="flex items-center gap-3">
              <Image src={author.avatar} alt={author.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              <span><span className="block font-bold text-stone-950 dark:text-white">{author.name}</span><span className="block text-sm text-stone-500">{author.role}</span></span>
            </Link>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-stone-500"><CalendarDays className="h-4 w-4" /><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></span>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-stone-500"><Clock3 className="h-4 w-4" />{stats.minutes} min read · {stats.words.toLocaleString()} words</span>
            <span className="flex items-center gap-1.5 text-sm font-semibold text-stone-500"><RefreshCw className="h-4 w-4" />Updated {formatDate(post.updatedAt)}</span>
          </div>

          <figure className="mt-9">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] bg-stone-200 shadow-xl shadow-stone-900/10 dark:bg-stone-800">
              <Image src={post.image} alt={post.imageAlt} fill priority sizes="(min-width: 1024px) 960px, 100vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-stone-400">{post.imageAlt}</figcaption>
          </figure>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,760px)_300px] lg:justify-center lg:px-8">
        <div className="min-w-0">
          <div className="lg:hidden"><ArticleTools slug={post.slug} title={post.title} headings={[]} /></div>
          <div id="article-content" className="article-body mt-8 lg:mt-0" dangerouslySetInnerHTML={{ __html: content }} />

          <div className="mt-12 flex flex-wrap gap-2 print:hidden" aria-label="Article tags">
            {post.tags.map((tag) => (
              <Link key={tag} href={`/topics/${slugifyTopic(tag)}`} className="rounded-full bg-stone-100 px-3.5 py-2 text-sm font-bold text-stone-600 transition hover:bg-teal-50 hover:text-teal-800 dark:bg-stone-900 dark:text-stone-300">#{tag}</Link>
            ))}
          </div>

          <section className="mt-10 rounded-3xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-950 sm:p-8 print:hidden" aria-labelledby="author-card">
            <div className="flex flex-col gap-5 sm:flex-row">
              <Image src={author.avatar} alt={author.name} width={84} height={84} className="h-[84px] w-[84px] rounded-3xl object-cover" />
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Written by</p>
                <h2 id="author-card" className="mt-1 font-serif text-3xl font-black text-stone-950 dark:text-white">{author.name}</h2>
                <p className="mt-2 leading-7 text-stone-600 dark:text-stone-300">{author.bio}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href="/author" className="font-bold text-teal-800 hover:underline dark:text-teal-300">Author profile</Link>
                  <a href={site.portfolio} target="_blank" rel="noreferrer" className="font-bold text-teal-800 hover:underline dark:text-teal-300">Portfolio</a>
                  <Link href="/contact" className="font-bold text-teal-800 hover:underline dark:text-teal-300">Work with Hamza</Link>
                </div>
              </div>
            </div>
          </section>

          <nav className="mt-8 grid gap-4 sm:grid-cols-2 print:hidden" aria-label="More articles">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="rounded-3xl border border-stone-200 bg-white p-5 transition hover:border-teal-700 dark:border-stone-800 dark:bg-stone-950">
                <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-stone-400"><ArrowLeft className="h-3.5 w-3.5" /> Older story</span>
                <span className="mt-2 block font-serif text-xl font-bold leading-snug text-stone-950 dark:text-white">{older.title}</span>
              </Link>
            ) : <span />}
            {newer && (
              <Link href={`/blog/${newer.slug}`} className="rounded-3xl border border-stone-200 bg-white p-5 text-right transition hover:border-teal-700 dark:border-stone-800 dark:bg-stone-950">
                <span className="flex items-center justify-end gap-1.5 text-xs font-black uppercase tracking-wide text-stone-400">Newer story <ArrowRight className="h-3.5 w-3.5" /></span>
                <span className="mt-2 block font-serif text-xl font-bold leading-snug text-stone-950 dark:text-white">{newer.title}</span>
              </Link>
            )}
          </nav>
        </div>

        <aside className="hidden lg:block print:hidden">
          <div className="sticky top-24 space-y-5">
            <ArticleTools slug={post.slug} title={post.title} headings={headings} />
            <section className="rounded-3xl bg-teal-900 p-6 text-white">
              <h2 className="font-serif text-2xl font-bold">Enjoying the journal?</h2>
              <p className="mb-5 mt-2 leading-7 text-teal-50/85">Get new stories by email or follow along with RSS.</p>
              <div className="[&_input]:border-white/20 [&_button]:bg-amber-300 [&_button]:text-stone-950 [&_a]:text-teal-100">
                <NewsletterForm compact />
              </div>
            </section>
          </div>
        </aside>
      </div>

      <section className="border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950 print:hidden" aria-labelledby="related-heading">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">Keep exploring</p>
          <h2 id="related-heading" className="mt-2 font-serif text-4xl font-black tracking-tight text-stone-950 dark:text-white">Related reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => <PostCard key={item.slug} post={item} />)}
          </div>
        </div>
      </section>
    </article>
  );
}
