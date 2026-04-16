"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!phone) {
      setStatus("Phone number is required.");
      return;
    }

    if (!message || message.length < 5) {
      setStatus("Please provide a short message about your trip (at least 5 characters).");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus(data.error || "Could not submit your inquiry. Please try again.");
        return;
      }
      setStatus("Thanks — your inquiry was submitted. We will be in touch soon.");
      (event.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setStatus("Network error while submitting inquiry.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#2a2c31] p-6 shadow-lg shadow-black/60"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="text-xs font-medium uppercase tracking-wide text-slate-300"
          >
            Name (optional)
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#1f2126] px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label
            htmlFor="phone"
            className="text-xs font-medium uppercase tracking-wide text-slate-300"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="mt-1 w-full rounded-lg border border-white/10 bg-[#1f2126] px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
            placeholder="+91-XXXXXXXXXX"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="email"
          className="text-xs font-medium uppercase tracking-wide text-slate-300"
        >
          Email (optional)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="mt-1 w-full rounded-lg border border-white/10 bg-[#1f2126] px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label
          htmlFor="message"
          className="text-xs font-medium uppercase tracking-wide text-slate-300"
        >
          Trip idea / message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="mt-1 w-full rounded-lg border border-white/10 bg-[#1f2126] px-3 py-2 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          placeholder="Tell us where you’d like to go, dates, or any special occasions..."
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-full bg-[#3b82f6] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white shadow-lg shadow-sky-500/40 transition hover:-translate-y-0.5 hover:bg-[#2563eb] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Sending…" : "Send Message"}
      </button>
      {status && <p className="text-xs text-sky-300">{status}</p>}
    </form>
  );
}


