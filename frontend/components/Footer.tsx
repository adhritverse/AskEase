import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { ASSOCIATED_COMPANIES } from "@/data/indore";

const FOOTER_PAGES = [
  { label: "Home", href: "/" },
  { label: "Explore Hostels", href: "/hostels-in-indore" },
  { label: "Explore Locations", href: "/hostel-locations-indore" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const POPULAR_LINKS = [
  { label: "Hostels in Vijay Nagar", href: "/hostels-in-indore?location=vijay-nagar" },
  { label: "Hostels in Bhawarkuan", href: "/hostels-in-indore?location=bhawarkuan" },
  { label: "PG in Geeta Bhawan", href: "/hostels-in-indore?location=geeta-bhawan" },
  { label: "PG in Palasia", href: "/hostels-in-indore?location=palasia" },
  { label: "Hostels in Rau", href: "/hostels-in-indore?location=rau" },
  { label: "PG near Super Corridor", href: "/hostels-in-indore?location=super-corridor" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block" aria-label="AskEase Home">
              <Image
                src="/askease-logo.png"
                alt="AskEase"
                width={136}
                height={38}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-600">
              {SITE_CONFIG.tagline} {SITE_CONFIG.altTagline}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <MapPin className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
              Indore, Madhya Pradesh, India
            </p>
          </div>

          {/* Primary Pages */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">Platform</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_PAGES.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="transition-colors hover:text-[#1D4ED8]"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Indore Locations */}
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Popular Locations in Indore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POPULAR_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#1D4ED8]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Associated Organizations & Contact */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Associated Organizations
            </h2>
            <ul className="space-y-2 text-sm">
              {ASSOCIATED_COMPANIES.map((org) => (
                <li key={org.name}>
                  {org.url ? (
                    <a
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-slate-700 underline-offset-4 hover:text-[#1D4ED8] hover:underline"
                    >
                      {org.name}
                    </a>
                  ) : (
                    <span className="font-medium text-slate-700">{org.name}</span>
                  )}
                </li>
              ))}
            </ul>
            <div className="space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
              <p className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.contact.email}
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {SITE_CONFIG.contact.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 AskEase. Consumer launch scheduled for{" "}
            <span className="font-medium text-slate-700">{SITE_CONFIG.launchDate}</span>.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/about#privacy" className="hover:text-slate-800">
              Privacy Policy
            </Link>
            <Link href="/about#terms" className="hover:text-slate-800">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
