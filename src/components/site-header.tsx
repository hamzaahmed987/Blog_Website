"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Menu, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useBookmarks } from "@/lib/reader-store";
import { SearchDialog } from "./search-dialog";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/author", label: "Author" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { bookmarks } = useBookmarks();

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fbfaf7]/90 backdrop-blur-xl dark:border-stone-800 dark:bg-stone-950/90 print:hidden">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Hamza's Journal home">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-teal-800 font-serif text-xl font-black text-white shadow-sm">H</span>
            <span className="leading-tight">
              <span className="block font-serif text-lg font-black tracking-tight text-stone-950 dark:text-white">Hamza&apos;s Journal</span>
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 sm:block">AI · Web · Ideas</span>
            </span>
          </Link>

          <nav className="ml-8 hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? "page" : undefined} className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${isActive(link.href) ? "bg-teal-800 text-white" : "text-stone-600 hover:bg-stone-100 hover:text-stone-950 dark:text-stone-300 dark:hover:bg-stone-900 dark:hover:text-white"}`}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
            <button type="button" onClick={() => setSearchOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-full border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-600 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300" aria-label="Search articles">
              <Search className="h-4 w-4" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-bold text-stone-500 dark:bg-stone-800 lg:inline">Ctrl K</kbd>
            </button>
            <Link href="/saved" className="relative grid h-10 w-10 place-items-center rounded-full border border-stone-300 bg-white text-stone-600 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300" aria-label={`Reading list, ${bookmarks.length} saved ${bookmarks.length === 1 ? "article" : "articles"}`}>
              <Bookmark className="h-4 w-4" />
              {bookmarks.length > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-400 px-1 text-[10px] font-black text-stone-950">{bookmarks.length}</span>}
            </Link>
            <button type="button" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 bg-white text-stone-600 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-300" aria-label="Toggle colour theme">
              {mounted && resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button type="button" onClick={() => setMenuOpen((value) => !value)} className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 bg-white text-stone-700 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 lg:hidden" aria-expanded={menuOpen} aria-label="Toggle navigation menu">
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="border-t border-stone-200 px-4 py-3 dark:border-stone-800 lg:hidden" aria-label="Mobile navigation">
            <div className="mx-auto grid max-w-7xl gap-1">
              {[...links, { href: "/saved", label: "Reading List" }].map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)} className={`rounded-xl px-4 py-3 font-semibold ${isActive(link.href) ? "bg-teal-800 text-white" : "text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-900"}`}>{link.label}</Link>
              ))}
            </div>
          </nav>
        )}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
