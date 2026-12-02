"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

const TARGET_DATE = new Date("2026-12-15T00:00:00+05:30").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function ComingSoonCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const init = setTimeout(() => setTimeLeft(getTimeLeft()), 0);
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => {
      clearTimeout(init);
      clearInterval(timer);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <main className="flex min-h-[calc(100vh-140px)] items-center justify-center bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl rounded-2xl border border-stone-200/80 bg-[#FAF8F5] p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-12">
        <div className="mx-auto inline-flex items-center gap-2 rounded-lg border border-stone-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#27272A]">
          <Calendar className="h-3.5 w-3.5" strokeWidth={2} />
          <span>Launching 15 December 2026</span>
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#18181B] sm:text-5xl">
          Hostels &amp; PGs in Indore
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
          We are onboarding verified hostels and PGs across Indore with zero
          brokerage and transparent rent. Listings go live on{" "}
          <span className="font-semibold text-[#18181B]">15 December</span>.
        </p>

        {/* Live Countdown Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="flex flex-col items-center justify-center rounded-2xl border border-stone-200/80 bg-[#F4F3F0] px-4 py-6"
            >
              <span className="font-mono text-3xl font-bold tracking-tight text-[#18181B] tabular-nums sm:text-4xl">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {unit.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-slate-500">
          <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>15 December 2026 &middot; 12:00 AM IST</span>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#27272A] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#18181B]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Back to Home
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex items-center rounded-lg border border-stone-200/90 bg-white px-5 py-3 text-sm font-semibold text-[#18181B] transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-300"
          >
            Get Notified
          </Link>
        </div>
      </div>
    </main>
  );
}
