"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { EASE_PREMIUM, riseOut } from "@/lib/motion";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/#platform", sectionId: "platform" },
  { label: "Solutions", href: "/#solutions", sectionId: "solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const sectionIds = ["platform", "solutions"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) {
          setActiveSection(visible.target.id);
        } else if (window.scrollY < 260) {
          setActiveSection(null);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScroll = () => {
      if (window.scrollY < 200) {
        setActiveSection(null);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E7EB] bg-white/95 backdrop-blur-md transition-colors duration-200">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          aria-label="AskEase Home"
        >
          <Image
            src="/askease-logo.png"
            alt="AskEase"
            width={140}
            height={40}
            priority
            className="h-8 w-auto object-contain sm:h-9"
          />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = item.sectionId
              ? pathname === "/" && activeSection === item.sectionId
              : item.href === "/"
                ? pathname === "/" && activeSection === null
                : pathname === item.href;

            return (
              <li key={item.href} className="relative py-1">
                <Link
                  href={item.href}
                  className={`relative text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-[#2563EB]"
                      : "font-medium text-[#64748B] hover:text-[#1E293B]"
                  }`}
                >
                  {item.label}
                </Link>
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#2563EB]"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact?intent=signin"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#1E293B] transition-all duration-200 hover:bg-[#F6FAFD] active:scale-[0.98]"
          >
            Sign In
          </Link>
          <Link
            href="/contact?intent=demo"
            className="rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0A192F] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
          >
            Book a Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#64748B] transition-colors duration-200 hover:bg-[#F6FAFD] hover:text-[#1E293B] lg:hidden"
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
            className="border-t border-[#E5E7EB] bg-white px-4 py-4 shadow-sm lg:hidden"
          >
            <ul className="space-y-1.5">
              {NAV_LINKS.map((item) => {
                const isActive = item.sectionId
                  ? pathname === "/" && activeSection === item.sectionId
                  : item.href === "/"
                    ? pathname === "/" && activeSection === null
                    : pathname === item.href;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-sm transition-colors duration-150 ${
                        isActive
                          ? "bg-[#2563EB]/8 font-semibold text-[#2563EB]"
                          : "font-medium text-[#1E293B] hover:bg-[#F6FAFD]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 flex flex-col gap-2 border-t border-[#E5E7EB] pt-4">
              <Link
                href="/contact?intent=signin"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-center text-sm font-medium text-[#1E293B] transition-colors hover:bg-[#F6FAFD]"
              >
                Sign In
              </Link>
              <Link
                href="/contact?intent=demo"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#0A192F]"
              >
                Book a Demo
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
