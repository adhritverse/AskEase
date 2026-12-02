import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  Building2,
  Camera,
  CheckCircle2,
  Compass,
  GraduationCap,
  IndianRupee,
  MapPin,
  MessageSquareQuote,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { RiseIn } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Hostels & PGs in Indore Without Brokerage | AskEase",
  description:
    "Find affordable hostels and PGs in Indore with zero brokerage. Compare rent, check room availability and explore genuine student reviews with AskEase.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Hostels & PGs in Indore Without Brokerage | AskEase",
    description:
      "Find affordable hostels and PGs in Indore with zero brokerage. Compare rent, check room availability and explore genuine student reviews with AskEase.",
    url: `${SITE_CONFIG.siteUrl}/`,
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
};

const USPS = [
  {
    title: "Zero brokerage",
    description:
      "Connect with accommodation providers without broker commissions.",
    icon: ShieldCheck,
  },
  {
    title: "Better rental deals",
    description:
      "Discover negotiated rates below standard market prices at eligible properties.",
    icon: IndianRupee,
  },
  {
    title: "Room availability",
    description:
      "Check the latest availability shared by properties before visiting.",
    icon: CheckCircle2,
  },
  {
    title: "Genuine student reviews",
    description:
      "Learn about everyday hostel life from actual residents.",
    icon: MessageSquareQuote,
  },
  {
    title: "Transparent costs",
    description:
      "Compare rent, deposits, inclusions and applicable charges.",
    icon: BadgeCheck,
  },
  {
    title: "Actual room photos",
    description:
      "Explore real property images before making a decision.",
    icon: Camera,
  },
];

const POPULAR_AREAS = [
  {
    name: "Bhawarkua (Bhawarkuan)",
    description: "Search near DAVV and coaching centres.",
    href: "/hostels-in-indore?locality=bhawarkuan",
  },
  {
    name: "Vijay Nagar",
    description: "Explore accommodation near commercial and educational areas.",
    href: "/hostels-in-indore?locality=vijay-nagar",
  },
  {
    name: "Rau",
    description: "Discover options along the Rau corridor.",
    href: "/hostels-in-indore?locality=rau",
  },
  {
    name: "Palasia",
    description: "Find accommodation in a well-connected locality.",
    href: "/hostels-in-indore?locality=palasia",
  },
  {
    name: "Geeta Bhawan",
    description: "Explore centrally located options.",
    href: "/hostels-in-indore?locality=geeta-bhawan",
  },
];

const MORE_LOCALITIES = [
  "Vishnupuri",
  "Indrapuri",
  "Bholaram Ustad Marg",
  "Navlakha",
  "Bengali Square",
  "Scheme 78",
];

const COLLEGES = [
  "DAVV",
  "IET DAVV",
  "SGSITS",
  "IPS Academy",
  "Medi-Caps University",
  "Acropolis Institute",
  "Prestige Institute",
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Search",
    description: "Choose your preferred location, budget and room type.",
    icon: Search,
  },
  {
    step: "02",
    title: "Explore",
    description:
      "View available properties, photographs, amenities and resident feedback.",
    icon: Compass,
  },
  {
    step: "03",
    title: "Compare",
    description: "Review rental costs, deposits and facilities.",
    icon: Building2,
  },
  {
    step: "04",
    title: "Connect",
    description:
      "Contact the property and confirm your room or arrange a visit.",
    icon: Sparkles,
  },
];

