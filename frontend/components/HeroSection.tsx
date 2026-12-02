"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, Mail, MapPin, MessageCircle } from "lucide-react";

const easeOutExpo = [0.22, 1, 0.36, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOutExpo },
  },
};

const chipVariants = {
  hidden: { opacity: 0, y: 10, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: 0.28 + i * 0.07,
      ease: easeOutExpo,
    },
  }),
};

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
      <div className="relative flex min-h-[500px] items-center overflow-hidden sm:min-h-[580px] lg:min-h-[660px]">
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
              className="w-full object-cover object-center"
            />
          </motion.div>
          {/* Directional Readability Scrim (left-only on sm+, clean right side) */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/55 to-transparent sm:bg-gradient-to-r sm:from-white/85 sm:via-white/25 sm:via-45% sm:to-transparent" />
          {/* Top Fade Blend */}
          <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/50 to-transparent" />
          {/* Bottom Fade Blend */}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/55 to-transparent" />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-14 sm:py-16 lg:px-20">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-2xl"
          >
            {/* Eyebrow Badge with subtle live pulse */}
            <motion.div
              variants={itemVariants}
              className="mb-4 inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white/95 px-3 py-1.5 shadow-[0_2px_10px_rgb(0,0,0,0.03)] backdrop-blur-md sm:mb-5 sm:px-3.5"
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
              variants={itemVariants}
              className="text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#3F3F46] sm:text-5xl lg:text-[56px] lg:leading-[1.08]"
            >
              Find Affordable{" "}
              <span className="relative inline-block rounded-lg bg-[#DBEAFE] px-2 py-0.5 text-[#1E3A8A] sm:px-2.5">
                Hostels &amp; PGs
              </span>{" "}
              <span className="block sm:inline">
                in{" "}
                <span className="relative inline-block rounded-lg bg-[#FEF3C7] px-2 py-0.5 text-[#92400E] sm:px-2.5">
                  Indore.
                </span>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-lg text-[15px] font-medium leading-relaxed text-zinc-700 sm:mt-5 sm:text-lg"
            >
              <span className="rounded-md bg-white/90 px-1.5 py-0.5 text-[#3F3F46] shadow-[0_1px_4px_rgb(0,0,0,0.04)] box-decoration-clone">
                Compare rent, check room availability, and read genuine student
                reviews—
              </span>{" "}
              <span className="rounded-md bg-[#DCFCE7] px-1.5 py-0.5 font-semibold text-[#166534]">
                without paying brokerage.
              </span>
            </motion.p>

            {/* Compact Highlights */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5"
            >
              {["Zero Brokerage", "Transparent Rent", "Genuine Reviews"].map(
                (item, i) => (
                  <motion.span
                    key={item}
                    custom={i}
                    variants={chipVariants}
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex cursor-default items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-zinc-600 shadow-[0_2px_8px_rgb(0,0,0,0.03)] backdrop-blur-sm sm:px-3"
                  >
                    <Check className="h-3.5 w-3.5 text-[#52525B]" strokeWidth={2.5} />
                    {item}
                  </motion.span>
                )
              )}
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5"
            >
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/hostels-in-indore"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#52525B] px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgb(39,39,42,0.28)] transition-colors duration-200 hover:bg-[#3F3F46] hover:shadow-[0_6px_20px_rgb(39,39,42,0.34)] sm:w-auto"
                >
                  Explore Hostels &amp; PGs
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
              </motion.div>
              <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link
                  href="/features"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#BFDBFE] bg-[#EFF6FF]/95 px-5 py-3 text-sm font-semibold text-[#1E3A8A] shadow-[0_2px_10px_rgb(30,58,138,0.08)] backdrop-blur-md transition-colors duration-200 hover:border-[#93C5FD] hover:bg-[#DBEAFE] sm:w-auto"
                >
                  How It Works
                </Link>
              </motion.div>
            </motion.div>

            {/* Mobile Social Row */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex items-center gap-5 sm:hidden"
              aria-label="Social links"
            >
              <a
                href="https://www.instagram.com/askease.in?knvt=djdtOW1wdGNzYjM1"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-zinc-600 transition-colors hover:text-[#52525B]"
              >
                <svg
                  className="h-5 w-5"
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
                  className="h-5 w-5"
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
                className="text-zinc-600 transition-colors hover:text-[#52525B]"
              >
                <Mail className="h-5 w-5" strokeWidth={1.75} />
              </Link>
              <Link
                href="/contact-us"
                aria-label="WhatsApp"
                className="text-zinc-600 transition-colors hover:text-[#52525B]"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.75} />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Far-Left Vertical Social Column (touching left edge) */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: easeOutExpo }}
          aria-label="Social links"
          className="absolute top-1/2 left-0 z-20 hidden -translate-y-1/2 flex-col items-center gap-7 rounded-r-xl border border-l-0 border-slate-200/80 bg-white/95 px-4 py-7 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-md sm:flex"
        >
          <a
            href="https://www.instagram.com/askease.in?knvt=djdtOW1wdGNzYjM1"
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
        </motion.aside>
      </div>

      {/* Bottom Tagline Strip */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45, ease: easeOutExpo }}
        className="border-t border-slate-200/80 bg-white py-3.5 sm:py-4"
      >
        <div className="mx-auto flex max-w-[1280px] items-center justify-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <span className="h-px w-6 bg-slate-200 sm:w-20" />
          <p className="text-center text-[10px] font-semibold tracking-[0.14em] text-slate-500 uppercase sm:text-[11px] sm:tracking-[0.2em]">
            Designed for Better Accommodation Management
          </p>
          <span className="h-px w-6 bg-slate-200 sm:w-20" />
        </div>
      </motion.div>
    </section>
  );
}
