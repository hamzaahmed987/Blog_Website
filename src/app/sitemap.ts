import type { MetadataRoute } from "next";
import { categories, posts, slugifyTopic, tags } from "@/lib/posts-meta";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/blog", "/about", "/author", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: path === "" || path === "/blog" ? "weekly" as const : "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));
  const articles = posts.map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly" as const,
    priority: post.featured ? 0.9 : 0.7,
    images: [`${site.url}${post.image}`],
  }));
  const topics = Array.from(new Set([...categories, ...tags].map(slugifyTopic))).map((topic) => ({
    url: `${site.url}/topics/${topic}`,
    lastModified: new Date("2026-12-31"),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));
  return [...staticPages, ...articles, ...topics];
}
