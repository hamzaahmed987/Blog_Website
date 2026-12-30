"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, Rss } from "lucide-react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault();
    const cleanEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    setStatus("loading");
    const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;
    try {
      if (endpoint) {
        const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: cleanEmail, source: "hamza-journal" }) });
        if (!response.ok) throw new Error("Subscription failed");
        setMessage("You're subscribed. Welcome to the journal.");
      } else {
        const current = JSON.parse(window.localStorage.getItem("hamza-journal:newsletter") || "[]") as string[];
        window.localStorage.setItem("hamza-journal:newsletter", JSON.stringify(Array.from(new Set([...current, cleanEmail]))));
        setMessage("You're on the list on this device. Email delivery activates when a newsletter provider is connected; RSS works today.");
      }
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Subscription could not be completed. Please try again or use RSS.");
    }
  }

  return (
    <div>
      <form onSubmit={submit} className={`flex flex-col gap-3 ${compact ? "" : "sm:flex-row"}`} noValidate>
        <label className="relative flex-1">
          <span className="sr-only">Email address</span>
          <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" placeholder="you@example.com" className="h-12 w-full rounded-full border border-stone-300 bg-white pl-11 pr-4 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10 dark:border-stone-700 dark:bg-stone-900 dark:text-white" />
        </label>
        <button type="submit" disabled={status === "loading"} className="h-12 rounded-full bg-teal-800 px-6 font-bold text-white transition hover:bg-teal-900 disabled:cursor-wait disabled:opacity-60">
          {status === "loading" ? "Joining…" : "Subscribe"}
        </button>
      </form>
      {message && (
        <p role="status" className={`mt-3 flex items-start gap-2 text-sm leading-6 ${status === "error" ? "text-red-700 dark:text-red-300" : "text-teal-800 dark:text-teal-200"}`}>
          {status === "success" && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}{message}
        </p>
      )}
      <a href="/rss.xml" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 hover:text-teal-800 dark:text-stone-400 dark:hover:text-teal-200"><Rss className="h-4 w-4" /> Prefer RSS? Follow the feed</a>
    </div>
  );
}
