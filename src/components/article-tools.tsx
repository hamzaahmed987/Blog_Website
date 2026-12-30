"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Check, Hand, Link2, Minus, Plus, Printer, Share2 } from "lucide-react";
import { saveReadingProgress, useClaps } from "@/lib/reader-store";
import { BookmarkButton } from "./bookmark-button";

export interface Heading { id: string; text: string; level: number }

export function ArticleTools({ slug, title, headings }: { slug: string; title: string; headings: Heading[] }) {
  const [progress, setProgress] = useState(0);
  const [activeHeading, setActiveHeading] = useState(headings[0]?.id || "");
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState(1.125);
  const [pageUrl, setPageUrl] = useState("");
  const { count, clap } = useClaps(slug);

  useEffect(() => { setPageUrl(window.location.href); }, []);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const article = document.getElementById("article-content");
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.offsetHeight - window.innerHeight * 0.65);
      const read = Math.min(total, Math.max(0, -rect.top + window.innerHeight * 0.25));
      const next = Math.round((read / total) * 100);
      setProgress(next);
      saveReadingProgress(slug, next);
      const current = [...headings].reverse().find((heading) => {
        const element = document.getElementById(heading.id);
        return element && element.getBoundingClientRect().top <= 150;
      });
      if (current) setActiveHeading(current.id);
      ticking = false;
    };
    const onScroll = () => { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [headings, slug]);

  useEffect(() => {
    document.getElementById("article-content")?.style.setProperty("--article-font-size", `${fontSize}rem`);
  }, [fontSize]);

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  async function share() {
    if (navigator.share) {
      try { await navigator.share({ title, url: window.location.href }); return; } catch { /* user cancelled */ }
    }
    await copyLink();
  }

  const shareUrl = encodeURIComponent(pageUrl);
  const shareTitle = encodeURIComponent(title);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-transparent print:hidden" aria-hidden="true">
        <div className="h-full bg-gradient-to-r from-teal-700 via-teal-500 to-amber-400 transition-[width] duration-150" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <button type="button" onClick={clap} className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-amber-500 hover:text-amber-700 active:scale-95 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200" aria-label={`Clap for this article. You have clapped ${count} times`}>
          <Hand className="h-4 w-4" /> {count ? `${count} clap${count === 1 ? "" : "s"}` : "Clap"}
        </button>
        <BookmarkButton slug={slug} title={title} />
        <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200"><Share2 className="h-4 w-4" /> Share</button>
        <button type="button" onClick={copyLink} className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-bold text-stone-700 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200">
          {copied ? <Check className="h-4 w-4 text-teal-700" /> : <Link2 className="h-4 w-4" />} {copied ? "Copied" : "Copy link"}
        </button>
        <div className="ml-auto flex items-center rounded-full border border-stone-300 bg-white p-1 dark:border-stone-700 dark:bg-stone-950" aria-label="Article text size">
          <button type="button" onClick={() => setFontSize((value) => Math.max(1, +(value - 0.0625).toFixed(4)))} className="grid h-8 w-8 place-items-center rounded-full text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-900" aria-label="Decrease text size"><Minus className="h-4 w-4" /></button>
          <span className="px-1 text-sm font-black text-stone-700 dark:text-stone-200">A</span>
          <button type="button" onClick={() => setFontSize((value) => Math.min(1.375, +(value + 0.0625).toFixed(4)))} className="grid h-8 w-8 place-items-center rounded-full text-stone-600 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-900" aria-label="Increase text size"><Plus className="h-4 w-4" /></button>
        </div>
        <button type="button" onClick={() => window.print()} className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 bg-white text-stone-600 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-300" aria-label="Print article"><Printer className="h-4 w-4" /></button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm print:hidden">
        <span className="py-1.5 font-semibold text-stone-400">Share on</span>
        {[
          ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`],
          ["X", `https://twitter.com/intent/tweet?text=${shareTitle}&url=${shareUrl}`],
          ["WhatsApp", `https://wa.me/?text=${shareTitle}%20${shareUrl}`],
          ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`],
        ].map(([label, href]) => (
          <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full bg-stone-100 px-3 py-1.5 font-semibold text-stone-600 transition hover:bg-teal-50 hover:text-teal-800 dark:bg-stone-900 dark:text-stone-300">{label}</a>
        ))}
        <span className="ml-auto py-1.5 font-semibold text-stone-400" aria-live="polite">{progress}% read</span>
      </div>

      {headings.length > 1 && (
        <nav className="rounded-3xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-950 print:hidden" aria-label="Table of contents">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-stone-400">On this page</p>
          <ol className="mt-3 space-y-1">
            {headings.map((heading) => (
              <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
                <a href={`#${heading.id}`} aria-current={activeHeading === heading.id ? "location" : undefined} className={`block rounded-xl px-3 py-2 text-sm leading-6 transition ${activeHeading === heading.id ? "bg-teal-50 font-bold text-teal-900 dark:bg-teal-950 dark:text-teal-100" : "text-stone-600 hover:bg-stone-50 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-900"}`}>{heading.text}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full bg-teal-800 text-white shadow-xl transition print:hidden ${progress > 12 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`} aria-label="Back to top"><ArrowUp className="h-5 w-5" /></button>
    </>
  );
}
