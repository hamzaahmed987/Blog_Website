"use client";

import { useCallback, useEffect, useState } from "react";

export interface ReadingHistoryItem {
  slug: string;
  progress: number;
  updatedAt: number;
}

const BOOKMARKS_KEY = "hamza-journal:bookmarks";
const CLAPS_KEY = "hamza-journal:claps";
const HISTORY_KEY = "hamza-journal:history";
const EVENT = "hamza-journal:reader-store";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(EVENT));
}

function useStoredValue<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    const sync = () => setValue(read(key, fallback));
    sync();
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
    // fallback is a stable literal at each call site for this small store
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return value;
}

export function useBookmarks() {
  const bookmarks = useStoredValue<string[]>(BOOKMARKS_KEY, []);
  const toggleBookmark = useCallback((slug: string) => {
    const current = read<string[]>(BOOKMARKS_KEY, []);
    write(BOOKMARKS_KEY, current.includes(slug) ? current.filter((item) => item !== slug) : [slug, ...current]);
  }, []);
  return { bookmarks, toggleBookmark, isBookmarked: (slug: string) => bookmarks.includes(slug) };
}

export function useClaps(slug: string) {
  const allClaps = useStoredValue<Record<string, number>>(CLAPS_KEY, {});
  const clap = useCallback(() => {
    const current = read<Record<string, number>>(CLAPS_KEY, {});
    write(CLAPS_KEY, { ...current, [slug]: Math.min(50, (current[slug] || 0) + 1) });
  }, [slug]);
  return { count: allClaps[slug] || 0, clap };
}

export function useReadingHistory() {
  return useStoredValue<ReadingHistoryItem[]>(HISTORY_KEY, []);
}

export function saveReadingProgress(slug: string, progress: number) {
  const current = read<ReadingHistoryItem[]>(HISTORY_KEY, []).filter((item) => item.slug !== slug);
  write(HISTORY_KEY, [{ slug, progress: Math.round(progress), updatedAt: Date.now() }, ...current].slice(0, 12));
}

export function clearReadingHistory() {
  write(HISTORY_KEY, []);
}
