import Link from "next/link";
import Image from "next/image";
import { RiseIn } from "@/components/MotionPrimitives";

const NAVIGATION_LINKS = [
  { label: "Home", href: "/" },
  { label: "Explore Hostels", href: "/hostels-in-indore" },
  { label: "Features", href: "/features" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact & Support", href: "/contact-us" },
];

const INDORE_AREA_LINKS = [
  { label: "Bhawarkua", href: "/hostels-in-indore?locality=bhawarkuan" },
  { label: "Vijay Nagar", href: "/hostels-in-indore?locality=vijay-nagar" },
  { label: "Rau", href: "/hostels-in-indore?locality=rau" },
  { label: "Palasia", href: "/hostels-in-indore?locality=palasia" },
  { label: "Geeta Bhawan", href: "/hostels-in-indore?locality=geeta-bhawan" },
];

const SUPPORT_LINKS = [
  { label: "Accommodation Enquiries", href: "/contact-us" },
  { label: "Frequently Asked Questions", href: "/contact-us#faq" },
  { label: "Property Partnerships", href: "/contact-us?intent=partner" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#18181B] text-slate-300">
      <RiseIn className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block rounded-lg bg-white/95 px-2.5 py-1.5"
              aria-label="AskEase Home"
            >
              <Image
                src="/askease-logo-full.jpg"
                alt="AskEase"
                width={136}
                height={38}
                className="h-8 w-auto object-contain"
              />
            </Link>
            <p className="text-sm font-semibold text-white">
              AskEase — Find Your Space. Live Your Way.
            </p>
            <p className="text-sm leading-relaxed text-slate-300">
              Discover student accommodation in Indore with zero brokerage,
              competitive rental deals and transparent property information.
            </p>
            <p className="text-xs leading-relaxed text-slate-400">
              An initiative by Adhritverse Technologies and VyorAI, in
              collaboration with Realty Dreams.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h2 className="text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAVIGATION_LINKS.map((item) => (
                <li key={item.href}>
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

          {/* Popular Areas */}
          <div>
            <h2 className="text-sm font-semibold text-white">Indore Localities</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {INDORE_AREA_LINKS.map((item) => (
                <li key={item.href}>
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
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; 2026 AskEase. All rights reserved.</p>
          <p>Indore, Madhya Pradesh, India</p>
        </div>
      </RiseIn>
    </footer>
  );
}
