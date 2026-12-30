import type { Metadata } from "next";
import { SavedArticles } from "@/components/saved-articles";

export const metadata: Metadata = { title: "Reading List", description: "Articles you saved to read later.", robots: { index: false, follow: true } };

export default function SavedPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">Saved for later</p>
      <h1 className="mt-3 font-serif text-5xl font-black tracking-tight text-stone-950 dark:text-white sm:text-6xl">Reading list</h1>
      <p className="mb-10 mt-5 max-w-2xl text-lg leading-8 text-stone-600 dark:text-stone-300">Your personal queue of stories to finish, revisit or share.</p>
      <SavedArticles />
    </section>
  );
}
