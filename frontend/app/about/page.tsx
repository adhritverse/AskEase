import type { Metadata } from "next";
import Link from "next/link";
import { Building2, ExternalLink, User, Shield, Target, Eye } from "lucide-react";
import { ASSOCIATED_COMPANIES, CORE_TEAM } from "@/data/indore";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: "About AskEase | Indore’s Hostel Discovery Platform",
  description:
    "Learn about AskEase, our mission to simplify hostel and PG discovery in Indore, our core team, and our collaborative partners VyorAI, AV Technologies, and Reality Dreams.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-slate-200/80 bg-slate-50/60 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8]">
            About AskEase
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Simplifying Hostel &amp; PG Discovery in Indore
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            AskEase was created with a vision to simplify accommodation discovery
            for students, working professionals and individuals moving to Indore.
            By bringing location-based discovery, relevant accommodation
            information and an intuitive digital experience together, AskEase aims
            to make finding a suitable place to live more convenient.
          </p>
        </div>
      </section>

      {/* Story, Problem, Mission, Vision */}
      <section className="border-b border-slate-200/80 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200/80 p-6">
              <h2 className="text-lg font-bold text-slate-900">Our Story</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Moving to a new city for college, coaching, or work often starts
                with days of walking through unfamiliar lanes, calling unverified
                numbers, and comparing inconsistent information. AskEase brings
                structured, Indore-focused hostel discovery into one place ahead of
                our consumer launch on {SITE_CONFIG.launchDate}.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-6">
              <h2 className="text-lg font-bold text-slate-900">
                The Problem We Are Solving
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Students and newcomers in Indore struggle with fragmented listings,
                unclear monthly rent inclusions, and difficulty comparing hostels
                across neighborhoods like Vijay Nagar, Bhawarkuan, and Palasia.
                AskEase organizes locality, budget, room type, and amenity filters
                so seekers can shortlist with clarity.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Target className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                Our Mission
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                To make discovering verified hostels and PG accommodations in Indore
                simple, transparent, and accessible for every student, working
                professional, and parent.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200/80 p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
                <Eye className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
                Our Vision
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                To become Indore&apos;s most trusted residential discovery platform,
                connecting accommodation seekers with suitable stays through
                accurate local context and thoughtful technology.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-6">
              <h3 className="text-base font-semibold text-slate-900">Why Indore?</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Indore is one of central India&apos;s largest education and
                employment hubs, welcoming students and professionals from across
                Madhya Pradesh and beyond.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-6">
              <h3 className="text-base font-semibold text-slate-900">
                Product Philosophy
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Search. Explore. Stay. We prioritize fast mobile performance, clear
                filtering, and honest property details without clutter.
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 p-6">
              <h3 className="text-base font-semibold text-slate-900">
                Technology &amp; Innovation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Built on modern web architecture with server-rendered SEO,
                API-ready data layers, and responsive mobile-first design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Team */}
      <section className="border-b border-slate-200/80 bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Core Team
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            The people building AskEase for Indore. Verified designations and
            photographs will be updated before launch.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgb(0,0,0,0.03)]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                  <User className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#1D4ED8]">
                  {member.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Built Through Collaboration */}
      <section className="border-b border-slate-200/80 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Built Through Collaboration
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            AskEase is a collaborative initiative associated with:
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ASSOCIATED_COMPANIES.map((org) => (
              <article
                key={org.name}
                className="flex flex-col rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.03)]"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                  {org.badge}
                </div>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {org.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {org.description}
                </p>
                {org.url && (
                  <div className="mt-4 pt-3 border-t border-slate-100">
                    <a
                      href={org.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline"
                    >
                      Visit Website
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy & Terms */}
      <section className="bg-slate-50/50 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div id="privacy" className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Shield className="h-5 w-5 text-[#1D4ED8]" aria-hidden="true" />
              Privacy Policy
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              AskEase collects only the contact details you voluntarily submit
              through enquiry or waitlist forms to respond to your accommodation
              requests in Indore. We do not sell personal data or collect
              unnecessary personal information through analytics.
            </p>
          </div>

          <div id="terms" className="scroll-mt-24 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">Terms of Use</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Pre-launch demonstration listings are provided solely to preview
              platform functionality ahead of our {SITE_CONFIG.launchDate} launch.
              For enquiries or corrections, please{" "}
              <Link href="/contact" className="font-medium text-[#1D4ED8] hover:underline">
                contact our team
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
