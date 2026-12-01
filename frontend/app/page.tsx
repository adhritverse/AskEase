import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bell,
  Building2,
  Check,
  FileText,
  History,
  Lock,
  PieChart,
  Receipt,
  Users,
  X,
} from "lucide-react";
import HeroSection from "@/components/HeroSection";
import { PlatformWalkthrough } from "@/components/PlatformWalkthrough";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RiseIn, StaggerGroup, StaggerItem } from "@/components/MotionPrimitives";
import {
  ProblemChaosVisual,
  HowItWorksJourneyVisual,
  ComparisonBeforeAfterVisual,
} from "@/components/SectionVisuals";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "AskEase — Everything You Need to Manage Smarter Living",
  description:
    "Bring your accommodation operations, residents, property information and everyday management into one connected experience.",
  alternates: {
    canonical: "/",
  },
};

const SAAS_FAQS = [
  {
    question: "What is AskEase?",
    answer:
      "AskEase is a digital platform designed to simplify hostel, PG, accommodation and property-related operations—bringing resident records, room occupancy, payments, maintenance workflows and reporting into one connected workspace.",
  },
  {
    question: "Who can use AskEase?",
    answer:
      "AskEase is built for accommodation owners, property managers, operations teams and residents who want a more organized, transparent experience.",
  },
  {
    question: "Can multiple properties be managed?",
    answer:
      "Yes. AskEase supports multi-property operations so you can monitor occupancy, tasks and resident records across locations from one overview.",
  },
  {
    question: "How is resident information organized?",
    answer:
      "Resident profiles, room assignments and essential documents are stored in a structured directory so records are easy to locate and update.",
  },
  {
    question: "Can staff have different access permissions?",
    answer:
      "Yes. Role-based access permissions allow property owners and managers to define what each team member can view or manage.",
  },
  {
    question: "Can payments and expenses be tracked?",
    answer:
      "Yes. You can track payment records, pending dues, utility expenses and financial summaries in an organized ledger.",
  },
  {
    question: "How does resident communication work?",
    answer:
      "Announcements, notifications and maintenance updates keep residents, staff and management aligned without scattered messages.",
  },
  {
    question: "How can I get a product demonstration?",
    answer:
      "Click 'Book a Demo' anywhere on the page to request a walkthrough with our team.",
  },
];

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "AskEase",
    url: SITE_CONFIG.siteUrl,
    description:
      "Modern digital platform that simplifies hostel, PG, accommodation and property-related operations.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* SECTION 02 – HERO */}
      <HeroSection />

      {/* SECTION 03 – TRUST STRIP */}
      <section className="border-b border-[#E5E7EB] bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn>
            <p className="text-center text-xs font-semibold tracking-widest text-[#64748B] uppercase">
              Designed for Better Accommodation Management.
            </p>
          </RiseIn>
          <StaggerGroup staggerDelay={0.1} className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              { label: "Properties Managed", value: "Configurable" },
              { label: "Residents Connected", value: "Configurable" },
              { label: "Operations Simplified", value: "Unified Workflow" },
              { label: "Customer Satisfaction", value: "Built for Trust" },
            ].map((metric) => (
              <StaggerItem key={metric.label}>
                <div className="rounded-xl border border-[#E5E7EB] bg-white px-5 py-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-xs">
                  <p className="text-base font-bold text-[#0A192F] sm:text-lg">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#64748B]">
                    {metric.label}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 04 – PROBLEM STATEMENT */}
      <section className="border-b border-[#E5E7EB] bg-[#F6FAFD]/65 py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Your Business Has Grown. Your Management Should Too.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64748B]">
              Managing accommodation through registers, spreadsheets, phone calls
              and scattered messages becomes increasingly difficult as
              operations grow.
            </p>
          </div>

          <ProblemChaosVisual />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                num: "01",
                title: "Scattered Information",
                desc: "Property, resident and operational information exists in multiple places.",
                miniUi: (
                  <div className="mt-5 flex items-center gap-2 text-[11px] text-[#64748B]">
                    <span className="rounded border border-[#E5E7EB] bg-white px-2.5 py-1">Register.xlsx</span>
                    <span className="rounded border border-[#E5E7EB] bg-white px-2.5 py-1">Notes</span>
                    <span className="rounded border border-[#E5E7EB] bg-white px-2.5 py-1">Chat Threads</span>
                  </div>
                ),
              },
              {
                num: "02",
                title: "Manual Follow-ups",
                desc: "Routine reminders and administrative tasks consume valuable time.",
                miniUi: (
                  <div className="mt-5 flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[11px]">
                    <span className="text-[#1E293B] font-medium">Pending Rent Reminders</span>
                    <span className="rounded bg-[#F6FAFD] px-2 py-0.5 font-semibold text-[#1E293B]">Manual Call</span>
                  </div>
                ),
              },
              {
                num: "03",
                title: "Limited Visibility",
                desc: "Understanding occupancy, pending payments and unresolved issues requires manual checking.",
                miniUi: (
                  <div className="mt-5 flex items-center justify-between rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-[11px]">
                    <span className="text-[#1E293B] font-medium">Occupancy &amp; Dues Status</span>
                    <span className="text-[#64748B]">Requires manual audit</span>
                  </div>
                ),
              },
              {
                num: "04",
                title: "Disconnected Communication",
                desc: "Residents, staff and management struggle to stay updated.",
                miniUi: (
                  <div className="mt-5 flex items-center gap-2 text-[11px]">
                    <span className="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[#64748B]">Resident</span>
                    <span className="h-px w-4 bg-[#E5E7EB]" />
                    <span className="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[#64748B]">Staff</span>
                    <span className="h-px w-4 bg-[#E5E7EB]" />
                    <span className="rounded-lg border border-[#E5E7EB] bg-white px-2.5 py-1 text-[#64748B]">Owner</span>
                  </div>
                ),
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F6FAFD]/70 p-6 sm:p-8"
              >
                <span className="text-xs font-bold tracking-widest text-[#2563EB]">
                  {item.num}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.desc}
                </p>
                {item.miniUi}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 – PLATFORM FEATURE WALKTHROUGH */}
      <PlatformWalkthrough />

      {/* SECTION 06 – ADDITIONAL CAPABILITIES */}
      <section id="solutions" className="border-b border-[#E5E7EB] bg-[#F6FAFD] py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              More Control. Less Complexity.
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Essential operational capabilities built into one cohesive system.
            </p>
          </RiseIn>

          <StaggerGroup staggerDelay={0.08} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Users, title: "Staff and role management", desc: "Organize team responsibilities clearly." },
              { icon: Lock, title: "Access permissions", desc: "Control who can view or update records." },
              { icon: FileText, title: "Document management", desc: "Keep resident and property files structured." },
              { icon: Bell, title: "Notifications and announcements", desc: "Share timely updates across properties." },
              { icon: Receipt, title: "Utility and expense tracking", desc: "Log operational costs alongside collections." },
              { icon: History, title: "Activity history", desc: "Maintain a clear log of operational changes." },
              { icon: Building2, title: "Multiple property support", desc: "Manage several buildings from one workspace." },
              { icon: PieChart, title: "Operational reports", desc: "Review occupancy and financial summaries." },
            ].map((cap) => {
              const Icon = cap.icon;
              return (
                <StaggerItem key={cap.title}>
                  <div className="h-full rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-[0_10px_25px_-10px_rgba(16,38,74,0.08)]">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#2563EB] transition-colors duration-200">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 text-sm font-bold text-[#0A192F]">
                      {cap.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {cap.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 07 – HOW IT WORKS */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                From Setup to Smarter Management in Four Steps.
              </h2>
            </div>
            <Link
              href="/contact?intent=demo"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#0A192F] active:scale-[0.98]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </RiseIn>

          <HowItWorksJourneyVisual />

          <StaggerGroup staggerDelay={0.12} className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              { step: "Step 01", title: "Set Up Your Property", desc: "Organize your property, rooms and operational information." },
              { step: "Step 02", title: "Connect Your Residents", desc: "Create resident profiles and organize essential information." },
              { step: "Step 03", title: "Manage Everyday Activities", desc: "Coordinate payments, complaints, maintenance and routine operations." },
              { step: "Step 04", title: "Monitor and Improve", desc: "Review reports, track activity and make better operational decisions." },
            ].map((item) => (
              <StaggerItem key={item.step} className="border-l-2 border-[#E0F2FE] pl-5 md:border-t-2 md:border-l-0 md:pt-5 md:pl-0">
                <span className="text-xs font-bold tracking-wider text-[#2563EB] uppercase">
                  {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.desc}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 08 – WHO IT'S BUILT FOR */}
      <section className="border-b border-[#E5E7EB] bg-[#F6FAFD]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Built Around the People Who Make Accommodation Work.
            </h2>
          </RiseIn>

          <StaggerGroup staggerDelay={0.12} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                role: "Property Owners",
                desc: "Maintain better visibility, understand performance and manage operations with greater confidence.",
                image: "/images/lifestyle/shared-living-lounge.jpg",
                alt: "Modern sunlit shared living lounge with warm oak furniture and residents",
              },
              {
                role: "Property Managers",
                desc: "Coordinate daily activities, organize teams and keep operational tasks moving.",
                image: "/images/lifestyle/property-manager-workspace.jpg",
                alt: "Property manager working on a laptop at a bright contemporary reception desk",
              },
              {
                role: "Residents",
                desc: "Experience a more organized way to access information, communicate and stay updated.",
                image: "/images/lifestyle/coliving-community-space.jpg",
                alt: "Residents collaborating and talking in a bright modern co-living community space",
              },
            ].map((aud) => (
              <StaggerItem key={aud.role}>
                <div className="h-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-[0_10px_25px_-10px_rgba(16,38,74,0.08)]">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F5F9]">
                    <Image
                      src={aud.image}
                      alt={aud.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#0A192F]">{aud.role}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                      {aud.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* SECTION 09 – CUSTOMER SUCCESS */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Better Systems. Better Everyday Experiences.
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Discover how organized workflows and connected management can
              improve accommodation operations.
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E5E7EB] bg-[#F6FAFD] p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                  Customer Story Placeholder
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#0A192F]">
                  [Approved Partner Organization Name]
                </h3>
              </div>
              <span className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#64748B]">
                Pending Approved Case Study
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div>
                <p className="text-xs font-semibold text-[#0A192F] uppercase">
                  Challenge
                </p>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Replace fragmented spreadsheets and manual follow-ups with a
                  single operational record.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0A192F] uppercase">
                  Implemented Workflow
                </p>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Centralized resident directory, room matrix and structured
                  maintenance tracking.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0A192F] uppercase">
                  Outcome
                </p>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Clearer visibility across properties and faster resolution of
                  daily requests.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 – TESTIMONIALS */}
      <section className="border-b border-[#E5E7EB] bg-[#E0F2FE]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Trusted by People Who Manage Every Day.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[1, 2].map((slot) => (
              <div
                key={slot}
                className="rounded-2xl border border-[#E5E7EB] bg-white p-7"
              >
                <p className="text-sm leading-relaxed text-[#64748B]">
                  &ldquo;[Approved customer quotation placeholder — reserved for
                  verified operator feedback.]&rdquo;
                </p>
                <div className="mt-5 border-t border-[#E5E7EB] pt-4">
                  <p className="text-sm font-bold text-[#0A192F]">
                    [Customer Name]
                  </p>
                  <p className="text-xs text-[#64748B]">
                    [Role] • [Organization]
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11 – TRADITIONAL VS SMART MANAGEMENT */}
      <section className="border-b border-[#E5E7EB] bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Move Beyond Manual Management.
            </h2>
          </div>

          <ComparisonBeforeAfterVisual />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F6FAFD] p-7">
              <h3 className="text-lg font-bold text-[#0A192F]">
                Traditional Management
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#64748B]">
                {[
                  "Scattered spreadsheets",
                  "Manual payment follow-ups",
                  "Paper-based resident records",
                  "Unorganized maintenance requests",
                  "Limited operational visibility",
                  "Separate records for each property",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <X className="h-4 w-4 shrink-0 text-[#64748B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#2563EB]/30 bg-[#E0F2FE]/50 p-7">
              <h3 className="text-lg font-bold text-[#0A192F]">AskEase</h3>
              <ul className="mt-5 space-y-3 text-sm font-medium text-[#1E293B]">
                {[
                  "Centralized information",
                  "Organized payment tracking",
                  "Digital resident records",
                  "Structured maintenance workflows",
                  "Clear operational visibility",
                  "Connected property management",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12 – FAQ */}
      <section id="faq" className="border-b border-[#E5E7EB] bg-[#F6FAFD]/45 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <RiseIn>
            <h2 className="text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Questions? We&apos;ve Got Answers.
            </h2>
          </RiseIn>
          <RiseIn delay={0.08} className="mt-8">
            <FaqAccordion items={SAAS_FAQS} />
          </RiseIn>
        </div>
      </section>

      {/* SECTION 13 – FINAL CTA */}
      <section className="relative overflow-hidden bg-[#0A192F] py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <StaggerGroup staggerDelay={0.12} className="text-center lg:col-span-7 lg:text-left">
            <StaggerItem>
              <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl lg:mx-0">
                Make Accommodation Management Feel Effortless.
              </h2>
            </StaggerItem>
            <StaggerItem>
              <p className="mx-auto mt-4 max-w-xl text-base text-white/80 lg:mx-0">
                Bring your everyday operations together with a smarter, more
                organized management experience.
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                <Link
                  href="/contact?intent=demo"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0A192F] transition-all duration-200 hover:bg-[#E0F2FE] active:scale-[0.98] sm:w-auto"
                >
                  Book Your Demo
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-center rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 active:scale-[0.98] sm:w-auto"
                >
                  Contact Our Team
                </Link>
              </div>
            </StaggerItem>
          </StaggerGroup>

          <RiseIn direction="right" className="lg:col-span-5">
            <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#10264A] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.45)]">
              <Image
                src="/images/illustrations/cta-architectural-3d.jpg"
                alt="3D abstract architectural illustration in AskEase navy, royal blue, and cream"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </RiseIn>
        </div>
      </section>
    </>
  );
}
