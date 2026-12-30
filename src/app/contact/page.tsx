import type { Metadata } from "next";
import { Bot, Globe2, MessageSquareText, SearchCheck } from "lucide-react";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contact", description: "Contact Hamza Ahmed about articles, websites, AI agents, SEO, DevOps or collaboration.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <div>
        <p className="text-xs font-black uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">Contact</p>
        <h1 className="mt-3 font-serif text-5xl font-black leading-[1.05] tracking-tight text-stone-950 dark:text-white sm:text-6xl">Let&apos;s talk about what you&apos;re building.</h1>
        <p className="mt-6 text-lg leading-9 text-stone-600 dark:text-stone-300">Article feedback, a website that needs renewing, manual customer handling that should become an AI agent, or a product idea — send the details and Hamza will reply with a practical next step.</p>
        <div className="mt-9 space-y-4">
          {[
            { Icon: Globe2, title: "Websites", text: "New builds, redesigns, added features and performance improvements." },
            { Icon: Bot, title: "AI agents", text: "Customer handling across Instagram, WhatsApp, Facebook and other channels, with human handoff." },
            { Icon: SearchCheck, title: "SEO & DevOps", text: "Technical SEO, deployment, reliability and the systems behind the site." },
            { Icon: MessageSquareText, title: "Editorial", text: "Corrections, topic suggestions and thoughtful responses to articles." },
          ].map(({ Icon, title, text }) => (
            <article key={title} className="flex gap-4 rounded-3xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-950">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-teal-50 text-teal-800 dark:bg-teal-950 dark:text-teal-200"><Icon className="h-5 w-5" /></span>
              <div><h2 className="font-serif text-xl font-bold text-stone-950 dark:text-white">{title}</h2><p className="mt-1 leading-7 text-stone-600 dark:text-stone-300">{text}</p></div>
            </article>
          ))}
        </div>
      </div>
      <ContactForm />
    </section>
  );
}
