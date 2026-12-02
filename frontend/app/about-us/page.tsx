import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Eye, HeartHandshake, ShieldCheck, Sparkles, Target } from "lucide-react";
import { RiseIn } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "About AskEase | Student Accommodation Platform in Indore",
  description:
    "Learn how AskEase aims to simplify student accommodation in Indore with zero brokerage, affordable rental deals and transparent property information.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About AskEase | Student Accommodation Platform in Indore",
    description:
      "Learn how AskEase aims to simplify student accommodation in Indore with zero brokerage, affordable rental deals and transparent property information.",
    url: `${SITE_CONFIG.siteUrl}/about-us`,
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
};

const VALUES = [
  {
    title: "Affordability",
    description: "Help students find options within their budget.",
    icon: ShieldCheck,
  },
  {
    title: "Transparency",
    description: "Clear information supports better decisions.",
    icon: Eye,
  },
  {
    title: "Trust",
    description: "Genuine resident experiences matter.",
    icon: HeartHandshake,
  },
  {
    title: "Simplicity",
    description: "Technology should make daily life easier.",
    icon: Sparkles,
  },
  {
    title: "Student first",
    description: "Design around real student needs.",
    icon: Target,
  },
];

const TEAM_MEMBERS = [
  "Hritik Jaiswal",
  "Vedansh Shrivastava",
  "Abhishek Meena",
  "Suraj Sharma",
];

export default function AboutUsPage() {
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
        name: "About Us",
        item: `${SITE_CONFIG.siteUrl}/about-us`,
      },
    ],
  };

  return (
    <div className="bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Making Student Living Simpler in Indore
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Moving away from home is a big step. Finding the right place to
              live should not make it harder.
            </p>
          </RiseIn>
        </div>
      </section>

      {/* Our Story, Mission & Vision */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <RiseIn className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:col-span-3">
              <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                Our story
              </h2>
              <p className="mt-3 max-w-4xl text-base leading-relaxed text-slate-600">
                Students often face scattered listings, unclear costs, brokerage
                charges and time-consuming property visits. AskEase brings
                accommodation discovery, direct property connectivity and
                student-focused digital services together to simplify that
                experience.
              </p>
            </RiseIn>

            <RiseIn className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:col-span-1">
              <h2 className="text-xl font-bold text-slate-900">Our mission</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Make student accommodation more affordable, accessible and
                transparent through technology.
              </p>
            </RiseIn>

            <RiseIn className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] lg:col-span-2">
              <h2 className="text-xl font-bold text-slate-900">Our vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Build a connected student accommodation ecosystem across India,
                starting in Indore.
              </p>
            </RiseIn>
          </div>
        </div>
      </section>

      {/* What we believe in */}
      <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              What we believe in
            </h2>
          </RiseIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27272A]/10 text-[#27272A]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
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

      {/* Technology meets real estate & Team */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <RiseIn className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#27272A]/10 text-[#27272A]">
                <Building2 className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <h2 className="mt-4 text-xl font-bold text-slate-900">
                Technology meets real estate
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                An initiative by Adhritverse Technologies and VyorAI, in
                collaboration with Realty Dreams.
              </p>
            </RiseIn>

            <RiseIn className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h2 className="text-xl font-bold text-slate-900">
                The people behind AskEase
              </h2>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {TEAM_MEMBERS.map((member) => (
                  <span
                    key={member}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm font-medium text-slate-800"
                  >
                    {member}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-sm text-slate-600">
                Starting in Indore. Building for tomorrow.
              </p>
            </RiseIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#18181B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <RiseIn className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Starting in Indore. Building for tomorrow.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Explore student hostels and PGs with zero brokerage.
            </p>
            <div className="mt-8">
              <Link
                href="/hostels-in-indore"
                className="inline-flex items-center rounded-lg bg-[#27272A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-600"
              >
                Discover Hostels
              </Link>
            </div>
          </RiseIn>
        </div>
      </section>
    </div>
  );
}
