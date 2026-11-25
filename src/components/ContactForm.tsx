"use client";

import { useState, type FormEvent } from "react";
import { contact, site } from "@/content/site";
import { formEndpoint } from "@/lib";

type Status = { kind: "idle" | "sending" | "done" | "error" | "fallback"; message: string };

const field =
  "w-full rounded-lg border border-ink/15 bg-paper px-3 py-2.5 text-[16px] text-ink transition-colors duration-150 focus:border-accent focus:bg-white focus:outline-none aria-[invalid=true]:border-red-700";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle", message: "" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const emailInput = form.elements.namedItem("email") as HTMLInputElement;
    if (!name || !/.+@.+\..+/.test(email) || !message) {
      emailInput.setAttribute("aria-invalid", /.+@.+\..+/.test(email) ? "false" : "true");
      setStatus({ kind: "error", message: "Please add your name, a valid email and a short message" });
      return;
    }
    emailInput.setAttribute("aria-invalid", "false");

    if (!formEndpoint) {
      const lines = [...data.entries()].map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(data.get("topic")))}&body=${encodeURIComponent(lines)}`;
      setStatus({
        kind: "fallback",
        message: "Online sending isn't set up yet, so your email app should open with your message filled in.",
      });
      return;
    }

    setStatus({ kind: "sending", message: "Sending" });
    try {
      const res = await fetch(formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus({ kind: "done", message: "Thanks, we've got it. Expect a reply within two working days." });
    } catch {
      setStatus({ kind: "error", message: `That didn't go through. Please email ${site.email} instead.` });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-2xl border border-line bg-card p-6 sm:grid-cols-2 sm:p-8">
      <label className="grid gap-2 text-[15px] font-medium">
        Name
        <input name="name" autoComplete="name" required className={field} />
      </label>
      <label className="grid gap-2 text-[15px] font-medium">
        Work email
        <input name="email" type="email" autoComplete="email" required className={field} />
      </label>
      <label className="grid gap-2 text-[15px] font-medium">
        Company <span className="sr-only">(optional)</span>
        <input name="company" autoComplete="organization" className={field} />
      </label>
      <label className="grid gap-2 text-[15px] font-medium">
        Topic
        <select name="topic" className={field}>
          {contact.topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 text-[15px] font-medium sm:col-span-2">
        Message
        <textarea name="message" rows={5} required placeholder="What you pack, roughly how much, and when" className={`${field} resize-y`} />
      </label>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button
          type="submit"
          disabled={status.kind === "sending"}
          className="inline-flex h-12 items-center rounded-lg bg-accent px-5 text-[15px] font-medium text-white transition-[background-color,transform] duration-150 hover:bg-accent-hover active:scale-[0.98] disabled:opacity-60"
        >
          Send message
        </button>
        <p role="status" aria-live="polite" className={`text-[15px] ${status.kind === "error" ? "text-red-800" : "text-ink-2"}`}>
          {status.message}
        </p>
      </div>
    </form>
  );
}
