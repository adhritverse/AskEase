import Link from "next/link";
import Image from "next/image";
import { RiseIn } from "@/components/MotionPrimitives";

const NAVIGATION_LINKS = [
  { label: "Platform", href: "/#platform" },
  { label: "Solutions", href: "/#solutions" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SUPPORT_LINKS = [
  { label: "Help Center", href: "/contact" },
  { label: "FAQs", href: "/#faq" },
  { label: "Contact Support", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/about" },
  { label: "Terms & Conditions", href: "/about" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A192F] text-slate-300">
      <RiseIn className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block rounded-lg bg-white/95 px-2.5 py-1.5" aria-label="AskEase Home">
              <Image
                src="/askease-logo.png"
                alt="AskEase"
                width={136}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              AskEase is building a simpler, more connected experience for
              accommodation and property management.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h2 className="text-sm font-semibold text-white">Support</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h2 className="text-sm font-semibold text-white">Legal</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; 2026 AskEase. All rights reserved.</p>
          <p>Everything You Need to Manage Smarter Living.</p>
        </div>
      </RiseIn>
    </footer>
  );
}
