import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  ArrowRight,
  Search,
  SlidersHorizontal,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { HostelCard } from "@/components/HostelCard";
import { LocationCard } from "@/components/LocationCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WaitlistCta } from "@/components/WaitlistCta";
import {
  INDORE_LOCALITIES,
  DEMO_HOSTELS,
  ACCOMMODATION_CATEGORIES,
  HOME_FAQS,
} from "@/data/indore";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Find Hostels & PGs in Indore | AskEase",
  description:
    "Find your ideal hostel or PG in Indore with AskEase. Explore accommodation in Vijay Nagar, Bhawarkuan, Palasia and other popular locations.",
  alternates: {
    canonical: "/",
  },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Search,
    title: "Search your preferred location",
    description:
      "Select your preferred Indore neighborhood, monthly budget, gender preference, and room type.",
  },
  {
    step: "02",
    icon: SlidersHorizontal,
    title: "Explore and compare suitable accommodations",
    description:
      "Filter by amenities like food, Wi-Fi, AC, and security, and shortlist stays to compare.",
  },
  {
    step: "03",
    icon: MessageSquare,
    title: "Connect with your preferred hostel",
    description:
      "Review property details and submit a direct enquiry for your chosen hostel or PG.",
  },
];

const WHY_ASKEASE = [
  "Simplified hostel discovery",
  "Location-based searching across Indore",
  "Budget-based filtering",
  "Easy accommodation comparison",
  "Student-friendly experience",
  "Indore-focused platform",
  "Direct accommodation enquiries",
  "Convenient user experience",
];

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/askease-logo.png`,
    description: SITE_CONFIG.tagline,
    areaServed: {
      "@type": "City",
      name: "Indore",
      containedInPlace: {
        "@type": "State",
        name: "Madhya Pradesh",
      },
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.siteUrl}/hostels-in-indore?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* B. Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Indore, Madhya Pradesh
              </p>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Find Your Perfect Hostel in Indore
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Discover hostels and PG accommodations across Indore based on your
                preferred location, budget and lifestyle. Your next home is just a
                search away.
              </p>
              <p className="mt-2 text-sm font-medium text-slate-500">
                {SITE_CONFIG.tagline} — {SITE_CONFIG.altTagline}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.05)]">
                <Image
                  src="/av-hostel-hero-background-4k.png"
                  alt="Modern student hostel and PG room in Indore"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mt-8 lg:mt-10">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* C. Explore Popular Locations */}
      <section className="border-b border-slate-200/80 bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Explore Popular Locations in Indore
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Browse student hubs, coaching corridors, and residential neighborhoods
                across Indore.
              </p>
            </div>
            <Link
              href="/hostel-locations-indore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              View Locality Guide
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDORE_LOCALITIES.map((loc) => (
              <LocationCard key={loc.slug} locality={loc} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Featured Hostels (Demonstration Listings) */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-md bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-900">
                Demonstration Listings — Pre-Launch Preview
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Featured Hostels &amp; PGs in Indore
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Preview how verified hostel and PG listings appear on AskEase. Live
                property inventory launches on {SITE_CONFIG.launchDate}.
              </p>
            </div>
            <Link
              href="/hostels-in-indore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
            >
              Explore All Listings
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {DEMO_HOSTELS.slice(0, 3).map((hostel) => (
              <HostelCard key={hostel.id} hostel={hostel} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Explore by Category */}
      <section className="border-b border-slate-200/80 bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Explore by Category
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Jump directly to the accommodation type that fits your routine and budget.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACCOMMODATION_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/hostels-in-indore?${cat.filterParams}`}
                className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgb(0,0,0,0.02)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1D4ED8] hover:shadow-[0_10px_28px_rgb(0,0,0,0.06)]"
              >
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-[#1D4ED8]">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {cat.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. How AskEase Works */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How AskEase Works
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgb(0,0,0,0.06)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-[#1D4ED8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-slate-400">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. Why AskEase? */}
      <section className="border-b border-slate-200/80 bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Why AskEase?
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Built specifically for students, working professionals, and families
            searching for accommodation in Indore.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_ASKEASE.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_4px_16px_rgb(0,0,0,0.02)] transition-all duration-200 hover:border-slate-300 hover:shadow-[0_8px_24px_rgb(0,0,0,0.05)]"
              >
                <CheckCircle2
                  className="h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-slate-800">
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Indore Accommodation Guide */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Indore Accommodation Guide
          </h2>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              <strong>Finding accommodation in Indore:</strong> Indore attracts
              thousands of college students, competitive exam aspirants, and working
              professionals every year. Choosing the right neighborhood makes daily
              commuting, studying, and settling into the city far easier.
            </p>
            <p>
              <strong>Popular student residential areas:</strong> Bhawarkuan (Bhawar
              Kuan) and Navlakha are preferred by students attending DAVV, Holkar
              Science College, and coaching institutes. Geeta Bhawan and Palasia offer
              central access to SGSITS, while Rau serves university campuses along AB
              Road. Vijay Nagar, Nipania, and Super Corridor are popular with
              management students and IT professionals.
            </p>
            <p>
              <strong>Hostel selection considerations &amp; monthly rent:</strong>{" "}
              Monthly rent in Indore varies based on locality, room sharing (single,
              double, or triple occupancy), air conditioning, and whether daily mess
              meals are included. Before finalizing a stay, check Wi-Fi reliability,
              security arrangements, water supply, and proximity to BRTS bus stops or
              daily-needs markets.
            </p>
          </div>
        </div>
      </section>

      {/* I. FAQ Section */}
      <section className="bg-slate-50/50 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Common questions about finding hostels and PG accommodations in Indore.
          </p>
          <div className="mt-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* J. Launch and Call-to-Action Section */}
      <WaitlistCta />
    </>
  );
}
