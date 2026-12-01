"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/#platform" },
  { label: "Solutions", href: "/#solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-[1240px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2457A7]"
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
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : !item.href.startsWith("/#") && pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-[#2457A7]"
                      : "font-medium text-[#64748B] hover:text-[#172033]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact?intent=signin"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#172033] transition-colors hover:bg-[#F6F7F9]"
          >
            Sign In
          </Link>
          <Link
            href="/contact?intent=demo"
            className="rounded-lg bg-[#2457A7] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#10264A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2457A7] focus-visible:ring-offset-2"
          >
            Book a Demo
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#64748B] hover:bg-[#F6F7F9] hover:text-[#172033] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 lg:hidden">
          <ul className="space-y-2">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F6F7F9]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E5E7EB] pt-4">
            <Link
              href="/contact?intent=signin"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-center text-sm font-medium text-[#172033]"
            >
              Sign In
            </Link>
            <Link
              href="/contact?intent=demo"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#2457A7] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Book a Demo
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
