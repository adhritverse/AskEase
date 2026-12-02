"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, MessageCircle } from "lucide-react";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.14]);

  return (
    <section ref={sectionRef} className="relative border-b border-slate-200/80 bg-white">
      <div className="relative flex min-h-[580px] items-center overflow-hidden lg:min-h-[660px]">
        {/* Hero Background Image with Parallax */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="absolute -inset-y-10 inset-x-0 will-change-transform"
          >
            <Image
              src="/images/hero-hostel-room.jpg"
              alt="AskEase Stay Discovery"
              fill
              priority
              className="w-full object-cover object-center opacity-90"
            />
          </motion.div>
          {/* Directional Readability Scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/45 to-transparent" />
          {/* Top Fade Blend */}
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/50 to-transparent" />
          {/* Bottom Fade Blend */}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/55 to-transparent" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 py-16 sm:px-14 lg:px-20">
          <div className="max-w-2xl">
            {/* Eyebrow Badge with subtle live pulse */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="mb-5 inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/95 px-3.5 py-1.5 shadow-[0_2px_10px_rgb(0,0,0,0.03)] backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#52525B] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#52525B]" />
              </span>
              <MapPin className="h-3.5 w-3.5 text-[#52525B]" strokeWidth={2} />
              <span className="text-xs font-semibold tracking-wide text-[#52525B]">
                Indore &middot; Zero Brokerage
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
              className="text-4xl font-bold tracking-[-0.025em] text-[#3F3F46] sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
            >
              Find Affordable{" "}
              <span className="relative inline-block rounded-lg bg-[#DBEAFE] px-2.5 py-0.5 text-[#1E3A8A]">
                Hostels &amp; PGs
              </span>{" "}
              <span className="block sm:inline">in Indore.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
              className="mt-5 max-w-lg text-base font-medium leading-relaxed text-zinc-500 sm:text-lg"
            >
              Compare rent, check room availability, and read genuine student
              reviews—without paying brokerage.
            </motion.p>

            {/* Compact Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              {["Zero Brokerage", "Transparent Rent", "Genuine Reviews"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/95 px-3 py-1.5 text-xs font-semibold text-zinc-600 shadow-[0_2px_8px_rgb(0,0,0,0.03)] backdrop-blur-sm"
                  >
                    <Check className="h-3.5 w-3.5 text-[#52525B]" strokeWidth={2.5} />
                    {item}
                  </span>
                )
              )}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/hostels-in-indore"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#52525B] px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgb(39,39,42,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3F3F46] hover:shadow-[0_6px_20px_rgb(39,39,42,0.34)] active:translate-y-0"
              >
                Explore Hostels &amp; PGs
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white/95 px-5 py-3 text-sm font-semibold text-zinc-700 shadow-[0_2px_10px_rgb(0,0,0,0.03)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white active:translate-y-0"
              >
                How It Works
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Far-Left Vertical Social Column (touching left edge) */}
        <aside
          aria-label="Social links"
          className="absolute top-1/2 left-0 z-20 hidden -translate-y-1/2 flex-col items-center gap-7 rounded-r-xl border border-l-0 border-slate-200/80 bg-white/95 px-4 py-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md sm:flex"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-zinc-600 transition-colors hover:text-[#52525B]"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-600 transition-colors hover:text-[#52525B]"
          >
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <Link
            href="/contact-us"
            aria-label="Email AskEase"
            title="Email AskEase"
            className="text-zinc-600 transition-colors hover:text-[#52525B]"
          >
            <Mail className="h-6 w-6" strokeWidth={1.75} />
          </Link>
          <Link
            href="/contact-us"
            aria-label="WhatsApp"
            title="Contact on WhatsApp"
            className="text-zinc-600 transition-colors hover:text-[#52525B]"
          >
            <MessageCircle className="h-6 w-6" strokeWidth={1.75} />
          </Link>
        </aside>
      </div>

      {/* Bottom Tagline Strip */}
      <div className="border-t border-slate-200/80 bg-white py-4">
        <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-4 px-4 sm:px-6 lg:px-8">
          <span className="h-px w-12 bg-slate-200 sm:w-20" />
          <p className="text-center text-[11px] font-semibold tracking-[0.2em] text-slate-500 uppercase">
            Designed for Better Accommodation Management
          </p>
          <span className="h-px w-12 bg-slate-200 sm:w-20" />
        </div>
      </div>
    </section>
  );
}
