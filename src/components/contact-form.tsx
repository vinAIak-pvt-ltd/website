"use client";

import { ChevronDown, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { SALES_EMAIL } from "@/lib/config";
import { buttonClass } from "./ui";

const TOPICS = [
  "An AI assistant for our organisation",
  "AI mentoring for students",
  "Custom AI software",
  "Becoming a premium partner",
  "Something else",
];

const inputClass =
  "w-full rounded-xl bg-black/30 px-3.5 text-sm text-zinc-100 ring-1 ring-inset ring-white/10 transition placeholder:text-zinc-500 outline-none focus:bg-black/40 focus:ring-2 focus:ring-violet-400/60";

/** Writes the message into the visitor's own email app, addressed to sales. */
export function ContactForm() {
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [opened, setOpened] = useState(false);

  function send(event: FormEvent) {
    event.preventDefault();
    const from = organisation.trim() ? `${name.trim()}, ${organisation.trim()}` : name.trim();
    const subject = `${topic} · ${from}`;
    const body = `${message.trim()}\n\n${name.trim()}${organisation.trim() ? `\n${organisation.trim()}` : ""}`;
    window.location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={send} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className={`${inputClass} h-11`}
          />
        </Field>
        <Field label="Organisation" hint="Optional">
          <input
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            autoComplete="organization"
            className={`${inputClass} h-11`}
          />
        </Field>
      </div>
      <Field label="What are you looking for?">
        <div className="relative">
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={`${inputClass} h-11 appearance-none pr-10`}
          >
            {TOPICS.map((t) => (
              <option key={t} value={t} className="bg-zinc-900">
                {t}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-zinc-500"
          />
        </div>
      </Field>
      <Field label="Message">
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your organisation and what you'd like the assistant to do."
          className={`${inputClass} resize-y py-3 leading-6`}
        />
      </Field>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="submit" className={buttonClass({ variant: "primary", size: "lg" })}>
          <Send className="size-4" />
          Write the email
        </button>
        <p className="text-[13px] text-zinc-500">
          {opened ? (
            <>
              Your email app should have opened with it. If not, write to{" "}
              <a href={`mailto:${SALES_EMAIL}`} className="text-violet-300 hover:text-violet-200">
                {SALES_EMAIL}
              </a>
              .
            </>
          ) : (
            <>Opens your email app, addressed to {SALES_EMAIL}.</>
          )}
        </p>
      </div>
    </form>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="flex items-baseline justify-between text-[13px] font-medium text-zinc-300">
        {label}
        {hint && <span className="font-normal text-zinc-600">{hint}</span>}
      </span>
      {children}
    </label>
  );
}
