import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, GraduationCap, Bus, ShoppingBag, ArrowRight } from "lucide-react";
import { PRIORITY_LOCALITIES, INDORE_LOCALITIES } from "@/data/indore";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Best Areas to Find Hostels in Indore | AskEase",
  description:
    "Explore the best areas to find hostels and PG accommodations in Indore including Vijay Nagar, Bhawarkuan, Geeta Bhawan, Palasia, Rau, Navlakha, and Super Corridor.",
  alternates: {
    canonical: "/hostel-locations-indore",
  },
};

export default function HostelLocationsIndorePage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Explore Indore Locations",
        item: `${SITE_CONFIG.siteUrl}/hostel-locations-indore`,
      },
    ],
  };

  const otherLocalities = INDORE_LOCALITIES.filter((loc) => !loc.isPriority);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="border-b border-slate-200/80 bg-slate-50/60 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#1D4ED8]">
              Home
            </Link>{" "}
            / <span className="font-medium text-slate-800">Indore Locations</span>
          </nav>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Best Areas to Find Hostels in Indore
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Explore Indore&apos;s top student and working-professional neighborhoods,
            nearby educational institutions, public transit corridors, and
            available accommodation types.
          </p>

          {/* Anchor Jump Links */}
          <div className="mt-6 flex flex-wrap gap-2">
            {PRIORITY_LOCALITIES.map((loc) => (
              <a
                key={loc.slug}
                href={`#${loc.slug}`}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
              >
                {loc.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
          {PRIORITY_LOCALITIES.map((loc) => (
            <article
              key={loc.slug}
              id={loc.slug}
              className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900 sm:text-2xl">
                    <MapPin className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                    Hostels &amp; PGs in {loc.name}, Indore
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">{loc.overview}</p>
                </div>
                <Link
                  href={`/hostels-in-indore?location=${loc.slug}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                >
                  Explore Hostels
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Who It Suits
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {loc.suitability}
                  </p>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <GraduationCap className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    Nearby Institutions &amp; Landmarks
                  </h3>
                  <ul className="mt-2 space-y-1 text-sm text-slate-700">
                    {loc.institutions?.map((inst) => (
                      <li key={inst}>• {inst}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Bus className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    Transportation
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {loc.transport}
                  </p>
                </div>

                <div>
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <ShoppingBag className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    Markets &amp; Facilities
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {loc.facilities}
                  </p>
                </div>
              </div>

              {loc.categories && loc.categories.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                  {loc.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Additional Indore Neighborhoods */}
      <section className="border-t border-slate-200/80 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            More Indore Neighborhoods
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherLocalities.map((loc) => (
              <Link
                key={loc.slug}
                href={`/hostels-in-indore?location=${loc.slug}`}
                className="rounded-xl border border-slate-200/80 bg-white p-4 transition-colors hover:border-[#1D4ED8]"
              >
                <h3 className="text-sm font-semibold text-slate-900">{loc.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {loc.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
