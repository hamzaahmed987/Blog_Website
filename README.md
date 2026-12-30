# Hamza's Journal

A professional personal publication by **Hamza Ahmed**, rebuilt with Next.js, TypeScript and Tailwind CSS.

Live site: https://blog-website-eta-khaki.vercel.app/

## What is included

- Editorial homepage with a featured story, topics, editor's picks and latest articles
- Instant article search with a `Ctrl/Cmd + K` command palette and keyboard navigation
- Archive filters for category and tag, saved-only view, sorting, grid/list layouts and load-more pagination
- Reading list/bookmarks, claps, reading progress and continue-reading history stored privately in the browser
- Article table of contents with active-section highlighting, adjustable text size, share links, copy-link and print support
- Topic and tag pages, author profile, about page and a validated contact form with draft saving
- Newsletter form with an optional provider endpoint, plus a live RSS feed
- SEO metadata, canonical URLs, Open Graph/Twitter cards, BlogPosting JSON-LD, sitemap, robots and web manifest
- Light/dark/system themes, responsive layouts, keyboard focus states and reduced-motion support
- Redirects for the three legacy mixed-case article URLs

## Content model

Article metadata lives in `src/lib/posts-meta.ts`; article bodies live in `src/lib/posts-content.ts`. Keeping them separate means search and cards stay light while full article HTML is only loaded on article pages.

To publish a story:

1. Add its metadata (slug, title, excerpt, category, tags, image, dates, reading time, featured/editor's-pick flags) to `posts` in `src/lib/posts-meta.ts`.
2. Add the matching HTML body to `postContent` in `src/lib/posts-content.ts`. Use semantic `h2`, `h3`, `p`, `ul`, `ol`, `blockquote`, `strong` and `a` elements; heading IDs and the table of contents are generated automatically.
3. Put the cover image in `public/` and reference it from the metadata.

## Environment variables

Copy `.env.example` to `.env.local` and adjust as needed:

- `NEXT_PUBLIC_SITE_URL` — canonical public URL for SEO/RSS/social cards.
- `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` — optional endpoint accepting `POST { email, source }` JSON. Without it, signups are stored only in the reader's browser; RSS works immediately.
- `NEXT_PUBLIC_CONTACT_EMAIL` — optional public inbox. Without it, the contact form copies a composed message for LinkedIn instead of pretending to send email.

## Development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

The project is deployed on Vercel from the `main` branch. Set the environment variables above in the Vercel project when connecting a custom domain, newsletter provider or public contact inbox.
