import { Suspense } from "react";
import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RiseIn } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";
import type { FaqItem } from "@/lib/types";

export const metadata: Metadata = {
  title: "Hostel & PG Assistance in Indore | Contact AskEase",
  description:
    "Need help finding a hostel or PG in Indore? Contact AskEase for accommodation enquiries, room availability, zero-brokerage pricing and student support.",
  alternates: {
    canonical: "/contact-us",
  },
  openGraph: {
    title: "Hostel & PG Assistance in Indore | Contact AskEase",
    description:
      "Need help finding a hostel or PG in Indore? Contact AskEase for accommodation enquiries, room availability, zero-brokerage pricing and student support.",
    url: `${SITE_CONFIG.siteUrl}/contact-us`,
    siteName: "AskEase",
    locale: "en_IN",
    type: "website",
  },
};

const CONTACT_FAQS: FaqItem[] = [
  {
    question: "Does AskEase charge brokerage?",
    answer:
      "No brokerage is charged for discovery through AskEase under its stated policy. Property-specific rent, deposits and other disclosed charges may apply.",
  },
  {
    question: "Can I find rooms below market prices?",
    answer:
      "Eligible negotiated deals may be lower than comparable standard property rates. Offers depend on availability and terms.",
  },
  {
    question: "Can I check availability?",
    answer:
      "View information supplied by participating properties and confirm directly before moving in.",
  },
  {
    question: "Can I find accommodation near my college?",
    answer: "Search by your locality or college where supported.",
  },
  {
    question: "Can I read genuine reviews?",
    answer:
      "Read resident feedback where available. Review verification labels are used only when verification has actually occurred.",
  },
  {
    question: "Can I use AskEase after moving in?",
    answer:
      "Supported digital hostel services depend on the participating property and available modules.",
  },
];

export default function ContactUsPage() {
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
        name: "Contact & Support",
        item: `${SITE_CONFIG.siteUrl}/contact-us`,
      },
    ],
  };

  const hasConfirmedPhone =
    SITE_CONFIG.contact.phone && !SITE_CONFIG.contact.phone.includes("00000");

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
              Need Help Finding a Hostel in Indore?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Whether you are looking near Bhawarkua, Vijay Nagar or your
              college, we are here to help you explore your options.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-500">
              How can we help? Accommodation discovery, rental and availability
              enquiries, platform support, feedback and property partnerships.
            </p>
          </RiseIn>
        </div>
      </section>

      {/* Form & Connect with us */}
      <section className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <Suspense
                fallback={
                  <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white" />
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>

            <div className="space-y-6">
              <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                <h2 className="text-lg font-bold text-slate-900">
                  Connect with us
                </h2>
                <div className="mt-4 space-y-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      strokeWidth={1.75}
                    />
                    <span>Indore, Madhya Pradesh, India</span>
                  </div>
                  {SITE_CONFIG.contact.email && (
                    <div className="flex items-start gap-3">
                      <Mail
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        strokeWidth={1.75}
                      />
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="font-medium text-slate-800 hover:text-[#2563EB]"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  )}
                  {hasConfirmedPhone && (
                    <div className="flex items-start gap-3">
                      <Phone
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        strokeWidth={1.75}
                      />
                      <a
                        href={`tel:${SITE_CONFIG.contact.phone.replace(/\s+/g, "")}`}
                        className="font-medium text-slate-800 hover:text-[#2563EB]"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently asked questions */}
      <section id="faq" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <RiseIn className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Frequently asked questions
            </h2>
          </RiseIn>

          <div className="mt-8 max-w-3xl">
            <FaqAccordion items={CONTACT_FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
