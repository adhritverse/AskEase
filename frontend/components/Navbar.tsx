"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EASE_PREMIUM, riseOut } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact & Support", href: "/contact-us" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/70/70 bg-[#FAF8F5]/75 backdrop-blur-xl supports-[backdrop-filter]:bg-[#FAF8F5]/55 transition-colors duration-200">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#27272A]"
          aria-label="AskEase Home"
        >
          <Image
            src="/askease-logo-full.jpg"
            alt="AskEase"
            width={140}
            height={40}
            priority
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <li key={item.href} className="relative py-1">
                <Link
                  href={item.href}
                  className={`relative text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[#1E3A8A]"
                      : "font-medium text-zinc-500 hover:text-[#1E3A8A]"
                  }`}
                >
                  {item.label}
                </Link>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#1E3A8A]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex" />

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#64748B] transition-colors duration-200 hover:bg-[#FAF8F5] hover:text-[#1E293B] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            variants={riseOut}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="border-t border-stone-200/70/70 bg-[#FAF8F5]/90 px-4 py-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                        isActive
                          ? "bg-[#27272A]/8 font-semibold text-[#27272A]"
                          : "font-medium text-[#1E293B] hover:bg-[#FAF8F5]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
