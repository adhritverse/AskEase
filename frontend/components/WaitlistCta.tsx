"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

export function WaitlistCta() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    trackEvent("waitlist_registration", { source: "home_cta" });
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section
      aria-label="AskEase Launch and Call to Action"
      className="border-t border-slate-200 bg-slate-900 py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        {!SITE_CONFIG.isLaunched && (
          <div className="inline-flex items-center gap-2 rounded-lg border border-neutral-600/30 bg-neutral-600/10 px-3.5 py-1.5 text-xs font-medium text-stone-200">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Consumer Launch: {SITE_CONFIG.launchDate}
          </div>
        )}

        <h2 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
          Finding your next home in Indore just got easier.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {SITE_CONFIG.isLaunched
            ? "Browse hostels and PG accommodations across Vijay Nagar, Bhawarkuan, Palasia, Geeta Bhawan, and more."
            : "Join the waitlist to get notified as verified Indore hostel and PG listings go live on 12 December 2026."}
        </p>

        {SITE_CONFIG.isLaunched ? (
          <div className="mt-8">
            <Link
              href="/hostels-in-indore"
              onClick={() =>
                trackEvent("explore_hostels_cta_clicked", { source: "launch_cta" })
              }
              className="inline-flex items-center gap-2 rounded-lg bg-[#18181B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Explore Hostels
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : submitted ? (
          <div className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              You are on the waitlist. We will notify you when AskEase launches in Indore.
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            noValidate
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for launch waitlist"
              className="w-full flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white placeholder-slate-400 focus:border-[#18181B] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-[#18181B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
            >
              Get Notified
            </button>
          </form>
        )}
        {error && <p className="mt-2 text-xs text-rose-300">{error}</p>}
      </div>
    </section>
  );
}
