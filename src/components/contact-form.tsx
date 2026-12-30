"use client";

import { FormEvent, useEffect, useState } from "react";
import { CheckCircle2, Copy, Linkedin, Send } from "lucide-react";
import { site } from "@/lib/site";

const topics = ["Article feedback", "Website project", "AI agent / automation", "SEO or DevOps", "Collaboration", "Something else"];

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", topic: topics[0], message: "" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const draft = window.localStorage.getItem("hamza-journal:contact-draft");
      if (draft) setForm((current) => ({ ...current, ...JSON.parse(draft) }));
    } catch { /* ignore invalid draft */ }
  }, []);

  function update(field: keyof typeof form, value: string) {
    const next = { ...form, [field]: value };
    setForm(next);
    window.localStorage.setItem("hamza-journal:contact-draft", JSON.stringify(next));
  }

  function validate() {
    if (form.name.trim().length < 2) return "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) return "Please add a valid email address.";
    if (form.message.trim().length < 20) return "Please write a little more detail (at least 20 characters).";
    return "";
  }

  function composedMessage() {
    return `Hello Hamza,\n\nTopic: ${form.topic}\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const problem = validate();
    setError(problem);
    setStatus("");
    if (problem) return;
    const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
    if (contactEmail) {
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(`[${form.topic}] Message from ${form.name}`)}&body=${encodeURIComponent(composedMessage())}`;
      setStatus("Your email app should open with the message ready to send.");
    } else {
      await navigator.clipboard.writeText(composedMessage());
      setStatus("Message copied. Paste it into LinkedIn using the button below — that is the fastest way to reach Hamza today.");
    }
    window.localStorage.removeItem("hamza-journal:contact-draft");
  }

  const inputClass = "mt-2 h-12 w-full rounded-2xl border border-stone-300 bg-[#fbfaf7] px-4 text-stone-950 outline-none transition placeholder:text-stone-400 focus:border-teal-700 focus:ring-4 focus:ring-teal-700/10 dark:border-stone-700 dark:bg-stone-900 dark:text-white";

  return (
    <form onSubmit={submit} noValidate className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-stone-950 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="font-semibold text-stone-800 dark:text-stone-100">Your name<input value={form.name} onChange={(e) => update("name", e.target.value)} autoComplete="name" placeholder="Full name" className={inputClass} /></label>
        <label className="font-semibold text-stone-800 dark:text-stone-100">Email<input value={form.email} onChange={(e) => update("email", e.target.value)} type="email" autoComplete="email" placeholder="you@example.com" className={inputClass} /></label>
      </div>
      <label className="mt-5 block font-semibold text-stone-800 dark:text-stone-100">What is this about?
        <select value={form.topic} onChange={(e) => update("topic", e.target.value)} className={inputClass}>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label className="mt-5 block font-semibold text-stone-800 dark:text-stone-100">Message
        <textarea value={form.message} onChange={(e) => update("message", e.target.value)} rows={7} placeholder="Tell Hamza what you are building, what problem you are facing, or what you thought of an article…" className={`${inputClass} h-auto py-3 leading-7`} />
      </label>
      <p className="mt-2 text-right text-xs font-semibold text-stone-400">{form.message.trim().length} characters · draft saved automatically</p>
      {error && <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 font-semibold text-red-700 dark:bg-red-950/40 dark:text-red-200">{error}</p>}
      {status && <p role="status" className="mt-4 flex gap-2 rounded-2xl bg-teal-50 px-4 py-3 font-semibold leading-6 text-teal-900 dark:bg-teal-950/50 dark:text-teal-100"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />{status}</p>}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-teal-800 px-6 font-bold text-white transition hover:bg-teal-900"><Send className="h-4 w-4" /> Prepare message</button>
        <button type="button" onClick={async () => { const problem = validate(); setError(problem); if (!problem) { await navigator.clipboard.writeText(composedMessage()); setStatus("Message copied to your clipboard."); } }} className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-stone-300 px-6 font-bold text-stone-700 dark:border-stone-700 dark:text-stone-200"><Copy className="h-4 w-4" /> Copy</button>
        <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-stone-300 px-6 font-bold text-stone-700 dark:border-stone-700 dark:text-stone-200"><Linkedin className="h-4 w-4" /> LinkedIn</a>
      </div>
    </form>
  );
}
