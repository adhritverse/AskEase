import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ComingSoonCountdown } from "@/components/ComingSoonCountdown";
import { ExploreHostelsClient } from "@/components/ExploreHostelsClient";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Find Hostels & PGs in Indore | Zero Brokerage – AskEase",
  description:
    "Explore boys’ hostels, girls’ hostels and PGs in Indore. Compare monthly rent, available rooms, facilities and resident reviews without brokerage.",
  alternates: {
    canonical: "/hostels-in-indore",
  },
  openGraph: {
    title: "Find Hostels & PGs in Indore | Zero Brokerage – AskEase",
    description:
      "Explore boys’ hostels, girls’ hostels and PGs in Indore. Compare monthly rent, available rooms, facilities and resident reviews without brokerage.",
    url: `${SITE_CONFIG.siteUrl}/hostels-in-indore`,
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
};

const ACCOMMODATION_TYPES = [
  {
    title: "Boys’ hostels",
    description: "Explore room types, food facilities and study spaces.",
    href: "/hostels-in-indore?category=Boys",
  },
  {
    title: "Girls’ hostels",
    description:
      "Compare location, access rules and available security facilities.",
    href: "/hostels-in-indore?category=Girls",
  },
  {
    title: "PG accommodation",
    description:
      "Explore flexible options for students and young professionals.",
    href: "/hostels-in-indore?roomType=PG",
  },
  {
    title: "Single rooms",
    description: "Find a private space for study and independent living.",
    href: "/hostels-in-indore?roomType=Single",
  },
  {
    title: "Double and triple sharing",
    description: "Compare shared rooms for a budget-friendly stay.",
    href: "/hostels-in-indore?roomType=Double",
  },
];

function ListingsSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-80 animate-pulse rounded-xl border border-slate-200 bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}

export default function HostelsInIndorePage() {
  return <ComingSoonCountdown />;
}

export function _ArchivedHostelsInIndorePage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_CONFIG.siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Explore Hostels",
        item: `${SITE_CONFIG.siteUrl}/hostels-in-indore`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200/80 bg-slate-50/60 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Find a Hostel That Fits Your Budget in Indore
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Discover accommodation near your college, coaching centre or
            preferred locality. Compare room options and connect directly with
            properties without paying brokerage.
          </p>

          {/* Find your kind of accommodation */}
          <div className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Find your kind of accommodation
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {ACCOMMODATION_TYPES.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="rounded-xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-[#27272A]/40"
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div id="listings">
        <Suspense fallback={<ListingsSkeleton />}>
          <ExploreHostelsClient />
        </Suspense>
      </div>

      {/* Real experiences. Better decisions. */}
      <section className="border-t border-slate-200/80 bg-[#F8FAFC] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h2 className="text-xl font-bold text-slate-900">
                Real experiences. Better decisions.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Read resident feedback on food, cleanliness, Wi-Fi, maintenance
                and management. Where reviews are not yet available, listings
                clearly show “No reviews yet.”
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h2 className="text-xl font-bold text-slate-900">
                Compare more. Spend less.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Find the right balance between comfort and affordability.
                Explore eligible special rates and avoid unnecessary brokerage.
              </p>
              <div className="mt-4">
                <a
                  href="#listings"
                  className="inline-flex items-center rounded-lg bg-[#27272A] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#18181B]"
                >
                  Explore Available Rooms
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
