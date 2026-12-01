"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/", active: true },
  { label: "Hostels & PGs", href: "#hostels", active: false },
  { label: "For Owners", href: "#owners", active: false },
  { label: "How It Works", href: "#how-it-works", active: false },
  { label: "About", href: "#about", active: false },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-20 w-full">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-6 sm:px-10 lg:px-16 lg:py-7"
      >
        {/* Left: AskEase Logo */}
        <Link
          href="/"
          className="flex items-center gap-3 text-[#17243A] focus:outline-none"
          aria-label="AskEase Home"
        >
          <svg
            width="30"
            height="30"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <path
              d="M3.5 12.5L14 4L24.5 12.5"
              stroke="#17243A"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 10.5V22.5H21.5V10.5"
              stroke="#17243A"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11 22.5V16C11 14.3431 12.3431 13 14 13C15.6569 13 17 14.3431 17 16V22.5"
              stroke="#17243A"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className="font-serif text-[23px] font-medium tracking-[-0.01em] text-[#17243A]">
            AskEase
          </span>
        </Link>

        {/* Center: Navigation Links (Desktop) */}
        <ul className="hidden items-center gap-8 md:flex lg:gap-11">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`relative pb-1.5 text-[14px] tracking-[0.01em] transition-colors ${
                  item.active
                    ? "font-medium text-[#17243A] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:bg-[#17243A]"
                    : "font-normal text-[#55514D] hover:text-[#17243A]"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right: Monochrome Social Icons (Desktop) */}
        <div className="hidden items-center gap-4 md:flex">
          <span
            className="mr-1 h-4 w-px bg-[#D8D0C5]"
            aria-hidden="true"
          />
          <a
            href="#instagram"
            aria-label="AskEase on Instagram"
            className="text-[#17243A] transition-opacity hover:opacity-70"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a
            href="#whatsapp"
            aria-label="Contact AskEase on WhatsApp"
            className="text-[#17243A] transition-opacity hover:opacity-70"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center p-1.5 text-[#17243A] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="absolute left-0 right-0 top-full border-b border-[#D8D0C5] bg-[#F8F4ED]/95 px-6 pb-6 pt-2 backdrop-blur-sm md:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-1 text-[15px] ${
                    item.active
                      ? "font-medium text-[#17243A] underline decoration-[#17243A] underline-offset-4"
                      : "text-[#55514D] hover:text-[#17243A]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-4 border-t border-[#D8D0C5] pt-4">
            <a
              href="#instagram"
              aria-label="AskEase on Instagram"
              className="text-[#17243A]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a
              href="#whatsapp"
              aria-label="Contact AskEase on WhatsApp"
              className="text-[#17243A]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.55"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
