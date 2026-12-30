"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useBookmarks } from "@/lib/reader-store";

export function BookmarkButton({ slug, title, compact = false }: { slug: string; title: string; compact?: boolean }) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked(slug);
  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleBookmark(slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${title} from reading list` : `Save ${title} to reading list`}
      title={saved ? "Saved to reading list" : "Save for later"}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
        compact ? "h-9 w-9" : "px-4 py-2 text-sm font-semibold"
      } ${saved ? "border-teal-700 bg-teal-700 text-white" : "border-stone-300 bg-white/90 text-stone-700 hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"}`}
    >
      {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
      {!compact && (saved ? "Saved" : "Save")}
    </button>
  );
}