export default function HomePage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AskEase",
    url: SITE_CONFIG.siteUrl,
    description:
      "Student accommodation discovery platform in Indore offering zero-brokerage hostels and PGs.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Indore",
      addressRegion: "Madhya Pradesh",
      addressCountry: "IN",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AskEase",
    url: SITE_CONFIG.siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.siteUrl}/hostels-in-indore?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <div className="bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
        }}
      />

      {/* Hero Section */}
      <HeroSection />

      {/* Why pay more for the same room? */}
      <section className="border-b border-stone-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          {/* Row 1: 5 / 7 Asymmetric Split */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <RiseIn className="flex flex-col justify-center rounded-2xl bg-[#F4F3F0] p-8 sm:p-10 lg:col-span-5">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl sm:leading-[1.15]">
                Why pay more for the same room?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Finding a hostel should not mean endless calls, unnecessary visits
                or broker commissions. AskEase brings accommodation discovery and
                clear property information together in one place.
              </p>
            </RiseIn>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {USPS.slice(0, 2).map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`flex min-h-[220px] flex-col justify-between rounded-2xl p-8 transition-transform duration-200 hover:-translate-y-0.5 ${idx === 0 ? "bg-[#FAF8F5]" : "bg-[#F4F3F0]"
                      }`}
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27272A]/10 text-[#27272A]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Row 2: 4 Equal Cards */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {USPS.slice(2).map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`flex min-h-[210px] flex-col justify-between rounded-2xl p-7 transition-transform duration-200 hover:-translate-y-0.5 ${idx % 2 === 0 ? "bg-[#FAF8F5]" : "bg-[#F4F3F0]"
                    }`}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27272A]/10 text-[#27272A]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explore popular student areas in Indore */}
      <section className="border-b border-stone-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Explore popular student areas in Indore
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Browse hostels and PGs across key student hubs and residential
                corridors.
              </p>
            </div>
            <Link
              href="/hostels-in-indore"
              className="text-sm font-semibold text-[#27272A] hover:underline"
            >
              View all areas &rarr;
            </Link>
          </RiseIn>

          {/* Distinct Editorial Asymmetric Bento Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Tall Left Featured Card: Bhawarkua */}
            <Link
              href={POPULAR_AREAS[0].href}
              className="group flex min-h-[260px] flex-col justify-between rounded-2xl bg-[#FAF8F5] p-8 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-5 lg:row-span-2"
            >
              <div className="flex items-center gap-2 text-[#27272A]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Indore
                </span>
              </div>
              <div className="mt-8">
                <h3 className="text-2xl font-bold text-slate-900 group-hover:text-[#27272A]">
                  {POPULAR_AREAS[0].name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {POPULAR_AREAS[0].description}
                </p>
              </div>
            </Link>

            {/* Wide Top-Right Card: Vijay Nagar */}
            <Link
              href={POPULAR_AREAS[1].href}
              className="group flex min-h-[170px] flex-col justify-between rounded-2xl bg-[#F4F3F0] p-7 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-7"
            >
              <div className="flex items-center gap-2 text-[#27272A]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Indore
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-xl font-semibold text-slate-900 group-hover:text-[#27272A]">
                  {POPULAR_AREAS[1].name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {POPULAR_AREAS[1].description}
                </p>
              </div>
            </Link>

            {/* Bottom-Right Split: Rau + Palasia */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {POPULAR_AREAS.slice(2, 4).map((area, idx) => (
                <Link
                  key={area.name}
                  href={area.href}
                  className={`group flex min-h-[170px] flex-col justify-between rounded-2xl p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
                    idx === 0 ? "bg-[#F4F3F0]" : "bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex items-center gap-2 text-[#27272A]">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Indore
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#27272A]">
                      {area.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      {area.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Bottom Asymmetric Strip: Geeta Bhawan (4) + Explore by locality (8) */}
            <Link
              href={POPULAR_AREAS[4].href}
              className="group flex min-h-[160px] flex-col justify-between rounded-2xl bg-[#FAF8F5] p-7 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-4"
            >
              <div className="flex items-center gap-2 text-[#27272A]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Indore
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#27272A]">
                  {POPULAR_AREAS[4].name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {POPULAR_AREAS[4].description}
                </p>
              </div>
            </Link>

            <Link
              href="/hostels-in-indore"
              className="group flex min-h-[160px] flex-col justify-between rounded-2xl bg-[#F4F3F0] p-7 transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-8"
            >
              <div className="flex items-center gap-2 text-slate-500">
                <Compass className="h-4 w-4" strokeWidth={1.75} />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  More Localities
                </span>
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-[#27272A]">
                  Explore by locality
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  {MORE_LOCALITIES.join(", ")}.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Find a hostel near your college */}
      {false && (
        <>
          <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <RiseIn className="max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Find a hostel near your college
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Explore options near major universities and institutes in Indore.
                  Select your actual campus when searching and verify distances using
                  property data.
                </p>
              </RiseIn>

              <div className="mt-8 flex flex-wrap gap-3">
                {COLLEGES.map((college) => (
                  <Link
                    key={college}
                    href={`/hostels-in-indore?q=${encodeURIComponent(college)}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-[#27272A] hover:text-[#27272A]"
                  >
                    <GraduationCap className="h-4 w-4 text-[#27272A]" strokeWidth={1.75} />
                    {college}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* How it works */}
          <section
            id="how-it-works"
            className="border-b border-slate-200/80 bg-white py-16 sm:py-20"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <RiseIn className="max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  How it works
                </h2>
                <p className="mt-2 text-base text-slate-600">
                  Four simple steps from searching to moving in.
                </p>
              </RiseIn>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {HOW_IT_WORKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold tracking-wider text-[#27272A]">
                          STEP {item.step}
                        </span>
                        <Icon className="h-5 w-5 text-slate-400" strokeWidth={1.75} />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-slate-900">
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

          {/* Your hostel life, connected */}
          <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <RiseIn className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sm:p-10">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Your hostel life, connected
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    Finding a room is just the beginning. At participating
                    properties, discover digital services for rent records, hostel
                    notices, maintenance requests and mess information as they become
                    available.
                  </p>
                  <div className="mt-6">
                    <Link
                      href="/features"
                      className="inline-flex items-center text-sm font-semibold text-[#27272A] hover:underline"
                    >
                      Explore AskEase Features &rarr;
                    </Link>
                  </div>
                </div>
              </RiseIn>
            </div>
          </section>

          {/* Final CTA */}
          <section className="bg-[#18181B] py-16 text-white sm:py-20">
            <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
              <RiseIn className="mx-auto max-w-2xl">
                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  Your next home. Your budget. Your choice.
                </h2>
                <p className="mt-3 text-base text-slate-300">
                  Find accommodation without brokerage.
                </p>
                <div className="mt-8">
                  <Link
                    href="/hostels-in-indore"
                    className="inline-flex items-center rounded-lg bg-[#27272A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-600"
                  >
                    Find My Hostel
                  </Link>
                </div>
              </RiseIn>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
