import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Bell,
  CheckCircle2,
  ClipboardList,
  Compass,
  CreditCard,
  GitCompare,
  IndianRupee,
  LayoutDashboard,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { RiseIn } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "Student Hostel Discovery & Living Features | AskEase Indore",
  description:
    "Explore AskEase’s student accommodation features: zero brokerage, competitive rent, room availability, resident reviews and digital hostel services in Indore.",
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    title: "Student Hostel Discovery & Living Features | AskEase Indore",
    description:
      "Explore AskEase’s student accommodation features: zero brokerage, competitive rent, room availability, resident reviews and digital hostel services in Indore.",
    url: `${SITE_CONFIG.siteUrl}/features`,
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
};

const DISCOVERY_FEATURES = [
  {
    title: "Smart discovery",
    description:
      "Search by locality, college, budget and room preferences.",
    icon: Compass,
  },
  {
    title: "Zero brokerage",
    description:
      "Connect with listed properties without broker commissions.",
    icon: ShieldCheck,
  },
  {
    title: "Lower rental deals",
    description:
      "Explore eligible rates below comparable standard market prices.",
    icon: IndianRupee,
  },
  {
    title: "Availability",
    description:
      "View property-reported room availability and confirm before moving in.",
    icon: CheckCircle2,
  },
  {
    title: "Genuine reviews",
    description: "Learn from actual resident experiences.",
    icon: MessageSquareQuote,
  },
  {
    title: "Comparison",
    description:
      "Compare rent, deposits, room types, amenities and location.",
    icon: GitCompare,
  },
];

const PLANNED_FEATURES = [
  {
    title: "Student dashboard",
    description:
      "Access room information, profile and important notices.",
    icon: LayoutDashboard,
  },
  {
    title: "Rent records",
    description: "View payment history, receipts and upcoming dues.",
    icon: CreditCard,
  },
  {
    title: "Complaints and maintenance",
    description: "Raise issues and track their progress.",
    icon: ClipboardList,
  },
  {
    title: "Mess services",
    description: "View meal schedules and menus.",
    icon: Utensils,
  },
  {
    title: "Notifications",
    description: "Stay informed about important hostel updates.",
    icon: Bell,
  },
  {
    title: "Intelligent assistance",
    description:
      "Find relevant information and navigate supported services.",
    icon: Sparkles,
  },
];

export default function FeaturesPage() {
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
        name: "Features",
        item: `${SITE_CONFIG.siteUrl}/features`,
      },
    ],
  };

  return (
    <div className="bg-white text-zinc-700">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-stone-200/70 bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-3xl">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-700 sm:text-4xl lg:text-5xl">
              Everything You Need, From Search to Stay
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-500 sm:text-lg">
              AskEase is designed around the everyday needs of students living
              away from home.
            </p>
          </RiseIn>
        </div>
      </section>

      {/* Find smarter and save more */}
      <section className="border-b border-stone-200/70 bg-[#FAF8F5] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-zinc-700 sm:text-3xl">
              Find smarter and save more
            </h2>
            <p className="mt-2 text-base text-zinc-500">
              Core discovery tools built for transparent, zero-brokerage hostel
              and PG search in Indore.
            </p>
          </RiseIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {DISCOVERY_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              const spans = [
                "lg:col-span-7",
                "lg:col-span-5",
                "lg:col-span-4",
                "lg:col-span-8",
                "lg:col-span-5",
                "lg:col-span-7",
              ];
              const isHighlighted = idx === 0 || idx === 3;
              return (
                <div
                  key={item.title}
                  className={`${spans[idx % spans.length]} flex flex-col justify-between rounded-2xl border p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
                    isHighlighted
                      ? "border-stone-200/80 bg-[#FAF8F5]"
                      : idx % 2 === 0
                        ? "border-stone-200/70 bg-[#FAF8F5]"
                        : "border-stone-200/70 bg-[#FCFBF9]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#52525B]/10 text-[#52525B]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3
                      className={`text-base font-semibold ${
                        isHighlighted ? "text-[#1E3A8A]" : "text-zinc-700"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Manage your hostel life (Planned features) */}
      <section className="border-b border-stone-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto w-[90%] max-w-[1440px] px-2 sm:px-4">
          <RiseIn className="max-w-2xl">
            <span className="inline-block rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Planned features
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-zinc-700 sm:text-3xl">
              Manage your hostel life
            </h2>
            <p className="mt-2 text-base text-zinc-500">
              Digital hostel services being rolled out across participating
              properties as modules become available.
            </p>
          </RiseIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {PLANNED_FEATURES.map((item, idx) => {
              const Icon = item.icon;
              const spans = [
                "lg:col-span-3",
                "lg:col-span-5",
                "lg:col-span-4",
                "lg:col-span-8",
                "lg:col-span-4",
                "lg:col-span-12",
              ];
              const isHighlighted = idx === 1 || idx === 2;
              return (
                <div
                  key={item.title}
                  className={`${spans[idx % spans.length]} flex flex-col justify-between rounded-2xl border p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
                    isHighlighted
                      ? "border-stone-200/80 bg-[#FAF8F5]"
                      : idx % 2 === 0
                        ? "border-stone-200/70 bg-[#FCFBF9]"
                        : "border-stone-200/70 bg-[#FAF8F5]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-200/70 bg-white text-zinc-600">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3
                      className={`text-base font-semibold ${
                        isHighlighted ? "text-[#1E3A8A]" : "text-zinc-700"
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20 text-white sm:py-24">
        <Image
          src="/images/student-living-room.jpg"
          alt="A simpler student living experience"
          fill
          className="object-cover object-center"
        />
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <RiseIn className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] sm:text-3xl">
              A simpler student living experience
            </h2>
            <p className="mt-3 text-base text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              Spend less time on accommodation tasks and more time on what
              matters.
            </p>
            <div className="mt-8">
              <Link
                href="/contact-us"
                className="inline-flex items-center rounded-lg bg-white/90 px-6 py-3 text-sm font-semibold text-[#3F3F46] shadow-md backdrop-blur-md transition-all hover:bg-white"
              >
                Explore Hostels
              </Link>
            </div>
          </RiseIn>
        </div>
      </section>
    </div>
  );
}
