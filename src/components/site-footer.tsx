import Link from "next/link";
import { Github, Instagram, Linkedin, Rss } from "lucide-react";
import { categories, slugifyTopic } from "@/lib/posts-meta";
import { site } from "@/lib/site";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950 print:hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.2fr_0.7fr_0.9fr_1.2fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-teal-800 font-serif text-xl font-black text-white">H</span>
            <span className="font-serif text-xl font-black text-stone-950 dark:text-white">Hamza&apos;s Journal</span>
          </Link>
          <p className="mt-4 max-w-sm leading-7 text-stone-600 dark:text-stone-300">Practical writing on AI, web development, technology and ideas worth exploring — by Hamza Ahmed in Karachi.</p>
          <div className="mt-5 flex gap-2">
            {[
              { href: site.github, label: "GitHub", Icon: Github },
              { href: site.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: site.instagram, label: "Instagram", Icon: Instagram },
              { href: "/rss.xml", label: "RSS feed", Icon: Rss },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 text-stone-600 transition hover:border-teal-700 hover:text-teal-800 dark:border-stone-700 dark:text-stone-300">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Explore">
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-stone-950 dark:text-white">Explore</h2>
          <ul className="mt-4 space-y-3 text-stone-600 dark:text-stone-300">
            {[["Articles", "/blog"], ["Reading list", "/saved"], ["About", "/about"], ["Author", "/author"], ["Contact", "/contact"]].map(([label, href]) => (
              <li key={href}><Link href={href} className="hover:text-teal-800 dark:hover:text-teal-200">{label}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Topics">
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-stone-950 dark:text-white">Topics</h2>
          <ul className="mt-4 space-y-3 text-stone-600 dark:text-stone-300">
            {categories.slice(0, 7).map((category) => (
              <li key={category}><Link href={`/topics/${slugifyTopic(category)}`} className="hover:text-teal-800 dark:hover:text-teal-200">{category}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-serif text-2xl font-bold text-stone-950 dark:text-white">One thoughtful email, when there is something worth reading.</h2>
          <p className="mb-5 mt-2 leading-7 text-stone-600 dark:text-stone-300">New articles and useful resources. No spam, no daily noise.</p>
          <NewsletterForm compact />
        </div>
      </div>
      <div className="border-t border-stone-200 dark:border-stone-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Hamza Ahmed. All rights reserved.</p>
          <p>Built with Next.js · <a href={site.portfolio} target="_blank" rel="noreferrer" className="font-semibold hover:text-teal-800">View portfolio</a></p>
        </div>
      </div>
    </footer>
  );
}
