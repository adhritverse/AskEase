import type { Metadata } from "next";
import Link from "next/link";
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
              Everything You Need, From Search to Stay
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              AskEase is designed around the everyday needs of students living
              away from home.
            </p>
          </RiseIn>
        </div>
      </section>

      {/* Find smarter and save more */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Find smarter and save more
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Core discovery tools built for transparent, zero-brokerage hostel
              and PG search in Indore.
            </p>
          </RiseIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DISCOVERY_FEATURES.map((item) => {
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

      {/* Manage your hostel life (Planned features) */}
      <section className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <span className="inline-block rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-600">
              Planned features
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Manage your hostel life
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Digital hostel services being rolled out across participating
              properties as modules become available.
            </p>
          </RiseIn>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PLANNED_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700">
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

      {/* CTA */}
      <section className="bg-[#18181B] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <RiseIn className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              A simpler student living experience
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Spend less time on accommodation tasks and more time on what
              matters.
            </p>
            <div className="mt-8">
              <Link
                href="/hostels-in-indore"
                className="inline-flex items-center rounded-lg bg-[#27272A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-600"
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
